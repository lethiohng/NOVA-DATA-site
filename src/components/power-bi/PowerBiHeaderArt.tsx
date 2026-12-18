/* Hình minh họa trang trí cho tiêu đề khóa Power BI: một dashboard sản xuất thu nhỏ (thẻ KPI, cột, đường, tròn). Chỉ mang tính thị giác. */
export default function PowerBiHeaderArt() {
  return (
    <svg viewBox="0 0 320 180" className="h-auto w-full" aria-hidden="true">
      {/* khung dashboard */}
      <rect x="6" y="6" width="308" height="168" rx="12" fill="#ffffff" stroke="#e2e8f0" />
      <rect x="6" y="6" width="308" height="22" rx="12" fill="#f1f5f9" />
      <circle cx="18" cy="17" r="3" fill="#f87171" />
      <circle cx="28" cy="17" r="3" fill="#fbbf24" />
      <circle cx="38" cy="17" r="3" fill="#34d399" />

      {/* thẻ KPI */}
      <rect x="16" y="36" width="90" height="36" rx="6" fill="#fef3c7" />
      <text x="26" y="52" fill="#92400e" fontFamily="sans-serif" fontSize="9" fontWeight="700">Output</text>
      <text x="26" y="66" fill="#78350f" fontFamily="sans-serif" fontSize="13" fontWeight="800">12,480</text>
      <rect x="115" y="36" width="90" height="36" rx="6" fill="#dcfce7" />
      <text x="125" y="52" fill="#166534" fontFamily="sans-serif" fontSize="9" fontWeight="700">Achievement</text>
      <text x="125" y="66" fill="#14532d" fontFamily="sans-serif" fontSize="13" fontWeight="800">96.4%</text>
      <rect x="214" y="36" width="90" height="36" rx="6" fill="#fee2e2" />
      <text x="224" y="52" fill="#991b1b" fontFamily="sans-serif" fontSize="9" fontWeight="700">NG Rate</text>
      <text x="224" y="66" fill="#7f1d1d" fontFamily="sans-serif" fontSize="13" fontWeight="800">2.1%</text>

      {/* biểu đồ cột */}
      <rect x="16" y="84" width="150" height="84" rx="6" fill="#f8fafc" stroke="#e2e8f0" />
      <rect x="30" y="130" width="14" height="30" fill="#60a5fa" />
      <rect x="54" y="112" width="14" height="48" fill="#60a5fa" />
      <rect x="78" y="100" width="14" height="60" fill="#0ea5e9" />
      <rect x="102" y="120" width="14" height="40" fill="#60a5fa" />
      <rect x="126" y="106" width="14" height="54" fill="#0ea5e9" />

      {/* biểu đồ đường */}
      <path d="M180 150 L196 132 L212 138 L228 116 L244 122 L258 104 L272 110" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="258" cy="104" r="3.5" fill="#f59e0b" />

      {/* biểu đồ tròn */}
      <circle cx="280" cy="150" r="14" fill="none" stroke="#e2e8f0" strokeWidth="8" />
      <circle cx="280" cy="150" r="14" fill="none" stroke="#f87171" strokeWidth="8" strokeDasharray="30 88" strokeDashoffset="0" transform="rotate(-90 280 150)" />
      <circle cx="280" cy="150" r="14" fill="none" stroke="#34d399" strokeWidth="8" strokeDasharray="25 88" strokeDashoffset="-30" transform="rotate(-90 280 150)" />

      {/* mũi tên dữ liệu chảy vào dashboard */}
      <path d="M170 176 C 175 160, 190 168, 200 178" fill="none" stroke="#a78bfa" strokeWidth="1.5" strokeDasharray="4 4" strokeLinecap="round" />
    </svg>
  );
}
