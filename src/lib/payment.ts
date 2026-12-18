/* Cấu hình và tiện ích thanh toán mua từng khóa qua chuyển khoản (SePay, tài khoản BIDV).
   Giá, số ngày và tài khoản đọc từ biến môi trường (xem .env.example). Thiếu cấu hình thì không tạo đơn. */

export const MEMO_PREFIX = "NOVA";
// Bỏ các ký tự dễ nhầm (0/O, 1/I) để khách gõ đúng.
const MEMO_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const MEMO_RE = /NOVA([A-HJ-NP-Z2-9]{6})/i;

export type CoursePaymentConfig = {
  price: number;
  days: number | null; // null = truy cập trọn đời
  bankId: string;
  bankAccount: string;
  bankHolder: string;
  sepayAccount: string | null; // nếu đặt, chỉ nhận giao dịch vào đúng tài khoản/VA này
};

/** Đọc cấu hình từ môi trường; trả null nếu thiếu mục bắt buộc. */
export function readCoursePaymentConfig(): CoursePaymentConfig | null {
  const price = Number(process.env.COURSE_PRICE);
  const daysRaw = process.env.COURSE_ACCESS_DAYS?.trim();
  const days = daysRaw ? Number(daysRaw) : null;
  const bankId = process.env.BANK_ID ?? "";
  const bankAccount = process.env.BANK_ACCOUNT ?? "";
  const bankHolder = process.env.BANK_ACCOUNT_NAME ?? "";
  if (!Number.isInteger(price) || price <= 0) return null;
  if (days !== null && (!Number.isInteger(days) || days <= 0)) return null;
  if (!bankId || !bankAccount) return null;
  return { price, days, bankId, bankAccount, bankHolder, sepayAccount: process.env.SEPAY_ACCOUNT || null };
}

/** Mã nội dung chuyển khoản duy nhất cho một đơn, ví dụ NOVAK7M2QX. */
export function newMemo(): string {
  let code = "";
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  for (const b of bytes) code += MEMO_CHARS[b % MEMO_CHARS.length];
  return `${MEMO_PREFIX}${code}`;
}

/** Tìm mã đơn trong nội dung chuyển khoản (ngân hàng có thể thêm chữ trước/sau). */
export function findMemo(text: string): string | null {
  const m = text.match(MEMO_RE);
  return m ? `${MEMO_PREFIX}${m[1].toUpperCase()}` : null;
}

/** Ảnh QR VietQR đã điền sẵn số tiền và nội dung chuyển khoản. */
export function vietQrUrl(cfg: CoursePaymentConfig, amount: number, memo: string): string {
  const q = new URLSearchParams({ amount: String(amount), addInfo: memo, ...(cfg.bankHolder ? { accountName: cfg.bankHolder } : {}) });
  return `https://img.vietqr.io/image/${encodeURIComponent(cfg.bankId)}-${encodeURIComponent(cfg.bankAccount)}-compact2.png?${q.toString()}`;
}

/** So sánh chuỗi không lộ thời gian xử lý (dùng cho API key). */
export function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
