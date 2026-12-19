"use client";

import { useState } from "react";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { formatVnd } from "@/lib/content";

type Order = {
  memo: string;
  amount: number;
  qrUrl: string;
  bank: { id: string; account: string; holder: string };
};

/* Thanh toán mua một khóa bằng chuyển khoản. Tạo đơn, hiện mã QR VietQR và đúng nội dung chuyển khoản.
   Khi SePay báo tiền về, hệ thống tự mở khóa; khách bấm "Kiểm tra lại" để xem ngay. */
export default function PaymentBox({ course, price }: { course: "Intermediate" | "Advanced" | "PowerBI"; price?: number }) {
  const { lang } = useLang();
  const vi = lang === "vi";
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function createOrder() {
    setBusy(true);
    setError(null);
    const res = await fetch("/api/payments/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ course }),
    });
    const data = (await res.json().catch(() => ({}))) as Partial<Order> & { error?: string };
    setBusy(false);
    if (!res.ok || !data.memo || !data.qrUrl || !data.bank) {
      if (res.status === 401) setError(vi ? "Cần đăng nhập để mua khóa." : "Please sign in to buy this course.");
      else setError(data.error ?? (vi ? "Không tạo được đơn." : "Could not create the order."));
      return;
    }
    setOrder(data as Order);
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <p className="text-sm font-semibold text-slate-900 dark:text-white">
        {vi ? "Mua khóa bằng chuyển khoản" : "Buy this course by bank transfer"}
        {price ? ` · ${formatVnd(price)}` : ""}
      </p>

      {!order ? (
        <>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            {vi
              ? "Bấm để tạo mã thanh toán. Mỗi đơn có một nội dung chuyển khoản riêng để hệ thống nhận đúng người mua."
              : "Click to create a payment code. Each order has its own transfer note so the system credits the right buyer."}
          </p>
          <button
            type="button"
            onClick={createOrder}
            disabled={busy}
            className="mt-4 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 disabled:opacity-50"
          >
            {busy ? (vi ? "Đang tạo đơn…" : "Creating order…") : vi ? "Tạo mã thanh toán" : "Create payment code"}
          </button>
          {error && (
            <p className="mt-3 text-sm text-rose-600">
              {error}{" "}
              {error.includes("đăng nhập") || error.includes("sign in") ? (
                <Link href="/login" className="font-semibold underline">
                  {vi ? "Đăng nhập" : "Sign in"}
                </Link>
              ) : null}
            </p>
          )}
        </>
      ) : (
        <div className="mt-4 flex flex-col items-center gap-5 sm:flex-row sm:items-start">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={order.qrUrl} alt={vi ? "Mã QR chuyển khoản" : "Bank transfer QR code"} width={180} height={180} className="h-44 w-44 shrink-0 rounded-xl border border-slate-200" />
          <div className="min-w-0 space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <p>
              {vi ? "Ngân hàng" : "Bank"}: <span className="font-semibold">{order.bank.id}</span>
            </p>
            <p>
              {vi ? "Số tài khoản" : "Account no."}: <span className="font-mono font-semibold">{order.bank.account}</span>
            </p>
            <p>
              {vi ? "Chủ tài khoản" : "Account name"}: <span className="font-semibold">{order.bank.holder}</span>
            </p>
            <p>
              {vi ? "Số tiền" : "Amount"}: <span className="font-semibold">{formatVnd(order.amount)}</span>
            </p>
            <p>
              {vi ? "Nội dung chuyển khoản (bắt buộc)" : "Transfer note (required)"}:{" "}
              <span className="rounded bg-amber-100 px-2 py-0.5 font-mono font-bold text-amber-900 dark:bg-amber-900/50 dark:text-amber-200">{order.memo}</span>
            </p>
            <p className="pt-1 text-xs text-slate-500">
              {vi
                ? "Chuyển đúng số tiền và đúng nội dung. Sau khi nhận được tiền, khóa sẽ được mở tự động (thường trong vài phút)."
                : "Transfer the exact amount with the exact note. The course opens automatically after the payment is received (usually within a few minutes)."}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-2 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
            >
              {vi ? "Đã chuyển khoản · Kiểm tra lại" : "I have paid · Check again"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
