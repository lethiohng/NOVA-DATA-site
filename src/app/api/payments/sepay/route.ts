import { createHmac } from "node:crypto";
import { NextResponse } from "next/server";
import { createSupabaseServiceClient } from "@/lib/supabase-service";
import { findMemo, readCoursePaymentConfig, safeEqual } from "@/lib/payment";

export const dynamic = "force-dynamic";

/* Webhook SePay: báo mỗi giao dịch tiền vào tài khoản. Khi nội dung chuyển khoản có mã đơn NOVA... và đủ tiền,
   đơn được đánh dấu đã trả và khóa được cấp cho người mua. Gọi lại nhiều lần chỉ cấp một lần. */

type SepayPayload = {
  id?: number;
  transferType?: string;
  transferAmount?: number;
  accountNumber?: string | null;
  content?: string | null;
  code?: string | null;
};

const DAY_MS = 24 * 60 * 60 * 1000;

// Đơn lưu tên khóa kiểu "Intermediate"; course_access dùng mã khóa trong bảng courses ("sql-intermediate").
const ACCESS_KEY: Record<string, string> = { Intermediate: "sql-intermediate", Advanced: "sql-advanced", PowerBI: "power-bi" };

const MAX_SKEW_SECONDS = 300;

/* Xác thực HMAC-SHA256 theo SePay: chữ ký = HMAC(secret, "{timestamp}.{raw_body}"), gửi trong X-SePay-Signature
   dạng "sha256=<hex>", timestamp trong X-SePay-Timestamp (giây). Từ chối yêu cầu lệch quá 5 phút. */
function verifySignature(raw: string, signature: string | null, timestamp: string | null, secret: string): boolean {
  if (!signature || !timestamp) return false;
  const ts = Number(timestamp);
  if (!Number.isFinite(ts) || Math.abs(Date.now() / 1000 - ts) > MAX_SKEW_SECONDS) return false;
  const expected = "sha256=" + createHmac("sha256", secret).update(`${timestamp}.${raw}`).digest("hex");
  return safeEqual(signature, expected);
}

export async function POST(req: Request) {
  const secret = process.env.SEPAY_WEBHOOK_SECRET;
  const cfg = readCoursePaymentConfig();
  const service = createSupabaseServiceClient();
  if (!secret || !cfg || !service) {
    return NextResponse.json({ success: false, error: "not configured" }, { status: 503 });
  }

  // Đọc body gốc (chuỗi) để kiểm tra chữ ký trước khi parse JSON.
  const raw = await req.text();
  if (!verifySignature(raw, req.headers.get("x-sepay-signature"), req.headers.get("x-sepay-timestamp"), secret)) {
    return NextResponse.json({ success: false, error: "unauthorized" }, { status: 401 });
  }

  let body: SepayPayload | null = null;
  try {
    body = JSON.parse(raw) as SepayPayload;
  } catch {
    body = null;
  }
  if (!body) return NextResponse.json({ success: false, error: "bad request" }, { status: 400 });

  // Chỉ xử lý tiền vào. Các trường hợp khác trả 200 và bỏ qua, để SePay không gửi lại.
  if (body.transferType !== "in") return NextResponse.json({ success: true, ignored: "not incoming" });
  if (cfg.sepayAccount && body.accountNumber !== cfg.sepayAccount) {
    return NextResponse.json({ success: true, ignored: "other account" });
  }

  const memo = findMemo(`${body.content ?? ""} ${body.code ?? ""}`);
  if (!memo) return NextResponse.json({ success: true, ignored: "no order code" });

  const { data: order } = await service
    .from("payment_orders")
    .select("id, user_id, course, amount, status")
    .eq("memo", memo)
    .maybeSingle();
  if (!order) return NextResponse.json({ success: true, ignored: "unknown order" });
  if (order.status === "paid") return NextResponse.json({ success: true, ignored: "already paid" });
  if (Number(body.transferAmount ?? 0) < order.amount) {
    return NextResponse.json({ success: true, ignored: "underpaid" });
  }

  // Nhận đơn trước (chỉ khi còn pending) để hai lần gọi đồng thời không cấp quyền hai lần.
  const paidAt = new Date().toISOString();
  const { data: claimed } = await service
    .from("payment_orders")
    .update({ status: "paid", sepay_id: body.id ?? null, paid_at: paidAt })
    .eq("id", order.id)
    .eq("status", "pending")
    .select("id");
  if (!claimed || claimed.length === 0) return NextResponse.json({ success: true, ignored: "already paid" });

  // Cấp hoặc gia hạn quyền khóa. Trọn đời (expires_at null) được giữ nguyên nếu đã có.
  const accessCourse = ACCESS_KEY[order.course];
  if (!accessCourse) {
    console.error("sepay unknown course on order:", order.course);
    return NextResponse.json({ success: false, error: "unknown course" }, { status: 500 });
  }

  const { data: existing, error: readErr } = await service
    .from("course_access")
    .select("expires_at")
    .eq("user_id", order.user_id)
    .eq("course", accessCourse)
    .maybeSingle();

  let expiresAt: string | null = null;
  if (cfg.days !== null) {
    const now = Date.now();
    const current = existing?.expires_at ? new Date(existing.expires_at).getTime() : 0;
    expiresAt = new Date(Math.max(now, current) + cfg.days * DAY_MS).toISOString();
  }
  const lifetime = existing !== null && existing.expires_at === null;

  const { error: grantErr } = readErr
    ? { error: readErr }
    : await service.from("course_access").upsert(
        { user_id: order.user_id, course: accessCourse, expires_at: lifetime ? null : expiresAt },
        { onConflict: "user_id,course" },
      );

  if (grantErr) {
    // Trả đơn về pending để SePay gửi lại và lần sau cấp được quyền.
    await service.from("payment_orders").update({ status: "pending", sepay_id: null, paid_at: null }).eq("id", order.id);
    console.error("sepay grant course access:", grantErr.message);
    return NextResponse.json({ success: false, error: "retry" }, { status: 500 });
  }

  return NextResponse.json({ success: true, course: order.course, expires_at: lifetime ? null : expiresAt });
}
