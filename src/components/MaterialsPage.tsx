import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { MODUL_MATERIALS, TIPE_TONE, type BahanAjar } from "@/lib/materials";
import { COURSE_MODULES } from "@/lib/modules";
import type { Route } from "@/App";
import {
  ArrowLeft, Search, FileText, Download, Layers,
  BookOpen, ChevronDown, ChevronUp, FolderOpen,
} from "lucide-react";

const TIPES: BahanAjar["tipe"][] = ["PDF Modul", "Slide Deck", "Worksheet", "Handout", "Dataset", "Template"];

export default function MaterialsPage({ go }: { go: (r: Route) => void }) {
  const [q, setQ] = useState("");
  const [tipe, setTipe] = useState<"ALL" | BahanAjar["tipe"]>("ALL");
  const [open, setOpen] = useState<string | null>(null);

  const courses = useMemo(() => {
    return COURSE_MODULES.map((c) => {
      const moduls = MODUL_MATERIALS.filter((m) => m.course === c.course).map((m) => ({
        ...m,
        bahan: m.bahan.filter((b) => {
          const okT = tipe === "ALL" || b.tipe === tipe;
          const okQ =
            q === "" ||
            b.judul.toLowerCase().includes(q.toLowerCase()) ||
            m.modulJudul.toLowerCase().includes(q.toLowerCase()) ||
            c.course.toLowerCase().includes(q.toLowerCase());
          return okT && okQ;
        }),
      })).filter((m) => m.bahan.length > 0);
      return { ...c, moduls };
    }).filter((c) => c.moduls.length > 0);
  }, [q, tipe]);

  const totalBahan = MODUL_MATERIALS.reduce((n, m) => n + m.bahan.length, 0);
  const totalPdf = MODUL_MATERIALS.reduce((n, m) => n + m.bahan.filter((b) => b.tipe === "PDF Modul").length, 0);
  const totalHalaman = MODUL_MATERIALS.reduce(
    (n, m) => n + m.bahan.filter((b) => b.tipe === "PDF Modul").reduce((s, b) => s + b.halaman, 0),
    0
  );

  const download = (b: BahanAjar) => {
    const body = `ENJHINE ONLINE COURSES\nBahan Ajar: ${b.judul}\nTipe: ${b.tipe}\nUkuran: ${b.ukuran}\nHalaman: ${b.halaman}\n\nFile ini adalah placeholder unduhan.`;
    const blob = new Blob([body], { type: "text/plain;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = b.judul.replace(/\.[^.]+$/, "") + ".txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="relative overflow-hidden bg-[#0A4A7E] text-white">
        <div className="absolute -top-20 right-0 h-56 w-56 rotate-12 bg-[#0d5c9c]" />
        <div className="absolute bottom-0 right-40 h-32 w-32 -rotate-12 bg-[#083a63]" />
        <div
          className="absolute top-3 right-12 h-28 w-44 opacity-40"
          style={{ backgroundImage: "radial-gradient(#ffffff 1.5px, transparent 1.5px)", backgroundSize: "12px 12px" }}
        />
        <div className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
              <FolderOpen className="h-6 w-6" />
            </div>
            <div className="leading-tight">
              <p className="font-serif text-lg font-bold">Materi & Bahan Ajar</p>
              <p className="text-xs text-blue-100">Enjhine Online Courses</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" className="text-white hover:bg-white/10" onClick={() => go({ name: "modules" })}>
              <BookOpen className="mr-1 h-4 w-4" /> Modul Ajar
            </Button>
            <Button variant="ghost" className="text-white hover:bg-white/10" onClick={() => go({ name: "catalog" })}>
              <ArrowLeft className="mr-1 h-4 w-4" /> Katalog
            </Button>
          </div>
        </div>
        <div className="relative mx-auto max-w-7xl px-6 pb-8">
          <h1 className="font-serif text-3xl font-bold sm:text-4xl">Perpustakaan Bahan Ajar Lengkap</h1>
          <p className="mt-2 max-w-2xl text-blue-100">
            {totalBahan} bahan ajar siap unduh — {totalPdf} PDF modul, {totalHalaman} halaman materi, plus slide deck,
            worksheet, handout, dataset, dan template.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-6 py-8">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "Total Bahan Ajar", value: totalBahan, tone: "bg-[#0A4A7E]/10 text-[#0A4A7E]", icon: Layers },
            { label: "PDF Modul", value: totalPdf, tone: "bg-rose-50 text-rose-700", icon: FileText },
            { label: "Total Halaman", value: totalHalaman, tone: "bg-emerald-50 text-emerald-700", icon: BookOpen },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <Card key={s.label} className="rounded-2xl border-slate-200 shadow-sm">
                <CardContent className="flex items-center gap-4 p-5">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${s.tone}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-serif text-2xl font-bold">{s.value}</p>
                    <p className="text-xs text-muted-foreground">{s.label}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-64 flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input className="pl-9" placeholder="Cari bahan ajar, modul, atau kursus..." value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setTipe("ALL")}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                tipe === "ALL" ? "bg-[#0A4A7E] text-white shadow-sm" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100"
              }`}
            >
              Semua Tipe
            </button>
            {TIPES.map((t) => (
              <button
                key={t}
                onClick={() => setTipe(t)}
                className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                  tipe === t ? "bg-[#0A4A7E] text-white shadow-sm" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {courses.map((c) => {
            const isOpen = open === c.course;
            const count = c.moduls.reduce((n, m) => n + m.bahan.length, 0);
            return (
              <Card key={c.course} className="overflow-hidden rounded-2xl border-slate-200 shadow-sm">
                <button
                  className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-slate-50"
                  onClick={() => setOpen(isOpen ? null : c.course)}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0A4A7E]/10 text-[#0A4A7E]">
                      <FolderOpen className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-serif text-lg font-bold text-slate-900">{c.course}</p>
                        <Badge className="border-0 bg-emerald-100 text-emerald-700">TERSEDIA</Badge>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {c.moduls.length} modul • {count} bahan ajar tersedia
                      </p>
                    </div>
                  </div>
                  {isOpen ? <ChevronUp className="h-5 w-5 shrink-0 text-slate-400" /> : <ChevronDown className="h-5 w-5 shrink-0 text-slate-400" />}
                </button>

                {isOpen && (
                  <div className="space-y-4 border-t border-slate-100 bg-slate-50/60 p-5">
                    {c.moduls.map((m) => (
                      <div key={m.modulNo} className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
                        <div className="flex items-center gap-2">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0A4A7E] text-xs font-bold text-white">
                            {m.modulNo}
                          </span>
                          <p className="font-medium text-slate-900">{m.modulJudul}</p>
                        </div>
                        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                          {m.bahan.map((b) => (
                            <div key={b.judul} className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 p-3 ring-1 ring-slate-200">
                              <div className="min-w-0">
                                <Badge className={`border-0 ${TIPE_TONE[b.tipe]}`}>{b.tipe}</Badge>
                                <p className="mt-1.5 truncate text-xs font-medium text-slate-800">{b.judul}</p>
                                <p className="text-xs text-muted-foreground">{b.ukuran} • {b.halaman} hal.</p>
                              </div>
                              <Button
                                size="sm"
                                variant="outline"
                                className="shrink-0 border-[#0A4A7E]/30 text-[#0A4A7E] hover:bg-[#0A4A7E]/5"
                                onClick={() => download(b)}
                              >
                                <Download className="h-4 w-4" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            );
          })}

          {courses.length === 0 && (
            <Card className="rounded-2xl border-dashed border-slate-300 bg-white p-12 text-center shadow-sm">
              <p className="font-serif text-lg font-bold">Tidak ada bahan ajar ditemukan</p>
              <p className="mt-1 text-sm text-muted-foreground">Coba kata kunci atau tipe bahan lain.</p>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}