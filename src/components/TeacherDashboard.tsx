import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api, PROGRAMS, type MateriRow } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import type { Route } from "@/App";
import { toast } from "sonner";
import {
  GraduationCap, LogOut, BookOpen, Upload, FileText, Video, Image as ImageIcon,
  Bold, Italic, Underline, List, ListOrdered, Link2, Heading2, Quote, Code2,
  Save, Trash2, Plus, Eye, Paperclip, X, Film, Music, FileCode2,
} from "lucide-react";

type Tab = "materi" | "modul" | "media";

interface MediaItem {
  id: string;
  nama: string;
  tipe: "image" | "video" | "audio" | "doc";
  size: string;
  url: string;
}

const seedMedia: MediaItem[] = [
  { id: "m1", nama: "slide-pengantar.png", tipe: "image", size: "412 KB", url: "#" },
  { id: "m2", nama: "demo-aplikasi.mp4", tipe: "video", size: "18.4 MB", url: "#" },
  { id: "m3", nama: "narasi-modul1.mp3", tipe: "audio", size: "3.1 MB", url: "#" },
  { id: "m4", nama: "handout-latihan.pdf", tipe: "doc", size: "890 KB", url: "#" },
];

const mediaIcon = (t: MediaItem["tipe"]) =>
  t === "image" ? ImageIcon : t === "video" ? Film : t === "audio" ? Music : FileCode2;

const mediaTone = (t: MediaItem["tipe"]) =>
  t === "image"
    ? "bg-sky-50 text-sky-700"
    : t === "video"
    ? "bg-rose-50 text-rose-700"
    : t === "audio"
    ? "bg-violet-50 text-violet-700"
    : "bg-amber-50 text-amber-700";

export default function TeacherDashboard({ go }: { go: (r: Route) => void }) {
  const { user, setUser } = useAuth();
  const [tab, setTab] = useState<Tab>("materi");
  const [materi, setMateri] = useState<MateriRow[]>([]);
  const [media, setMedia] = useState<MediaItem[]>(seedMedia);
  const [judul, setJudul] = useState("");
  const [program, setProgram] = useState(PROGRAMS[0]);
  const [tipe, setTipe] = useState<"GRATIS" | "PREMIUM">("GRATIS");
  const [link, setLink] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [preview, setPreview] = useState(false);
  const editorRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = async () => setMateri(await api.listMateri());
  useEffect(() => { load(); }, []);

  const myMateri = useMemo(
    () => materi.filter((m) => m.program_kursus === program),
    [materi, program]
  );

  if (!user || (user.role !== "pengajar" && user.role !== "admin")) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <Card className="max-w-sm rounded-2xl border-slate-200 p-8 text-center shadow-md">
          <p className="font-serif text-lg font-bold">Akses khusus pengajar</p>
          <p className="mt-1 text-sm text-muted-foreground">Silakan masuk dengan akun pengajar.</p>
          <Button className="mt-5 w-full bg-[#0A4A7E] hover:bg-[#083a63]" onClick={() => go({ name: "login" })}>
            Masuk sebagai Pengajar
          </Button>
        </Card>
      </div>
    );
  }

  const logout = async () => {
    await api.logout();
    setUser(null);
    toast.success("Berhasil keluar.");
    go({ name: "catalog" });
  };

  const exec = (cmd: string, val?: string) => {
    editorRef.current?.focus();
    document.execCommand(cmd, false, val);
  };

  const insertLink = () => {
    const url = window.prompt("Masukkan URL tautan:", "https://");
    if (url) exec("createLink", url);
  };

  const simpanMateri = async () => {
    if (!judul.trim()) {
      toast.error("Judul materi wajib diisi.");
      return;
    }
    const isi = editorRef.current?.innerHTML ?? "";
    await api.saveMateri({
      id: undefined,
      program_kursus: program,
      judul,
      deskripsi: deskripsi || isi.replace(/<[^>]+>/g, "").slice(0, 140),
      tipe_akses: tipe,
      link: link || "#",
    } as never);
    await load();
    setJudul(""); setDeskripsi(""); setLink("");
    if (editorRef.current) editorRef.current.innerHTML = "";
    toast.success("Materi & modul ajar berhasil diunggah.");
  };

  const hapus = async (id: number) => {
    await api.deleteMateri(id);
    await load();
    toast.success("Materi dihapus.");
  };

  const onUpload = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const added: MediaItem[] = Array.from(files).map((f, i) => {
      const t: MediaItem["tipe"] = f.type.startsWith("image")
        ? "image"
        : f.type.startsWith("video")
        ? "video"
        : f.type.startsWith("audio")
        ? "audio"
        : "doc";
      return {
        id: `u${Date.now()}-${i}`,
        nama: f.name,
        tipe: t,
        size: f.size > 1048576 ? `${(f.size / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(f.size / 1024))} KB`,
        url: URL.createObjectURL(f),
      };
    });
    setMedia((m) => [...added, ...m]);
    toast.success(`${added.length} media ajar diunggah.`);
  };

  const TABS: { key: Tab; label: string; icon: typeof BookOpen }[] = [
    { key: "materi", label: "Upload Materi", icon: BookOpen },
    { key: "modul", label: "Modul Ajar (Editor)", icon: FileText },
    { key: "media", label: "Media Ajar", icon: Video },
  ];

  const TOOLS = [
    { icon: Bold, cmd: "bold", label: "Bold" },
    { icon: Italic, cmd: "italic", label: "Italic" },
    { icon: Underline, cmd: "underline", label: "Underline" },
    { icon: Heading2, cmd: "formatBlock", val: "H2", label: "Heading" },
    { icon: List, cmd: "insertUnorderedList", label: "Bullet" },
    { icon: ListOrdered, cmd: "insertOrderedList", label: "Numbered" },
    { icon: Quote, cmd: "formatBlock", val: "BLOCKQUOTE", label: "Quote" },
    { icon: Code2, cmd: "formatBlock", val: "PRE", label: "Code" },
  ];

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
              <GraduationCap className="h-6 w-6" />
            </div>
            <div className="leading-tight">
              <p className="font-serif text-lg font-bold">Dasbor Pengajar</p>
              <p className="text-xs text-blue-100">Enjhine Online Courses</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium">{user.nama_lengkap}</p>
              <p className="text-xs text-blue-100">Pengajar</p>
            </div>
            <Button variant="ghost" className="text-white hover:bg-white/10" onClick={logout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="relative mx-auto max-w-7xl px-6 pb-6">
          <div className="flex flex-wrap gap-2">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = tab === t.key;
              return (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition ${
                    active ? "bg-white text-[#0A4A7E] shadow-sm" : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  <Icon className="h-4 w-4" /> {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-6 py-8">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "Materi Program Ini", value: myMateri.length, tone: "bg-[#0A4A7E]/10 text-[#0A4A7E]" },
            { label: "Media Ajar", value: media.length, tone: "bg-emerald-50 text-emerald-700" },
            { label: "Premium", value: myMateri.filter((m) => m.tipe_akses === "PREMIUM").length, tone: "bg-amber-50 text-amber-700" },
          ].map((s) => (
            <Card key={s.label} className="rounded-2xl border-slate-200 shadow-sm">
              <CardContent className="flex items-center gap-4 p-5">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${s.tone}`}>
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold">{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {tab === "materi" && (
          <Card className="rounded-2xl border-slate-200 shadow-sm">
            <CardHeader className="border-b border-slate-100">
              <CardTitle className="font-serif text-xl">Upload Materi Pembelajaran</CardTitle>
              <CardDescription>Tambahkan materi baru ke katalog program kursus.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-5 p-6 lg:grid-cols-2">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Judul Materi</Label>
                  <Input value={judul} onChange={(e) => setJudul(e.target.value)} placeholder="Contoh: Dasar Pemrograman Web" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Program Kursus</Label>
                    <Select value={program} onValueChange={setProgram}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {PROGRAMS.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Tipe Akses</Label>
                    <Select value={tipe} onValueChange={(v) => setTipe(v as "GRATIS" | "PREMIUM")}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="GRATIS">GRATIS</SelectItem>
                        <SelectItem value="PREMIUM">PREMIUM</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Link Materi</Label>
                  <Input value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://..." />
                </div>
                <div className="space-y-2">
                  <Label>Deskripsi Singkat</Label>
                  <Textarea value={deskripsi} onChange={(e) => setDeskripsi(e.target.value)} rows={3} placeholder="Ringkasan materi..." />
                </div>
                <Button className="w-full bg-[#0A4A7E] hover:bg-[#083a63]" onClick={simpanMateri}>
                  <Upload className="mr-2 h-4 w-4" /> Unggah Materi
                </Button>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
                <p className="mb-3 text-sm font-semibold text-slate-700">Materi pada {program}</p>
                <div className="max-h-80 space-y-2 overflow-y-auto pr-1">
                  {myMateri.length === 0 && (
                    <p className="rounded-xl bg-white p-4 text-sm text-muted-foreground">Belum ada materi untuk program ini.</p>
                  )}
                  {myMateri.map((m) => (
                    <div key={m.id} className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{m.judul}</p>
                        <p className="truncate text-xs text-muted-foreground">{m.deskripsi}</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <Badge className={m.tipe_akses === "PREMIUM" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"}>
                          {m.tipe_akses}
                        </Badge>
                        <Button size="icon" variant="ghost" className="h-7 w-7 text-rose-600" onClick={() => hapus(m.id)}>
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {tab === "modul" && (
          <Card className="rounded-2xl border-slate-200 shadow-sm">
            <CardHeader className="border-b border-slate-100">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <CardTitle className="font-serif text-xl">Editor Modul Ajar</CardTitle>
                  <CardDescription>Tulis modul ajar lengkap dengan format teks, tautan, dan pratinjau.</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setPreview((p) => !p)}>
                    <Eye className="mr-1 h-4 w-4" /> {preview ? "Sunting" : "Pratinjau"}
                  </Button>
                  <Button className="bg-[#0A4A7E] hover:bg-[#083a63]" onClick={simpanMateri}>
                    <Save className="mr-1 h-4 w-4" /> Simpan Modul
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="mb-4 flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-2">
                {TOOLS.map((t) => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.label}
                      title={t.label}
                      onClick={() => exec(t.cmd, t.val)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition hover:bg-white hover:text-[#0A4A7E] hover:shadow-sm"
                    >
                      <Icon className="h-4 w-4" />
                    </button>
                  );
                })}
                <span className="mx-1 h-5 w-px bg-slate-300" />
                <button
                  title="Tautan"
                  onClick={insertLink}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition hover:bg-white hover:text-[#0A4A7E] hover:shadow-sm"
                >
                  <Link2 className="h-4 w-4" />
                </button>
                <button
                  title="Lampiran"
                  onClick={() => fileRef.current?.click()}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-600 transition hover:bg-white hover:text-[#0A4A7E] hover:shadow-sm"
                >
                  <Paperclip className="h-4 w-4" />
                </button>
              </div>

              {preview ? (
                <div
                  className="prose prose-slate min-h-64 max-w-none rounded-xl border border-slate-200 bg-white p-5 text-sm leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: editorRef.current?.innerHTML || "<p class='text-muted-foreground'>Belum ada isi modul.</p>" }}
                />
              ) : (
                <div
                  ref={editorRef}
                  contentEditable
                  suppressContentEditableWarning
                  className="min-h-64 rounded-xl border border-slate-200 bg-white p-5 text-sm leading-relaxed outline-none focus:border-[#0A4A7E] focus:ring-2 focus:ring-[#0A4A7E]/20"
                >
                  <h2 className="font-serif text-lg font-bold text-[#0A4A7E]">Judul Modul Ajar</h2>
                  <p className="mt-2 text-slate-600">Mulai menulis modul di sini. Gunakan toolbar di atas untuk menebalkan teks, membuat daftar, menambah tautan, atau menyisipkan kutipan.</p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {tab === "media" && (
          <Card className="rounded-2xl border-slate-200 shadow-sm">
            <CardHeader className="border-b border-slate-100">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <CardTitle className="font-serif text-xl">Media Ajar</CardTitle>
                  <CardDescription>Unggah gambar, video, audio, dan dokumen pendukung.</CardDescription>
                </div>
                <Button className="bg-[#0A4A7E] hover:bg-[#083a63]" onClick={() => fileRef.current?.click()}>
                  <Plus className="mr-1 h-4 w-4" /> Unggah Media
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div
                onClick={() => fileRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => { e.preventDefault(); onUpload(e.dataTransfer.files); }}
                className="mb-6 cursor-pointer rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/60 p-8 text-center transition hover:border-[#0A4A7E] hover:bg-[#0A4A7E]/5"
              >
                <Upload className="mx-auto h-8 w-8 text-[#0A4A7E]" />
                <p className="mt-3 text-sm font-medium">Tarik & lepas berkas di sini</p>
                <p className="text-xs text-muted-foreground">atau klik untuk memilih gambar, video, audio, dan dokumen</p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {media.map((m) => {
                  const Icon = mediaIcon(m.tipe);
                  return (
                    <div key={m.id} className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition hover:shadow-md">
                      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${mediaTone(m.tipe)}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{m.nama}</p>
                        <p className="text-xs text-muted-foreground">{m.size}</p>
                      </div>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-7 w-7 text-slate-400 opacity-0 transition group-hover:opacity-100 hover:text-rose-600"
                        onClick={() => { setMedia((x) => x.filter((i) => i.id !== m.id)); toast.success("Media dihapus."); }}
                      >
                        <X className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}
      </main>

      <input ref={fileRef} type="file" multiple hidden onChange={(e) => onUpload(e.target.files)} />
    </div>
  );
}