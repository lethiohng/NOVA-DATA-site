import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase-server";
import { createSupabaseServiceClient } from "@/lib/supabase-service";
import { newMemo, readCoursePaymentConfig, vietQrUrl } from "@/lib/payment";

export const dynamic = "force-dynamic";

const COURSES = ["Intermediate", "Advanced", "PowerBI"] as const;

/* Tạo đơn mua một khóa cho người đang đăng nhập; trả về mã QR và nội dung chuyển khoản. */
export async function POST(req: Request) {
  const cfg = readCoursePaymentConfig();
  const service = createSupabaseServiceClient();
  if (!cfg || !service) {
    return NextResponse.json({ error: "Thanh toán tự động chưa được cấu hình." }, { status: 503 });
  }

  const body = (await req.json().catch(() => null)) as { course?: string } | null;
  const course = COURSES.find((c) => c === body?.course);
  if (!course) return NextResponse.json({ error: "Khóa học không hợp lệ." }, { status: 400 });

  const sb = await createSupabaseServerClient();
  const { data: auth } = await sb.auth.getUser();
  if (!auth.user) return NextResponse.json({ error: "Cần đăng nhập để mua khóa." }, { status: 401 });

  const memo = newMemo();
  const { error } = await service.from("payment_orders").insert({
    user_id: auth.user.id,
    course,
    amount: cfg.price,
    memo,
  });
  if (error) {
    console.error("payment order insert:", error.message);
    return NextResponse.json({ error: "Không tạo được đơn, vui lòng thử lại." }, { status: 500 });
  }

  return NextResponse.json({
    memo,
    amount: cfg.price,
    qrUrl: vietQrUrl(cfg, cfg.price, memo),
    bank: { id: cfg.bankId, account: cfg.bankAccount, holder: cfg.bankHolder },
  });
}
