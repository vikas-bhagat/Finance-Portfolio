/**
 * Generates public/resume.pdf - clean, single-column, ATS-friendly résumé.
 * Zero dependencies. Re-run anytime: `npm run generate:resume`
 *
 * ATS notes: standard section headings, no tables/graphics/skill bars,
 * plain Helvetica text only, consistent dates, one page.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, "..", "public", "resume.pdf");

const esc = (s) =>
  s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

const A4 = { w: 595.28, h: 841.89 };
const M = 52;
let y = A4.h - M;

const ops = [];
let lastColor = null;

function text(str, { font = "F1", size = 10, indent = M, gapBefore = 0, color } = {}) {
  y -= size * 1.24 + gapBefore;
  const c = color ?? null;
  if (c !== lastColor) {
    ops.push(c ? `${c} rg` : "0 g");
    lastColor = c;
  }
  ops.push(
    `BT /${font} ${size} Tf 1 0 0 1 ${indent} ${y.toFixed(2)} Tm (${esc(str)}) Tj ET`
  );
}

function heading(title) {
  y -= 15;
  text(title.toUpperCase(), { font: "F2", size: 11 });
  y -= 4;
  ops.push(`1 w 0.15 0.7 0.95 RG ${M} ${y.toFixed(2)} m ${(A4.w - M).toFixed(2)} ${y.toFixed(2)} l S`);
  lastColor = null;
  ops.push("0 g");
  y -= 3;
}

function bullets(items) {
  for (const b of items) {
    text(`- ${b}`, { size: 9.6, indent: M + 10 });
  }
}

// ---------------- HEADER ----------------
text("VIKAS BHAGAT", { font: "F2", size: 23, gapBefore: -6 });
y -= 16;
ops.push(
  `BT /F1 10 Tf 1 0 0 1 ${M} ${y.toFixed(2)} Tm (PGDM Finance Student  |  BCA  |  Finance x Data x Technology) Tj ET`
);
text("vikasbhagat3011@gmail.com  |  linkedin.com/in/vikas-bhagat-  |  github.com/vikas-bhagat", {
  size: 9.3,
  color: "0.25 0.25 0.3",
});

// ---------------- PROFESSIONAL SUMMARY ----------------
heading("Professional Summary");
[
  "PGDM Finance student with a BCA background and practical experience in data",
  "entry and data operations. Skilled in Excel, Power BI, Tableau and SQL, with",
  "knowledge of Python, financial analysis and business analysis. Interested in",
  "combining finance, analytics and technology to support data-driven business",
  "decisions.",
].forEach((l) => text(l, { size: 9.8 }));

// ---------------- EXPERIENCE ----------------
heading("Experience");

text("Data Entry Operations - Jyot India", { font: "F2", size: 10.5, gapBefore: 4 });
text("2026 - Completed", { size: 9.3, color: "0.35 0.35 0.4" });
bullets([
  "Data entry and data management",
  "Maintaining accurate records",
  "Data verification and quality checking",
  "Spreadsheet/data handling",
  "Organizing and updating information",
]);

text("Data Operator - Rajlaxmi Solutions Private Limited", {
  font: "F2",
  size: 10.5,
  gapBefore: 8,
});
text("2026 - Completed", { size: 9.3, color: "0.35 0.35 0.4" });
bullets([
  "Data entry and data processing",
  "Data verification and quality checking",
  "Maintaining and organizing records",
  "Spreadsheet/data handling",
  "Supporting day-to-day data operations",
]);

// ---------------- PROJECTS ----------------
heading("Projects");

text("AI Stock Market Analysis - Python, Flask, yFinance, Pandas, NumPy, Scikit-learn", {
  font: "F2",
  size: 9.8,
  gapBefore: 4,
});
text("ML-based stock market analysis platform with technical indicators and price-direction signals.", {
  size: 9.4,
});

text("Sales Analytics Dashboard - Power BI", { font: "F2", size: 9.8, gapBefore: 6 });
text("Interactive dashboard covering revenue, sales, profit, product and regional performance.", {
  size: 9.4,
});

text("Banking Analytics Dashboard - Tableau", { font: "F2", size: 9.8, gapBefore: 6 });
text("Retail-banking portfolio dashboard covering deposits, loans, customer segments and branches.", {
  size: 9.4,
});

// ---------------- EDUCATION ----------------
heading("Education");

text("PGDM - Finance | Kohinoor Management School", { font: "F2", size: 10, gapBefore: 4 });
text("2026 - Pursuing", { size: 9.3, color: "0.35 0.35 0.4" });

text("BCA - Computer Applications | Yashwantrao Chavan Maharashtra Open University", {
  font: "F2",
  size: 10,
  gapBefore: 6,
});
text("Completed 2026", { size: 9.3, color: "0.35 0.35 0.4" });

// ---------------- TECHNICAL SKILLS ----------------
heading("Technical Skills");

bullets([
  "Data & Analytics: Advanced Excel, Power BI, Tableau, SQL, Data Visualization",
  "Programming: Python (Pandas, NumPy), Streamlit, Flask",
  "Finance: Financial Analysis, Accounting, Financial Statements, Business Analysis",
  "Core Strengths: Data Entry Operations, Data Management, Data Verification, Quality Checking",
]);

// ---------------- CONTACT ----------------
heading("Contact");
bullets([
  "Email: vikasbhagat3011@gmail.com",
  "LinkedIn: linkedin.com/in/vikas-bhagat-",
  "GitHub: github.com/vikas-bhagat",
]);

// ---------------- ASSEMBLE PDF ----------------
const content = ops.join("\n");
const objects = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${A4.w.toFixed(2)} ${A4.h.toFixed(2)}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>`,
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
  `<< /Length ${Buffer.byteLength(content)} >>\nstream\n${content}\nendstream`,
];

let pdf = "%PDF-1.4\n";
const offsets = [0];
objects.forEach((body, i) => {
  offsets.push(Buffer.byteLength(pdf));
  pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
});
const xrefStart = Buffer.byteLength(pdf);
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
for (let i = 1; i <= objects.length; i++) {
  pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, Buffer.from(pdf, "binary"));

const usedY = A4.h - y;
console.log(`✓ wrote ${OUT}`);
console.log(`  page fill: ${usedY.toFixed(0)}pt of ${A4.h.toFixed(0)}pt (${usedY > A4.h - M ? "OVERFLOW!" : "fits 1 page"})`);
