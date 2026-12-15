import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { COURSE_MODULES } from "@/lib/modules";
import { materialsFor } from "@/lib/materials";
import type { Route } from "@/App";
import {
  BookOpen, ArrowLeft, Search, Clock, CheckCircle2,
  Layers, ChevronDown, ChevronUp, FileText, FolderOpen, Download,
} from "lucide-react";

export default function CourseModulesPage({ go }: { go: (r: Route) => void }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(COURSE_MODULES[0]?.course ?? null);

  const shown = useMemo(() => {
    return COURSE_MODULES.filter((c) => {
      return (
        q === "" ||
        c.course.toLowerCase().includes(q.toLowerCase()) ||
        c.modul.some((m) => m.judul.toLowerCase().includes(q.toLowerCase()))
      );
    });
  }, [q]);

  const tersedia = COURSE_MODULES.length;
  const totalModul = COURSE_MODULES.reduce((n, c) => n + c.totalModul, 0);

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
              <BookOpen className="h-6 w-6" />
            </div>
            <div className="leading-tight">
              <p className="font-serif text-lg font-bold">Modul Ajar Tiap Kursus</p>
              <p className="text-xs text-blue-100">Enjhine Online Courses</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" className="text-white hover:bg-white/10" onClick={() => go({ name: "materials" })}>
              <FolderOpen className="mr-1 h-4 w-4" /> Bahan Ajar
            </Button>
            <Button variant="ghost" className="text-white hover:bg-white/10" onClick={() => go({ name: "catalog" })}>
              <ArrowLeft className="mr-1 h-4 w-4" /> Katalog
            </Button>
          </div>
        </div>
        <div className="relative mx-auto max-w-7xl px-6 pb-8">
          <h1 className="font-serif text-3xl font-bold sm:text-4xl">Cek Ketersediaan & Isi Modul Ajar</h1>
          <p className="mt-2 max-w-2xl text-blue-100">
            Tersedia {tersedia} kursus dengan {totalModul} modul. Setiap modul memuat tujuan belajar, pokok bahasan, praktik, penilaian, dan luaran.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-6 py-8">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "Kursus Tersedia", value: tersedia, tone: "bg-emerald-50 text-emerald-700", icon: CheckCircle2 },
            { label: "Total Modul Ajar", value: totalModul, tone: "bg-[#0A4A7E]/10 text-[#0A4A7E]", icon: Layers },
            { label: "Isi Setiap Modul", value: "Lengkap", tone: "bg-amber-50 text-amber-700", icon: Clock },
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

        <div className="relative min-w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input className="pl-9" placeholder="Cari kursus atau judul modul..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>

        <div className="space-y-4">
          {shown.map((c) => {
            const isOpen = open === c.course;
            return (
              <Card key={c.course} className="overflow-hidden rounded-2xl border-slate-200 shadow-sm">
                <button
                  className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-slate-50"
                  onClick={() => setOpen(isOpen ? null : c.course)}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-serif text-lg font-bold text-slate-900">{c.course}</p>
                        <Badge className="border-0 bg-emerald-100 text-emerald-700">TERSEDIA</Badge>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {c.totalModul} modul • {c.totalJam} pembelajaran
                        {c.category ? ` • ${c.category}` : ""}
                      </p>
                    </div>
                  </div>
                  {isOpen ? <ChevronUp className="h-5 w-5 shrink-0 text-slate-400" /> : <ChevronDown className="h-5 w-5 shrink-0 text-slate-400" />}
                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 bg-slate-50/60 p-5">
                    <div className="grid gap-3 md:grid-cols-2">
                      {c.modul.map((m) => {
                        const bahan = materialsFor(c.course, m.no);
                        return (
                          <div key={m.no} className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0A4A7E] text-xs font-bold text-white">
                                  {m.no}
                                </span>
                                <p className="font-medium text-slate-900">{m.judul}</p>
                              </div>
                              <span className="shrink-0 text-xs text-muted-foreground">{m.durasi}</span>
                            </div>
                            <ul className="mt-3 space-y-1.5 pl-1">
                              {m.materi.map((x) => (
                                <li key={x} className="flex items-start gap-2 text-xs text-slate-600">
                                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#F97316]" />
                                  {x}
                                </li>
                              ))}
                            </ul>
                            {m.hasilBelajar && (
                              <div className="mt-3 space-y-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
                                <p><span className="font-semibold text-slate-800">Tujuan:</span> {m.hasilBelajar}</p>
                                {m.prasyarat && <p><span className="font-semibold text-slate-800">Prasyarat:</span> {m.prasyarat}</p>}
                                {m.praktik && <p><span className="font-semibold text-slate-800">Praktik:</span> {m.praktik}</p>}
                                {m.luaran && <p><span className="font-semibold text-slate-800">Luaran:</span> {m.luaran}</p>}
                                {m.penilaian && (
                                  <p><span className="font-semibold text-slate-800">Penilaian:</span> {m.penilaian.join(" · ")}</p>
                                )}
                              </div>
                            )}
                            {bahan.length > 0 && (
                              <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                                <span className="flex items-center gap-1 text-xs font-medium text-[#0A4A7E]">
                                  <FileText className="h-3.5 w-3.5" /> {bahan.length} bahan ajar
                                </span>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="h-7 border-[#0A4A7E]/30 text-xs text-[#0A4A7E] hover:bg-[#0A4A7E]/5"
                                  onClick={() => go({ name: "materials" })}
                                >
                                  <Download className="mr-1 h-3 w-3" /> Unduh
                                </Button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </Card>
            );
          })}

          {shown.length === 0 && (
            <Card className="rounded-2xl border-dashed border-slate-300 bg-white p-12 text-center shadow-sm">
              <p className="font-serif text-lg font-bold">Tidak ada kursus ditemukan</p>
              <p className="mt-1 text-sm text-muted-foreground">Coba kata kunci lain.</p>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}