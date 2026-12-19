"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase-browser";
import { useLang } from "@/lib/i18n";
import { formatVnd } from "@/lib/content";
import ZaloContact from "@/components/ZaloContact";
import PaymentBox from "@/components/PaymentBox";
import { courseActive, lessonKey, useAccess } from "@/lib/use-access";

type Access = "loading" | "allowed" | "login" | "upgrade";

/* Khóa mua qua SePay dùng tên "Intermediate"/"Advanced" (đơn hàng); trang khóa dùng mã "sql-intermediate". */
const PAYMENT_COURSE: Record<string, "Intermediate" | "Advanced"> = {
  "sql-intermediate": "Intermediate",
  "sql-advanced": "Advanced",
};

/* Chỉ hiện nội dung khi đã đăng nhập và có quyền khóa này: gói trọn đời (is_premium) hoặc khóa đã mua còn hạn. */
export default function PremiumGate({
  children,
  course,
  courseTitle,
  price,
  lessonId,
}: {
  children: ReactNode;
  course: string;
  courseTitle?: string;
  price?: number;
  lessonId?: string; // bài này có thể được admin mở miễn phí
}) {
  const acc = useAccess();
  const freeOpen = Boolean(lessonId && acc.ready && acc.signedIn && acc.isFree("lesson", lessonKey(course, lessonId)));
  const { lang } = useLang();
  const vi = lang === "vi";
  const [supabase] = useState(() => createSupabaseBrowserClient());
  const [access, setAccess] = useState<Access>("loading");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) {
        if (!cancelled) setAccess("login");
        return;
      }
      const uid = auth.user.id;
      const [{ data: profile }, { data: rows }] = await Promise.all([
        supabase.from("profiles").select("is_premium").eq("id", uid).maybeSingle(),
        supabase.from("course_access").select("course, expires_at").eq("user_id", uid),
      ]);
      // course là mã khóa trong bảng courses ("sql-intermediate"), đúng với course_access.
      const owned = Boolean(profile?.is_premium) || courseActive(rows ?? [], course);
      if (!cancelled) setAccess(owned ? "allowed" : "upgrade");
    })();
    return () => {
      cancelled = true;
    };
  }, [supabase, course]);

  if (access === "allowed" || freeOpen) return <>{children}</>;

  if (access === "loading") {
    return <p className="py-10 text-center text-sm text-slate-500">{vi ? "Đang kiểm tra quyền truy cập…" : "Checking access…"}</p>;
  }

  const login = access === "login";
  const priceText = price ? formatVnd(price) : "";
  const upgradeNote = vi
    ? `${courseTitle ? `Khóa ${courseTitle}` : "Khóa này"}${priceText ? ` có giá ${priceText}` : ""}. Chuyển khoản theo mã QR bên dưới; khóa sẽ được mở tự động sau khi nhận được tiền. Cần hỗ trợ, bạn có thể nhắn Zalo.`
    : `${courseTitle ? `${courseTitle} course` : "This course"}${priceText ? ` costs ${priceText}` : ""}. Transfer by the QR code below; the course opens automatically once the payment is received. Need help? You can message us on Zalo.`;
  return (
    <div className="rounded-2xl border border-violet-200 bg-violet-50 p-6 text-center dark:border-violet-900 dark:bg-violet-950/40">
      <span className="inline-flex rounded-full bg-violet-600 px-3 py-1 text-xs font-semibold text-white">Premium</span>
      <h2 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
        {login
          ? vi
            ? "Đăng nhập để học khóa này"
            : "Sign in to take this course"
          : vi
            ? "Khóa này dành cho thành viên Premium"
            : "This course is for Premium members"}
      </h2>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        {login
          ? vi
            ? "Nội dung bài học chỉ mở cho tài khoản đã đăng nhập và đã mua khóa."
            : "Lesson content is only open to signed-in accounts that have purchased the course."
          : upgradeNote}
      </p>
      {login ? (
        <div className="mt-5">
          <Link href="/login" className="inline-flex rounded-lg bg-navy-800 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-700">
            {vi ? "Đăng nhập" : "Sign in"}
          </Link>
        </div>
      ) : PAYMENT_COURSE[course] ? (
        <div className="mt-5 space-y-4 text-left">
          <PaymentBox course={PAYMENT_COURSE[course]} price={price} />
          <ZaloContact />
        </div>
      ) : (
        <ZaloContact />
      )}
    </div>
  );
}
