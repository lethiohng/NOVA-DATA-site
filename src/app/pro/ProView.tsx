"use client";

import { useLang } from "@/lib/i18n";
import { formatVnd, sqlCourses } from "@/lib/content";
import { POWER_BI_PRICE } from "@/lib/power-bi-course";
import PaymentBox from "@/components/PaymentBox";
import ZaloContact from "@/components/ZaloContact";

/* Trang mua khóa: mỗi khóa trả phí một lần, chuyển khoản tự động qua SePay. Song ngữ theo ngôn ngữ đang chọn. */

const T = {
  vi: {
    title: "Mua khóa học, học theo nhịp của bạn.",
    intro: "Mỗi khóa trả phí có giá riêng. Chuyển khoản theo mã QR, khóa được mở tự động sau khi hệ thống nhận được tiền.",
    badges: ["Mở tự động", "Thanh toán một lần", "Cập nhật nội dung mới"],
    coursesTitle: "Chọn khóa học",
    benefitsTitle: "Bạn nhận được",
    benefits: [
      "Toàn bộ bài học, bài tập và dự án của khóa đã mua",
      "Làm bài tập trong mục Luyện tập của khóa",
      "Nội dung mới của khóa được thêm vào sau này",
    ],
    help: "Cần hỗ trợ, bạn có thể nhắn Zalo cho Nova Data.",
    courseNames: { Intermediate: "SQL Intermediate", Advanced: "SQL Advanced", PowerBI: "Power for beginners" },
  },
  en: {
    title: "Buy a course, learn at your own pace.",
    intro: "Each paid course has its own price. Transfer by the QR code and the course opens automatically once the payment is received.",
    badges: ["Opens automatically", "One-time payment", "Future content updates"],
    coursesTitle: "Choose a course",
    benefitsTitle: "What you get",
    benefits: [
      "All lessons, exercises and projects of the course you buy",
      "Practice exercises for the course",
      "New course content added later",
    ],
    help: "Need help? You can message Nova Data on Zalo.",
    courseNames: { Intermediate: "SQL Intermediate", Advanced: "SQL Advanced", PowerBI: "Power for beginners" },
  },
} as const;

type CourseKey = "Intermediate" | "Advanced" | "PowerBI";
const COURSE_KEYS: CourseKey[] = ["Intermediate", "Advanced", "PowerBI"];
const priceOf = (key: CourseKey): number => (key === "PowerBI" ? POWER_BI_PRICE : sqlCourses[key].price ?? 0);

export default function ProView() {
  const { lang } = useLang();
  const c = T[lang];
  return (
    <div className="mx-auto max-w-3xl">
      <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-sky-50 via-white to-violet-50 p-8 shadow-sm dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-violet-950/40">
        <div className="flex flex-wrap gap-2">
          {c.badges.map((b) => (
            <span key={b} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-sky-700 shadow-sm ring-1 ring-sky-100 dark:bg-slate-800 dark:text-sky-300 dark:ring-slate-700">
              {b}
            </span>
          ))}
        </div>
        <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl dark:text-white">{c.title}</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400">{c.intro}</p>
      </div>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">{c.coursesTitle}</h2>
        <div className="mt-4 space-y-4">
          {COURSE_KEYS.map((key) => (
            <div key={key} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-lg font-semibold text-slate-900 dark:text-white">{c.courseNames[key]}</p>
                <p className="text-base font-bold text-violet-700 dark:text-violet-300">{formatVnd(priceOf(key))}</p>
              </div>
              <div className="mt-4">
                <PaymentBox course={key} price={priceOf(key)} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">{c.benefitsTitle}</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-700 dark:text-slate-300">
          {c.benefits.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">{c.help}</p>
        <div className="mt-4">
          <ZaloContact />
        </div>
      </section>
    </div>
  );
}
