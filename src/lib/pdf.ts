import { CATEGORIES, DESIGN_PROMPT } from "@/lib/catalog";

// Minimal, dependency-free PDF writer (PDF 1.4, Helvetica core font).
// Produces a real, downloadable, standards-compliant PDF byte stream.

interface Line {
  text: string;
  size: number;
  bold: boolean;
  gap: number;
}

const PAGE_W = 595.28; // A4 pt
const PAGE_H = 841.89;
const MARGIN = 48;
const MAX_W = PAGE_W - MARGIN * 2;

function esc(s: string): string {
  return s
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)")
    .replace(/[^\x20-\x7E]/g, "");
}

// Approximate Helvetica width (pt) for wrapping.
function widthOf(text: string, size: number, bold: boolean): number {
  const factor = bold ? 0.56 : 0.5;
  return text.length * size * factor;
}

function wrap(text: string, size: number, bold: boolean, maxW = MAX_W): string[] {
  const words = text.split(/\s+/);
  const out: string[] = [];
  let cur = "";
  for (const w of words) {
    const test = cur ? `${cur} ${w}` : w;
    if (widthOf(test, size, bold) > maxW && cur) {
      out.push(cur);
      cur = w;
    } else {
      cur = test;
    }
  }
  if (cur) out.push(cur);
  return out.length ? out : [""];
}

function push(lines: Line[], text: string, size: number, bold: boolean, gap = 4) {
  for (const l of wrap(text, size, bold)) lines.push({ text: l, size, bold, gap: 0 });
  if (lines.length) lines[lines.length - 1].gap = gap;
}

function buildContentStream(lines: Line[]): string {
  let y = PAGE_H - MARGIN;
  const parts: string[] = [];
  for (const ln of lines) {
    y -= ln.size + 2;
    if (y < MARGIN) break;
    parts.push(
      `BT /${ln.bold ? "F2" : "F1"} ${ln.size} Tf ${MARGIN} ${y.toFixed(2)} Td (${esc(ln.text)}) Tj ET`
    );
    y -= ln.gap;
  }
  return parts.join("\n");
}

function assemble(objects: string[]): Blob {
  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [];
  objects.forEach((obj, i) => {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`;
  });
  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const off of offsets) {
    pdf += `${String(off).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
  const bytes = new Uint8Array(pdf.length);
  for (let i = 0; i < pdf.length; i++) bytes[i] = pdf.charCodeAt(i) & 0xff;
  return new Blob([bytes], { type: "application/pdf" });
}

function makePdf(lines: Line[]): Blob {
  const content = buildContentStream(lines);
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>",
    `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
  ];
  return assemble(objects);
}

export function buildCatalogPdf(): Blob {
  const lines: Line[] = [];
  push(lines, "ENJHINE ONLINE COURSES", 20, true, 2);
  push(lines, "Courses and Events", 11, false, 14);
  push(lines, "KATALOG KURSUS PALING BANYAK PEMINAT DI INDONESIA 2025", 14, true, 4);
  push(lines, "Paket lengkap: 5 kategori utama, 30 program kursus, tabel penawaran brosur, dan prompt desain visual.", 10, false, 16);

  CATEGORIES.forEach((cat, ci) => {
    push(lines, `${ci + 1}. KATEGORI ${cat.title.toUpperCase()}`, 13, true, 6);
    cat.courses.forEach((k, i) => {
      push(lines, `${i + 1}. ${k.name}`, 10.5, true, 2);
      push(lines, k.desc, 9.5, false, 2);
      push(lines, `Target: ${k.target}  |  Durasi: ${k.duration}`, 9, false, 2);
      push(lines, `Fasilitas: ${k.facilities}`, 9, false, 2);
      push(lines, `Estimasi Harga Pasar: ${k.price}`, 9, false, 8);
    });
    push(lines, "", 6, false, 6);
  });

  push(lines, "TABEL PENAWARAN BROSUR", 14, true, 8);
  CATEGORIES.flatMap((c) => c.courses).forEach((k, i) => {
    push(lines, `${i + 1}. ${k.name}`, 10, true, 2);
    push(lines, `   Target Peserta: ${k.target}`, 9, false, 2);
    push(lines, `   Estimasi Durasi: ${k.duration}`, 9, false, 2);
    push(lines, `   Fasilitas Utama: ${k.facilities}`, 9, false, 2);
    push(lines, `   Estimasi Harga Pasar: ${k.price}`, 9, false, 8);
  });

  push(lines, "PROMPT DESAIN VISUAL (BAHASA INGGRIS)", 14, true, 8);
  push(lines, DESIGN_PROMPT, 9.5, false, 16);
  push(lines, "Dokumen ini dihasilkan otomatis oleh Enjhine Online Courses - Courses and Events.", 8.5, false, 0);

  return makePdf(lines);
}

export function buildBrochurePdf(): Blob {
  const lines: Line[] = [];
  push(lines, "ENJHINE ONLINE COURSES", 20, true, 2);
  push(lines, "BROSUR PENAWARAN PROGRAM", 13, true, 14);
  push(lines, "Tabel penawaran promosi lengkap: nama kursus, target peserta, estimasi durasi belajar, fasilitas utama, dan estimasi harga pasar di Indonesia.", 10, false, 16);

  CATEGORIES.forEach((cat) => {
    push(lines, `KATEGORI: ${cat.title}`, 12, true, 6);
    cat.courses.forEach((k, i) => {
      push(lines, `${i + 1}. ${k.name}`, 10.5, true, 2);
      push(lines, `Target Peserta: ${k.target}`, 9.5, false, 2);
      push(lines, `Estimasi Durasi Belajar: ${k.duration}`, 9.5, false, 2);
      push(lines, `Fasilitas Utama: ${k.facilities}`, 9.5, false, 2);
      push(lines, `Estimasi Harga Pasar: ${k.price}`, 9.5, false, 10);
    });
  });

  push(lines, "Catatan: Harga bersifat estimasi pasar dan dapat disesuaikan dengan kebijakan promo Enjhine Online Courses.", 9, false, 0);
  return makePdf(lines);
}

export function buildPromptPdf(): Blob {
  const lines: Line[] = [];
  push(lines, "ENJHINE ONLINE COURSES", 20, true, 2);
  push(lines, "PROMPT DESAIN VISUAL - SAMPUL BROSUR KATALOG", 13, true, 14);
  push(lines, "Gunakan prompt berikut pada AI pembuat gambar seperti Midjourney atau Canva untuk menghasilkan desain sampul brosur katalog yang modern, bersih, bergaya ilustrasi vektor datar (flat vector), dengan tata letak grid rapi dan kombinasi warna biru dan oranye di atas latar putih.", 10, false, 16);
  push(lines, "PROMPT (ENGLISH):", 11, true, 6);
  push(lines, DESIGN_PROMPT, 10, false, 16);
  push(lines, "Panduan singkat: tempel prompt di atas ke Midjourney (/imagine) atau Canva Magic Media, gunakan rasio 3:4 untuk brosur cetak, dan pertahankan palet #0A4A7E (biru tua) serta #F97316 (oranye).", 9.5, false, 0);
  return makePdf(lines);
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}