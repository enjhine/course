import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/auth";
import type { Route } from "@/App";
import { toast } from "sonner";
import {
  GraduationCap, ArrowLeft, Download, Printer, Award, Lock, ShieldCheck, FileText,
} from "lucide-react";

function certNumber(userId: number, program: string) {
  const slug = program.replace(/[^A-Za-z0-9]/g, "").slice(0, 4).toUpperCase();
  const year = new Date().getFullYear();
  return `ENJ/${year}/${slug}/${String(userId).padStart(4, "0")}`;
}

export default function CertificatePage({ go }: { go: (r: Route) => void }) {
  const { user } = useAuth();
  const [nama, setNama] = useState(user?.nama_lengkap ?? "");
  const [program, setProgram] = useState(user?.program_kursus ?? "");
  const [tanggal, setTanggal] = useState(new Date().toISOString().slice(0, 10));
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (user) {
      setNama(user.nama_lengkap);
      setProgram(user.program_kursus);
    }
  }, [user]);

  const verified = user?.status_verifikasi === "TERVERIFIKASI";
  const nomor = useMemo(
    () => (user ? certNumber(user.id, program || user.program_kursus) : "-"),
    [user, program]
  );

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <Card className="max-w-sm rounded-2xl border-slate-200 p-8 text-center shadow-md">
          <p className="font-serif text-lg font-bold">Sesi berakhir</p>
          <Button className="mt-5 w-full bg-[#0A4A7E] hover:bg-[#083a63]" onClick={() => go({ name: "login" })}>
            Masuk
          </Button>
        </Card>
      </div>
    );
  }

  if (!verified) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <Card className="max-w-md rounded-2xl border-amber-200 bg-white p-8 text-center shadow-md">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
            <Lock className="h-7 w-7" />
          </div>
          <p className="mt-4 font-serif text-xl font-bold text-slate-900">Sertifikat Terkunci</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Sertifikat otomatis tersedia setelah pembayaran Anda diverifikasi admin
            (status akun menjadi <b>TERVERIFIKASI</b>).
          </p>
          <div className="mt-6 flex flex-col gap-2">
            <Button className="bg-[#0A4A7E] hover:bg-[#083a63]" onClick={() => go({ name: "member", tab: "pembayaran" })}>
              <FileText className="mr-2 h-4 w-4" /> Buka Menu Pembayaran
            </Button>
            <Button variant="outline" onClick={() => go({ name: "member" })}>
              <ArrowLeft className="mr-2 h-4 w-4" /> Kembali ke Dasbor
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const buildSvg = () => {
    const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const tgl = new Date(tanggal).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
  <defs>
    <linearGradient id="navy" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0A4A7E"/>
      <stop offset="100%" stop-color="#083a63"/>
    </linearGradient>
    <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.6" fill="#ffffff" opacity="0.35"/>
    </pattern>
  </defs>
  <rect width="1123" height="794" fill="#ffffff"/>
  <rect x="0" y="0" width="1123" height="794" fill="none" stroke="#0A4A7E" stroke-width="14"/>
  <rect x="26" y="26" width="1071" height="742" fill="none" stroke="#c9a227" stroke-width="2"/>
  <polygon points="1123,0 1123,300 823,0" fill="url(#navy)"/>
  <polygon points="1123,300 1123,470 953,300" fill="#0d5c9c" opacity="0.85"/>
  <rect x="880" y="30" width="220" height="150" fill="url(#dots)"/>
  <polygon points="0,794 0,560 300,794" fill="url(#navy)"/>
  <rect x="0" y="690" width="240" height="104" fill="url(#dots)"/>
  <text x="561" y="150" text-anchor="middle" font-family="Georgia, serif" font-size="26" letter-spacing="8" fill="#0A4A7E">ENJHINE ONLINE COURSES</text>
  <text x="561" y="182" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="13" letter-spacing="4" fill="#64748b">COURSES AND EVENTS &#183; ENJHINE.XYZ</text>
  <line x1="411" y1="205" x2="711" y2="205" stroke="#c9a227" stroke-width="3"/>
  <text x="561" y="290" text-anchor="middle" font-family="Georgia, serif" font-size="52" font-weight="bold" fill="#0A4A7E">SERTIFIKAT</text>
  <text x="561" y="326" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="16" letter-spacing="6" fill="#64748b">KELULUSAN PELATIHAN</text>
  <text x="561" y="400" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="15" fill="#475569">Diberikan kepada</text>
  <text x="561" y="462" text-anchor="middle" font-family="Georgia, serif" font-size="44" font-weight="bold" fill="#0f172a">${esc(nama)}</text>
  <line x1="311" y1="486" x2="811" y2="486" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="561" y="530" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="15" fill="#475569">telah menyelesaikan program</text>
  <text x="561" y="572" text-anchor="middle" font-family="Georgia, serif" font-size="26" font-weight="bold" fill="#0A4A7E">${esc(program)}</text>
  <text x="561" y="606" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="14" fill="#64748b">Diselenggarakan oleh Enjhine Online Courses</text>
  <text x="180" y="700" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="13" fill="#475569">${esc(tgl)}</text>
  <line x1="90" y1="712" x2="270" y2="712" stroke="#94a3b8" stroke-width="1"/>
  <text x="180" y="732" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="11" fill="#94a3b8">Tanggal Kelulusan</text>
  <text x="943" y="700" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="13" fill="#475569">Wahyudi</text>
  <line x1="853" y1="712" x2="1033" y2="712" stroke="#94a3b8" stroke-width="1"/>
  <text x="943" y="732" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="11" fill="#94a3b8">Direktur Program</text>
  <circle cx="561" cy="676" r="30" fill="#0A4A7E"/>
  <circle cx="561" cy="676" r="24" fill="none" stroke="#c9a227" stroke-width="2"/>
  <text x="561" y="683" text-anchor="middle" font-family="Georgia, serif" font-size="20" font-weight="bold" fill="#c9a227">E</text>
  <text x="561" y="762" text-anchor="middle" font-family="monospace" font-size="12" fill="#64748b">No. Sertifikat: ${esc(nomor)}</text>
</svg>`;
  };

  const downloadSvg = () => {
    const blob = new Blob([buildSvg()], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Sertifikat-${nama.replace(/\s+/g, "-")}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Sertifikat SVG berhasil diunduh.");
  };

  const downloadPng = () => {
    const svg = buildSvg();
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 2246;
      canvas.height = 1588;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        toast.error("Canvas tidak didukung.");
        URL.revokeObjectURL(url);
        return;
      }
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      canvas.toBlob((b) => {
        if (!b) {
          toast.error("Gagal membuat PNG.");
          return;
        }
        const purl = URL.createObjectURL(b);
        const a = document.createElement("a");
        a.href = purl;
        a.download = `Sertifikat-${nama.replace(/\s+/g, "-")}.png`;
        a.click();
        URL.revokeObjectURL(purl);
        toast.success("Sertifikat PNG berhasil diunduh.");
      }, "image/png");
    };
    img.onerror = () => {
      toast.error("Gagal memuat sertifikat.");
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const printCert = () => {
    const w = window.open("", "_blank", "width=1200,height=860");
    if (!w) {
      toast.error("Popup diblokir. Izinkan popup untuk mencetak.");
      return;
    }
    w.document.write(`<!doctype html><html><head><title>Sertifikat ${nama}</title>
      <style>@page{size:A4 landscape;margin:0}html,body{margin:0;padding:0}svg{width:100%;height:auto;display:block}</style>
      </head><body>${buildSvg()}<script>window.onload=function(){setTimeout(function(){window.print();},300);}<\/script></body></html>`);
    w.document.close();
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="relative overflow-hidden bg-[#0A4A7E] text-white no-print">
        <div className="absolute -top-20 right-0 h-56 w-56 rotate-12 bg-[#0d5c9c]" />
        <div
          className="absolute top-3 right-12 h-28 w-44 opacity-40"
          style={{ backgroundImage: "radial-gradient(#ffffff 1.5px, transparent 1.5px)", backgroundSize: "12px 12px" }}
        />
        <div className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
              <Award className="h-6 w-6" />
            </div>
            <div className="leading-tight">
              <p className="font-serif text-lg font-bold">Sertifikat Kelulusan</p>
              <p className="text-xs text-blue-100">Enjhine Online Courses</p>
            </div>
          </div>
          <Button variant="ghost" className="text-white hover:bg-white/10" onClick={() => go({ name: "member" })}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Dasbor
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="rounded-2xl border-slate-200 shadow-sm no-print">
            <CardContent className="space-y-4 p-6">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-emerald-600" />
                <Badge className="bg-emerald-100 text-emerald-800 ring-1 ring-emerald-200">TERVERIFIKASI</Badge>
              </div>
              <p className="font-serif text-lg font-bold text-slate-900">Data Sertifikat</p>
              <div className="space-y-3">
                <div className="space-y-2">
                  <Label>Nama pada Sertifikat</Label>
                  <Input value={nama} onChange={(e) => setNama(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Program Kursus</Label>
                  <Input value={program} onChange={(e) => setProgram(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Tanggal Kelulusan</Label>
                  <Input type="date" value={tanggal} onChange={(e) => setTanggal(e.target.value)} />
                </div>
                <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
                  <p className="text-xs text-muted-foreground">Nomor Sertifikat</p>
                  <p className="font-mono text-xs font-semibold text-slate-800">{nomor}</p>
                </div>
              </div>
              <div className="grid gap-2">
                <Button className="bg-[#0A4A7E] hover:bg-[#083a63]" onClick={downloadPng}>
                  <Download className="mr-2 h-4 w-4" /> Unduh PNG
                </Button>
                <Button variant="outline" onClick={downloadSvg}>
                  <Download className="mr-2 h-4 w-4" /> Unduh SVG
                </Button>
                <Button variant="outline" onClick={printCert}>
                  <Printer className="mr-2 h-4 w-4" /> Cetak / Simpan PDF
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Sertifikat dibuat otomatis dari data akun Anda. Unduhan PNG beresolusi tinggi siap dicetak A4 landscape.
              </p>
            </CardContent>
          </Card>

          <div className="lg:col-span-2">
            <Card className="overflow-hidden rounded-2xl border-slate-200 shadow-md">
              <CardContent className="p-0">
                <div className="w-full overflow-hidden bg-white">
                  <svg
                    ref={svgRef}
                    viewBox="0 0 1123 794"
                    className="block h-auto w-full"
                    dangerouslySetInnerHTML={{
                      __html: buildSvg().replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, ""),
                    }}
                  />
                </div>
              </CardContent>
            </Card>
            <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground no-print">
              <GraduationCap className="h-4 w-4" />
              Pratinjau sertifikat. Gunakan tombol unduh untuk menyimpan berkas.
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}