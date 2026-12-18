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

export async function POST(req: Request) {
  const apiKey = process.env.SEPAY_API_KEY;
  const cfg = readCoursePaymentConfig();
  const service = createSupabaseServiceClient();
  if (!apiKey || !cfg || !service) {
    return NextResponse.json({ success: false, error: "not configured" }, { status: 503 });
  }

  // SePay gửi "Authorization: Apikey <khóa>" (khóa đặt trong cấu hình webhook của SePay).
  if (!safeEqual(req.headers.get("authorization") ?? "", `Apikey ${apiKey}`)) {
    return NextResponse.json({ success: false, error: "unauthorized" }, { status: 401 });
  }

  const body = (await req.json().catch(() => null)) as SepayPayload | null;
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
  const { data: existing, error: readErr } = await service
    .from("course_access")
    .select("expires_at")
    .eq("user_id", order.user_id)
    .eq("course", order.course)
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
        { user_id: order.user_id, course: order.course, expires_at: lifetime ? null : expiresAt },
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
