import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CATEGORIES, DESIGN_PROMPT } from "@/lib/catalog";
import { buildCatalogPdf, buildBrochurePdf, buildPromptPdf, downloadBlob } from "@/lib/pdf";
import type { Route } from "@/App";
import { toast } from "sonner";
import {
  GraduationCap, FileText, Download, Eye, ArrowLeft, BookOpen, Table2, Palette, X,
} from "lucide-react";

type DocKey = "catalog" | "brochure" | "prompt";

interface DocDef {
  key: DocKey;
  title: string;
  desc: string;
  file: string;
  icon: typeof FileText;
  accent: string;
  build: () => Blob;
}

const DOCS: DocDef[] = [
  {
    key: "catalog",
    title: "Katalog Kursus Lengkap",
    desc: "5 kategori utama, 30 program kursus, tabel penawaran brosur, dan prompt desain visual dalam satu dokumen.",
    file: "Enjhine-Katalog-Kursus-Lengkap.pdf",
    icon: BookOpen,
    accent: "bg-[#0A4A7E]/10 text-[#0A4A7E]",
    build: buildCatalogPdf,
  },
  {
    key: "brochure",
    title: "Brosur Penawaran Program",
    desc: "Tabel penawaran promosi: target peserta, durasi belajar, fasilitas utama, dan estimasi harga pasar.",
    file: "Enjhine-Brosur-Penawaran.pdf",
    icon: Table2,
    accent: "bg-orange-100 text-orange-700",
    build: buildBrochurePdf,
  },
  {
    key: "prompt",
    title: "Prompt Desain Visual",
    desc: "Prompt bahasa Inggris siap pakai untuk Midjourney/Canva beserta panduan singkat penggunaan.",
    file: "Enjhine-Prompt-Desain-Visual.pdf",
    icon: Palette,
    accent: "bg-violet-100 text-violet-700",
    build: buildPromptPdf,
  },
];

export default function DocumentsPage({ go }: { go: (r: Route) => void }) {
  const [reader, setReader] = useState<DocKey | null>(null);
  const [url, setUrl] = useState<string>("");

  const openReader = (d: DocDef) => {
    const blob = d.build();
    const u = URL.createObjectURL(blob);
    setUrl(u);
    setReader(d.key);
  };

  const closeReader = () => {
    if (url) URL.revokeObjectURL(url);
    setUrl("");
    setReader(null);
  };

  const download = (d: DocDef) => {
    downloadBlob(d.build(), d.file);
    toast.success(`${d.title} berhasil diunduh.`);
  };

  const activeDoc = useMemo(() => DOCS.find((d) => d.key === reader) ?? null, [reader]);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="relative overflow-hidden bg-[#0A4A7E] text-white">
        <div className="absolute -top-24 -right-10 h-72 w-72 rotate-12 bg-[#0d5c9c]" />
        <div className="absolute -bottom-16 right-48 h-40 w-40 -rotate-12 bg-[#083a63]" />
        <div
          className="absolute top-6 right-16 h-32 w-52 opacity-40"
          style={{ backgroundImage: "radial-gradient(#ffffff 1.5px, transparent 1.5px)", backgroundSize: "12px 12px" }}
        />
        <div className="relative mx-auto max-w-7xl px-6 py-5">
          <div className="flex items-center justify-between">
            <button className="flex items-center gap-3" onClick={() => go({ name: "catalog" })}>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div className="text-left leading-tight">
                <p className="font-serif text-lg font-bold">Enjhine Online Courses</p>
                <p className="text-xs text-blue-100">Courses and Events</p>
              </div>
            </button>
            <Button variant="ghost" className="text-white hover:bg-white/10" onClick={() => go({ name: "catalog" })}>
              <ArrowLeft className="mr-1 h-4 w-4" /> Kembali ke Katalog
            </Button>
          </div>
          <div className="mt-10 max-w-3xl pb-8">
            <Badge className="border-0 bg-[#F97316] text-white">
              <FileText className="mr-1 h-3 w-3" /> Dokumen PDF Siap Unduh & Baca Online
            </Badge>
            <h1 className="mt-4 font-serif text-4xl font-bold leading-tight sm:text-5xl">Pusat Dokumen PDF</h1>
            <p className="mt-4 max-w-2xl text-blue-100">
              Semua materi katalog tersedia sebagai file PDF lengkap — dapat diunduh dan dibaca langsung di browser.
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-6 py-10">
        <div className="grid gap-6 md:grid-cols-3">
          {DOCS.map((d) => {
            const Icon = d.icon;
            return (
              <Card key={d.key} className="flex flex-col rounded-2xl border-slate-200 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <CardHeader>
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${d.accent}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="mt-3 font-serif text-lg">{d.title}</CardTitle>
                  <CardDescription>{d.desc}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto flex gap-2">
                  <Button className="flex-1 bg-[#0A4A7E] hover:bg-[#083a63]" onClick={() => openReader(d)}>
                    <Eye className="mr-1 h-4 w-4" /> Baca Online
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={() => download(d)}>
                    <Download className="mr-1 h-4 w-4" /> Unduh
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="rounded-2xl border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle className="font-serif text-xl">Ringkasan Isi Dokumen</CardTitle>
            <CardDescription>Pratinjau konten yang tertulis di dalam file PDF.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
                <p className="font-serif text-2xl font-bold text-[#0A4A7E]">{CATEGORIES.length}</p>
                <p className="text-xs text-muted-foreground">Kategori utama</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
                <p className="font-serif text-2xl font-bold text-[#0A4A7E]">
                  {CATEGORIES.reduce((n, c) => n + c.courses.length, 0)}
                </p>
                <p className="text-xs text-muted-foreground">Program kursus</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
                <p className="font-serif text-2xl font-bold text-[#0A4A7E]">3</p>
                <p className="text-xs text-muted-foreground">File PDF siap unduh</p>
              </div>
            </div>
            <div className="rounded-xl bg-slate-900 p-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Prompt Desain Visual</p>
              <p className="font-mono text-xs leading-relaxed text-slate-100">{DESIGN_PROMPT}</p>
            </div>
          </CardContent>
        </Card>
      </main>

      {reader && activeDoc && (
        <div className="fixed inset-0 z-50 flex flex-col bg-slate-900/70 backdrop-blur-sm">
          <div className="flex items-center justify-between bg-[#0A4A7E] px-6 py-3 text-white">
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5" />
              <div className="leading-tight">
                <p className="text-sm font-semibold">{activeDoc.title}</p>
                <p className="text-xs text-blue-100">{activeDoc.file}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button className="bg-[#F97316] hover:bg-[#ea6a0c]" onClick={() => download(activeDoc)}>
                <Download className="mr-1 h-4 w-4" /> Unduh PDF
              </Button>
              <Button variant="ghost" className="text-white hover:bg-white/10" onClick={closeReader}>
                <X className="h-5 w-5" />
              </Button>
            </div>
          </div>
          <div className="flex-1 bg-slate-100 p-4">
            <iframe title={activeDoc.title} src={url} className="h-full w-full rounded-xl border border-slate-300 bg-white shadow-md" />
          </div>
        </div>
      )}
    </div>
  );
}