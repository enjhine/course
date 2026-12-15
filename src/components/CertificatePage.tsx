import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { api, type UserRow } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import type { Route } from "@/App";
import { toast } from "sonner";
import { GraduationCap, ArrowLeft, Download, Printer, Award, Lock } from "lucide-react";

export default function CertificatePage({ go }: { go: (r: Route) => void }) {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserRow | null>(null);
  const [loading, setLoading] = useState(true);
  const printRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    (async () => {
      const me = await api.me();
      setProfile(me);
      setLoading(false);
    })();
  }, []);

  const verified = profile?.status_verifikasi === "TERVERIFIKASI";
  const certId = profile ? `ENJ-CERT-${String(profile.id).padStart(5, "0")}` : "-";
  const tanggal = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

  const download = () => {
    if (!verified) {
      toast.error("Sertifikat hanya tersedia untuk peserta TERVERIFIKASI.");
      return;
    }
    const node = printRef.current;
    if (!node) return;
    const w = window.open("", "_blank", "width=1100,height=800");
    if (!w) {
      toast.error("Popup diblokir. Izinkan popup untuk mengunduh sertifikat.");
      return;
    }
    w.document.write(`<!DOCTYPE html><html><head><title>${certId}</title>
      <style>
        *{box-sizing:border-box;margin:0;padding:0}
        body{font-family:Georgia,'Times New Roman',serif;background:#fff;padding:24px;color:#0f172a}
        .cert{width:1000px;height:700px;margin:0 auto;border:14px solid #0A4A7E;position:relative;overflow:hidden;background:#fff}
        .corner{position:absolute;width:220px;height:220px;background:#0A4A7E;opacity:.08}
        .c1{top:-90px;right:-90px;transform:rotate(18deg)}
        .c2{bottom:-90px;left:-90px;transform:rotate(18deg)}
        .dots{position:absolute;top:24px;right:24px;width:200px;height:120px;opacity:.25;
          background-image:radial-gradient(#0A4A7E 1.6px,transparent 1.6px);background-size:12px 12px}
        .inner{position:relative;padding:56px 64px;height:100%;display:flex;flex-direction:column}
        .brand{display:flex;align-items:center;gap:12px}
        .logo{width:46px;height:46px;border-radius:12px;background:#0A4A7E;color:#fff;display:flex;align-items:center;justify-content:center;font-size:24px}
        .brand h1{font-size:20px;color:#0A4A7E;letter-spacing:.5px}
        .brand p{font-size:12px;color:#64748b;font-family:Arial,sans-serif}
        .title{margin-top:34px;font-size:44px;color:#0A4A7E;letter-spacing:2px}
        .sub{font-size:13px;letter-spacing:4px;color:#94a3b8;font-family:Arial,sans-serif;text-transform:uppercase;margin-top:6px}
        .name{margin-top:28px;font-size:40px;font-weight:bold;border-bottom:2px solid #0A4A7E;display:inline-block;padding-bottom:6px}
        .body{margin-top:22px;font-size:15px;line-height:1.7;color:#334155;max-width:720px;font-family:Arial,sans-serif}
        .prog{color:#0A4A7E;font-weight:bold}
        .foot{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end}
        .meta{font-family:Arial,sans-serif;font-size:12px;color:#64748b}
        .meta b{color:#0f172a}
        .sign{text-align:center;font-family:Arial,sans-serif}
        .sign .line{width:220px;border-top:1px solid #94a3b8;margin-top:44px;padding-top:8px;font-size:12px;color:#475569}
        .seal{width:96px;height:96px;border-radius:50%;border:3px solid #ca8a04;color:#ca8a04;display:flex;align-items:center;justify-content:center;font-size:11px;text-align:center;font-family:Arial,sans-serif;font-weight:bold;line-height:1.2}
        @media print{body{padding:0}.cert{border-width:12px}}
      </style></head><body>
      <div class="cert">
        <div class="corner c1"></div><div class="corner c2"></div><div class="dots"></div>
        <div class="inner">
          <div class="brand">
            <div class="logo">&#127891;</div>
            <div><h1>ENJHINE ONLINE COURSES</h1><p>Courses and Events &middot; enjhine.xyz</p></div>
          </div>
          <div class="title">SERTIFIKAT</div>
          <div class="sub">Certificate of Completion</div>
          <div class="name">${profile?.nama_lengkap ?? ""}</div>
          <div class="body">
            Diberikan sebagai bukti telah menyelesaikan seluruh rangkaian pembelajaran pada program
            <span class="prog"> ${profile?.program_kursus ?? ""}</span> yang diselenggarakan oleh
            Enjhine Online Courses. Peserta dinyatakan <b>TERVERIFIKASI</b> dan berhak atas
            sertifikat ini beserta seluruh materi premium program terkait.
          </div>
          <div class="foot">
            <div class="meta">
              <div>No. Sertifikat: <b>${certId}</b></div>
              <div>Tanggal Terbit: <b>${tanggal}</b></div>
              <div>Jadwal Kelas: <b>${profile?.jadwal_kelas ?? "-"}</b></div>
            </div>
            <div class="seal">VERIFIED<br/>ENJHINE<br/>XYZ</div>
            <div class="sign">
              <div class="line">Wahyudi &mdash; Founder<br/>Enjhine Online Courses</div>
            </div>
          </div>
        </div>
      </div>
      <script>window.onload=function(){setTimeout(function(){window.print();},350);}<\/script>
      </body></html>`);
    w.document.close();
    toast.success("Sertifikat siap diunduh / dicetak.");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-sm text-muted-foreground">Memuat sertifikat...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="relative overflow-hidden bg-[#0A4A7E] text-white">
        <div className="absolute -top-16 right-0 h-48 w-48 rotate-12 bg-[#0d5c9c]" />
        <div
          className="absolute top-2 right-16 h-24 w-40 opacity-40"
          style={{ backgroundImage: "radial-gradient(#ffffff 1.5px, transparent 1.5px)", backgroundSize: "12px 12px" }}
        />
        <div className="relative mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
              <Award className="h-6 w-6" />
            </div>
            <div className="leading-tight">
              <p className="font-serif text-lg font-bold">Sertifikat Kelulusan</p>
              <p className="text-xs text-blue-100">enjhine.xyz</p>
            </div>
          </div>
          <Button variant="ghost" className="text-white hover:bg-white/10" onClick={() => go({ name: "member", tab: "beranda" })}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Dasbor
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        {!verified ? (
          <Card className="rounded-2xl border-amber-200 bg-amber-50 shadow-sm">
            <CardContent className="flex flex-col items-center gap-3 p-10 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                <Lock className="h-7 w-7" />
              </div>
              <p className="font-serif text-xl font-bold text-slate-900">Sertifikat Belum Tersedia</p>
              <p className="max-w-md text-sm text-muted-foreground">
                Sertifikat otomatis terbuka setelah pembayaran Anda diverifikasi admin
                (status <b>TERVERIFIKASI</b>). Selesaikan konfirmasi pembayaran terlebih dahulu.
              </p>
              <Button className="mt-2 bg-[#0A4A7E] hover:bg-[#083a63]" onClick={() => go({ name: "member", tab: "pembayaran" })}>
                Ke Menu Pembayaran
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="font-serif text-2xl font-bold text-slate-900">Sertifikat Anda Siap</h1>
                <p className="text-sm text-muted-foreground">
                  Klik unduh untuk membuka pratinjau cetak, lalu simpan sebagai PDF.
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => window.print()}>
                  <Printer className="mr-2 h-4 w-4" /> Cetak Halaman
                </Button>
                <Button className="bg-[#0A4A7E] hover:bg-[#083a63]" onClick={download}>
                  <Download className="mr-2 h-4 w-4" /> Unduh Sertifikat
                </Button>
              </div>
            </div>

            <Card className="overflow-hidden rounded-2xl border-slate-200 shadow-md">
              <CardContent className="p-0">
                <div ref={printRef} className="relative overflow-hidden bg-white p-8 sm:p-12">
                  <div className="absolute -top-24 -right-24 h-64 w-64 rotate-12 bg-[#0A4A7E]/10" />
                  <div className="absolute -bottom-24 -left-24 h-64 w-64 rotate-12 bg-[#0A4A7E]/5" />
                  <div
                    className="absolute top-6 right-6 h-24 w-44 opacity-25"
                    style={{ backgroundImage: "radial-gradient(#0A4A7E 1.6px, transparent 1.6px)", backgroundSize: "12px 12px" }}
                  />
                  <div className="relative rounded-xl border-4 border-[#0A4A7E] p-8 sm:p-12">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0A4A7E] text-white">
                        <GraduationCap className="h-7 w-7" />
                      </div>
                      <div className="leading-tight">
                        <p className="font-serif text-lg font-bold tracking-wide text-[#0A4A7E]">ENJHINE ONLINE COURSES</p>
                        <p className="text-xs text-muted-foreground">Courses and Events &middot; enjhine.xyz</p>
                      </div>
                    </div>

                    <p className="mt-10 font-serif text-4xl font-bold tracking-widest text-[#0A4A7E]">SERTIFIKAT</p>
                    <p className="mt-1 text-xs uppercase tracking-widest text-slate-400">Certificate of Completion</p>

                    <p className="mt-8 inline-block border-b-2 border-[#0A4A7E] pb-1 font-serif text-3xl font-bold text-slate-900">
                      {profile?.nama_lengkap}
                    </p>

                    <p className="mt-6 max-w-2xl text-sm leading-relaxed text-slate-600">
                      Diberikan sebagai bukti telah menyelesaikan seluruh rangkaian pembelajaran pada program{" "}
                      <span className="font-semibold text-[#0A4A7E]">{profile?.program_kursus}</span> yang
                      diselenggarakan oleh Enjhine Online Courses. Peserta dinyatakan{" "}
                      <span className="font-semibold text-emerald-700">TERVERIFIKASI</span> dan berhak atas
                      sertifikat ini beserta seluruh materi premium program terkait.
                    </p>

                    <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
                      <div className="space-y-1 text-xs text-muted-foreground">
                        <p>No. Sertifikat: <span className="font-semibold text-slate-800">{certId}</span></p>
                        <p>Tanggal Terbit: <span className="font-semibold text-slate-800">{tanggal}</span></p>
                        <p>Jadwal Kelas: <span className="font-semibold text-slate-800">{profile?.jadwal_kelas}</span></p>
                      </div>
                      <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-amber-500 text-center text-xs font-bold leading-tight text-amber-600">
                        VERIFIED<br />ENJHINE<br />XYZ
                      </div>
                      <div className="text-center">
                        <div className="mt-10 w-56 border-t border-slate-400 pt-2 text-xs text-slate-500">
                          Wahyudi &mdash; Founder<br />Enjhine Online Courses
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </main>
    </div>
  );
}