// Sinh bộ file Excel cho khóa Power BI Fundamentals (NOVA MANUFACTURING, giả lập).
// Chạy: npm run powerbi:excel   → ghi vào public/data/powerbi/
// Dữ liệu có chủ đích chưa sạch (dòng trống, tên sản phẩm không đồng nhất, ngày dạng chữ, máy bị trống) để học viên xử lý ở Module 03.
// Cùng seed → cùng dữ liệu.
import * as fs from "node:fs";
import * as path from "node:path";
import * as XLSX from "xlsx";

const OUT = path.join(process.cwd(), "public", "data", "powerbi");

function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = rng(20260701);
const between = (lo: number, hi: number) => lo + (hi - lo) * rand();
const pick = <T,>(xs: T[]) => xs[Math.floor(rand() * xs.length)];
const pad = (n: number, w = 2) => String(n).padStart(w, "0");

// ---- Danh mục ----
const LINES = ["LINE-A", "LINE-B", "LINE-C", "LINE-D"];
const TYPES = ["Bearing Housing", "Drive Shaft", "Gear Plate", "Motor Bracket"]; // mỗi dây chuyền một nhóm sản phẩm
const LETTERS = ["A", "B", "C", "D", "E"];
const SHIFTS = ["Shift 1", "Shift 2", "Shift 3"];
const DEFECTS = ["Scratch", "Dimension out", "Porosity", "Burr", "Crack", "Wrong thread"];
const MACHINE_TYPES = ["CNC", "Press", "Drill", "Weld"];

type Product = { id: string; name: string; category: string; line: string };
const PRODUCTS: Product[] = [];
TYPES.forEach((type, li) => {
  LETTERS.forEach((letter, k) => {
    const n = li * 5 + k + 1;
    PRODUCTS.push({ id: `P${pad(n)}`, name: `${type} ${letter}`, category: type, line: LINES[li] });
  });
});

type Machine = { id: string; line: string; station: string; type: string };
const MACHINES: Machine[] = [];
LINES.forEach((line, li) => {
  const count = li < 2 ? 8 : 7; // 8 + 8 + 7 + 7 = 30 máy
  for (let k = 0; k < count; k++) {
    const idx = MACHINES.length + 1;
    MACHINES.push({
      id: `M${pad(idx, 3)}`,
      line,
      station: `ST${pad((k % 3) + 1)}`,
      type: MACHINE_TYPES[(k + li) % MACHINE_TYPES.length],
    });
  }
});

// ---- Ngày ----
const START = Date.UTC(2026, 6, 1); // 01/07/2026
const DAYS = 92; // Jul + Aug + Sep
const dayDate = (d: number) => new Date(START + d * 86400000);
const ddmmyyyy = (dt: Date) => `${pad(dt.getUTCDate())}/${pad(dt.getUTCMonth() + 1)}/${dt.getUTCFullYear()}`;
const monthKey = (dt: Date) => dt.getUTCMonth() + 1;

// Mỗi dây chuyền trong một ngày chạy 3 sản phẩm (trong 5 sản phẩm của nhóm).
const schedule = new Map<string, string[]>();
for (let d = 0; d < DAYS; d++) {
  for (const line of LINES) {
    const own = PRODUCTS.filter((p) => p.line === line).map((p) => p.id);
    const chosen: string[] = [];
    while (chosen.length < 3) {
      const id = pick(own);
      if (!chosen.includes(id)) chosen.push(id);
    }
    schedule.set(`${d}|${line}`, chosen);
  }
}

// Tên sản phẩm không đồng nhất khi xuất ra file sản xuất.
function messyName(name: string): string {
  const r = rand();
  if (r < 0.7) return name;
  if (r < 0.8) return name.toLowerCase();
  if (r < 0.9) return name.toUpperCase();
  return `${name.replace(" ", "  ")} `;
}

type ProdRow = { date: string; dateObj: Date; shift: string; line: string; machine: string | null; product: Product; actual: number; ng: number };
const prod: ProdRow[] = [];
for (let d = 0; d < DAYS; d++) {
  const dt = dayDate(d);
  for (const shift of SHIFTS) {
    for (const m of MACHINES) {
      if (rand() > 0.6) continue;
      const ids = schedule.get(`${d}|${m.line}`)!;
      const chosenId = pick(ids);
      const product = PRODUCTS.find((p) => p.id === chosenId)!;
      const actual = Math.round(between(150, 400));
      const ng = Math.round(actual * between(0.01, 0.08));
      prod.push({
        date: ddmmyyyy(dt),
        dateObj: dt,
        shift,
        line: m.line,
        machine: rand() < 0.02 ? null : m.id,
        product,
        actual,
        ng,
      });
    }
  }
}

// ---- Bảng kế hoạch: một dòng cho mỗi (ngày, dây chuyền, sản phẩm) được lên lịch ----
const planRows: Record<string, string | number>[] = [];
for (let d = 0; d < DAYS; d++) {
  const dt = dayDate(d);
  for (const line of LINES) {
    for (const pid of schedule.get(`${d}|${line}`)!) {
      const actualSum = prod.filter((r) => r.dateObj.getTime() === dt.getTime() && r.line === line && r.product.id === pid).reduce((s, r) => s + r.actual, 0);
      const plan = Math.max(100, Math.round((actualSum || 300) * between(0.85, 1.15)));
      planRows.push({ Date: dt.toISOString().slice(0, 10), Line: line, "Product ID": pid, "Plan Qty": plan });
    }
  }
}

// ---- Lỗi sản phẩm: lấy ngẫu nhiên từ các dòng có NG ----
const defectRows: Record<string, string | number>[] = [];
for (const r of prod) {
  if (r.ng <= 0 || rand() > 0.3) continue;
  const q1 = Math.max(1, Math.round(r.ng * between(0.5, 1)));
  defectRows.push({
    Date: r.dateObj.toISOString().slice(0, 10),
    "Machine ID": r.machine ?? "",
    "Product ID": r.product.id,
    "Defect Type": pick(DEFECTS),
    "Defect Qty": q1,
  });
}

// ---- Ghi file ----
function writeBook(file: string, sheet: string, rows: Record<string, unknown>[]) {
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows), sheet);
  XLSX.writeFile(wb, path.join(OUT, file));
}

function writeCsv(file: string, rows: Record<string, unknown>[]) {
  fs.writeFileSync(path.join(OUT, file), XLSX.utils.sheet_to_csv(XLSX.utils.json_to_sheet(rows)), "utf8");
}

fs.mkdirSync(OUT, { recursive: true });

// Production: tách theo tháng (ba file). Dùng tên sản phẩm không đồng nhất, không có Product ID.
const monthFiles: [string, number][] = [
  ["Production_Jul.xlsx", 7],
  ["Production_Aug.xlsx", 8],
  ["Production_Sep.xlsx", 9],
];
let recordId = 1;
for (const [file, month] of monthFiles) {
  const rows: Record<string, unknown>[] = prod
    .filter((r) => monthKey(r.dateObj) === month)
    .map((r) => ({
      "Record ID": recordId++,
      Date: r.date,
      Shift: r.shift,
      Line: r.line,
      "Machine ID": r.machine ?? "",
      "Product Name": messyName(r.product.name),
      "Actual Qty": r.actual,
      "NG Qty": r.ng,
    }));
  // 10 dòng trống cho mỗi file, để học viên tự xóa ở Module 03.
  for (let k = 0; k < 10; k++) rows.splice(Math.floor(rand() * rows.length), 0, {});
  writeBook(file, "Production", rows);
}

writeBook(
  "Product.xlsx",
  "Product",
  PRODUCTS.map((p) => ({ "Product ID": p.id, "Product Name": p.name, Category: p.category, Line: p.line })),
);
writeBook(
  "Machine.xlsx",
  "Machine",
  MACHINES.map((m) => ({ "Machine ID": m.id, Line: m.line, Station: m.station, "Machine Type": m.type })),
);
// Bản CSV của Machine để bài "Import CSV" dùng.
writeCsv(
  "Machine.csv",
  MACHINES.map((m) => ({ "Machine ID": m.id, Line: m.line, Station: m.station, "Machine Type": m.type })),
);
writeBook("Production_Plan.xlsx", "Plan", planRows);
writeBook("Defect.xlsx", "Defect", defectRows);

// Calendar: cả năm 2026, dùng cho Dim_Date.
const cal: Record<string, unknown>[] = [];
for (let d = 0; d < 365; d++) {
  const dt = new Date(Date.UTC(2026, 0, 1) + d * 86400000);
  const wd = dt.getUTCDay();
  cal.push({
    Date: dt,
    Day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][wd],
    "Month No": dt.getUTCMonth() + 1,
    Month: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][dt.getUTCMonth()],
    Quarter: `Q${Math.floor(dt.getUTCMonth() / 3) + 1}`,
    Year: dt.getUTCFullYear(),
    Weekend: wd === 0 || wd === 6 ? "Yes" : "No",
  });
}
writeBook("Calendar.xlsx", "Calendar", cal);

console.log(
  `Đã ghi vào ${OUT}\n` +
    `Production: ${prod.length} dòng (3 file theo tháng, có 10 dòng trống mỗi file)\n` +
    `Product: ${PRODUCTS.length} · Machine: ${MACHINES.length} · Plan: ${planRows.length} · Defect: ${defectRows.length} · Calendar: ${cal.length}`,
);
