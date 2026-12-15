import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { api, PROGRAMS, type MateriRow } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import type { Route } from "@/App";
import { toast } from "sonner";
import {
  GraduationCap, ArrowLeft, Clock, Users, Star, BookOpen, Lock, PlayCircle,
  CheckCircle2, Calendar, Award, Layers, ChevronRight, FileText, Video,
} from "lucide-react";

interface CourseMeta {
  slug: string;
  title: string;
  tagline: string;
  level: string;
  duration: string;
  lessons: number;
  students: number;
  rating: number;
  price: string;
  accent: string;
  highlights: string[];
  syllabus: { title: string; items: string[] }[];
}

const COURSES: CourseMeta[] = [
  {
    slug: "web-development",
    title: "Web Development Full-Stack",
    tagline: "Bangun aplikasi web modern dari nol hingga deploy ke Cloudflare.",
    level: "Pemula – Menengah",
    duration: "12 minggu",
    lessons: 48,
    students: 1240,
    rating: 4.9,
    price: "Rp 1.250.000",
    accent: "from-[#0A4A7E] to-[#0d5c9c]",
    highlights: ["HTML, CSS & JavaScript modern", "React + TypeScript", "Cloudflare Pages & D1", "Proyek portofolio nyata"],
    syllabus: [
      { title: "Fondasi Web", items: ["Struktur HTML5 semantik", "CSS modern & Flexbox/Grid", "Responsive design"] },
      { title: "JavaScript & Framework", items: ["Dasar JavaScript ES2024", "React & TypeScript", "State management"] },
      { title: "Backend & Deploy", items: ["Cloudflare Pages Functions", "Database D1 (SQLite)", "CI/CD & rilis produksi"] },
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design Profesional",
    tagline: "Rancang antarmuka yang indah, aksesibel, dan berorientasi pengguna.",
    level: "Pemula",
    duration: "8 minggu",
    lessons: 32,
    students: 860,
    rating: 4.8,
    price: "Rp 950.000",
    accent: "from-[#0d5c9c] to-[#0A4A7E]",
    highlights: ["Design thinking & riset", "Wireframe ke hi-fi", "Design system", "Studi kasus nyata"],
    syllabus: [
      { title: "Dasar Desain", items: ["Prinsip visual & tipografi", "Teori warna", "Layout & grid"] },
      { title: "Proses UX", items: ["User research", "Persona & user flow", "Usability testing"] },
      { title: "Portofolio", items: ["Membangun design system", "Prototyping interaktif", "Presentasi portofolio"] },
    ],
  },
  {
    slug: "data-science",
    title: "Data Science & Analitik",
    tagline: "Ubah data mentah menjadi wawasan yang menggerakkan keputusan.",
    level: "Menengah",
    duration: "10 minggu",
    lessons: 40,
    students: 640,
    rating: 4.7,
    price: "Rp 1.100.000",
    accent: "from-[#083a63] to-[#0d5c9c]",
    highlights: ["Python untuk data", "Visualisasi & dashboard", "Statistik terapan", "Studi kasus bisnis"],
    syllabus: [
      { title: "Fondasi Data", items: ["Python & pandas", "Pembersihan data", "Statistik dasar"] },
      { title: "Analisis", items: ["Eksplorasi data", "Visualisasi dengan chart", "A/B testing"] },
      { title: "Produksi", items: ["Dashboard interaktif", "Pelaporan wawasan", "Proyek akhir"] },
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing Terpadu",
    tagline: "Kuasai funnel, konten, dan iklan untuk pertumbuhan berkelanjutan.",
    level: "Pemula",
    duration: "6 minggu",
    lessons: 24,
    students: 1520,
    rating: 4.8,
    price: "Rp 750.000",
    accent: "from-[#0A4A7E] to-[#083a63]",
    highlights: ["Strategi konten", "Iklan berbayar", "SEO & analitik", "Email marketing"],
    syllabus: [
      { title: "Strategi", items: ["Riset audiens", "Positioning brand", "Funnel marketing"] },
      { title: "Eksekusi", items: ["Konten & copywriting", "Iklan Meta & Google", "SEO on-page"] },
      { title: "Optimasi", items: ["Analitik & metrik", "A/B testing kampanye", "Retargeting"] },
    ],
  },
  {
    slug: "mobile-apps",
    title: "Mobile Apps Development",
    tagline: "Ciptakan aplikasi mobile lintas platform yang cepat dan rapi.",
    level: "Menengah",
    duration: "9 minggu",
    lessons: 36,
    students: 520,
    rating: 4.6,
    price: "Rp 1.050.000",
    accent: "from-[#0d5c9c] to-[#083a63]",
    highlights: ["React Native", "Navigasi & state", "Integrasi API", "Publikasi store"],
    syllabus: [
      { title: "Dasar Mobile", items: ["Setup React Native", "Komponen & styling", "Navigasi antar layar"] },
      { title: "Fitur Lanjutan", items: ["State & storage", "Integrasi REST API", "Notifikasi push"] },
      { title: "Rilis", items: ["Optimasi performa", "Build & signing", "Publikasi ke store"] },
    ],
  },
  {
    slug: "cyber-security",
    title: "Cyber Security Dasar",
    tagline: "Pahami ancaman, amankan sistem, dan bangun kebiasaan aman.",
    level: "Pemula – Menengah",
    duration: "8 minggu",
    lessons: 30,
    students: 410,
    rating: 4.7,
    price: "Rp 980.000",
    accent: "from-[#083a63] to-[#0A4A7E]",
    highlights: ["Dasar keamanan", "Kriptografi terapan", "Keamanan web", "Respons insiden"],
    syllabus: [
      { title: "Fondasi", items: ["Konsep CIA triad", "Jenis ancaman", "Keamanan jaringan dasar"] },
      { title: "Praktik", items: ["Kriptografi & hashing", "OWASP Top 10", "Pengujian penetrasi dasar"] },
      { title: "Operasi", items: ["Monitoring & log", "Respons insiden", "Kebijakan keamanan"] },
    ],
  },
];

export function courseBySlug(slug: string) {
  return COURSES.find((c) => c.slug === slug);
}

export default function CourseDetail({ slug, go }: { slug: string; go: (r: Route) => void }) {
  const { user } = useAuth();
  const course = courseBySlug(slug);
  const [materi, setMateri] = useState<MateriRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    api.listMateri().then((all) => {
      if (!active) return;
      setMateri(all.filter((m) => m.program_kursus === course?.title));
      setLoading(false);
    });
    return () => { active = false; };
  }, [course?.title]);

  const verified = user?.status_verifikasi === "TERVERIFIKASI";
  const gratis = useMemo(() => materi.filter((m) => m.tipe_akses === "GRATIS"), [materi]);
  const premium = useMemo(() => materi.filter((m) => m.tipe_akses === "PREMIUM"), [materi]);

  if (!course) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <Card className="max-w-sm rounded-2xl border-slate-200 p-8 text-center shadow-md">
          <p className="font-serif text-lg font-bold">Kursus tidak ditemukan</p>
          <Button className="mt-5 w-full bg-[#0A4A7E] hover:bg-[#083a63]" onClick={() => go({ name: "catalog" })}>
            Kembali ke Katalog
          </Button>
        </Card>
      </div>
    );
  }

  const daftar = () => {
    if (!user) {
      toast.info("Silakan daftar atau masuk terlebih dahulu.");
      go({ name: "register" });
      return;
    }
    go({ name: "member" });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="relative overflow-hidden bg-[#0A4A7E] text-white">
        <div className="absolute -top-24 right-0 h-64 w-64 rotate-12 bg-[#0d5c9c]" />
        <div className="absolute bottom-0 right-48 h-40 w-40 -rotate-12 bg-[#083a63]" />
        <div
          className="absolute top-4 right-16 h-32 w-52 opacity-40"
          style={{ backgroundImage: "radial-gradient(#ffffff 1.5px, transparent 1.5px)", backgroundSize: "12px 12px" }}
        />
        <div className="relative mx-auto max-w-7xl px-6 py-5">
          <div className="flex items-center justify-between">
            <button onClick={() => go({ name: "catalog" })} className="flex items-center gap-2 text-sm text-blue-100 transition hover:text-white">
              <ArrowLeft className="h-4 w-4" /> Katalog Kursus
            </button>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="font-serif text-sm font-bold">Enjhine</span>
            </div>
          </div>

          <div className="mt-8 grid gap-8 pb-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium ring-1 ring-white/25">{course.level}</span>
                <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-medium text-emerald-100 ring-1 ring-emerald-300/30">
                  {course.lessons} Pelajaran
                </span>
              </div>
              <h1 className="mt-4 font-serif text-3xl font-bold leading-tight sm:text-4xl">{course.title}</h1>
              <p className="mt-3 max-w-2xl text-blue-100">{course.tagline}</p>
              <div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-blue-100">
                <span className="flex items-center gap-2"><Clock className="h-4 w-4" /> {course.duration}</span>
                <span className="flex items-center gap-2"><Users className="h-4 w-4" /> {course.students.toLocaleString("id-ID")} peserta</span>
                <span className="flex items-center gap-2"><Star className="h-4 w-4 text-amber-300" /> {course.rating} rating</span>
              </div>
            </div>

            <Card className="rounded-2xl border-white/20 bg-white/10 shadow-lg backdrop-blur">
              <CardContent className="p-6 text-white">
                <p className="text-xs uppercase tracking-wide text-blue-100">Investasi Kursus</p>
                <p className="mt-1 font-serif text-3xl font-bold">{course.price}</p>
                <p className="mt-1 text-xs text-blue-100">Akses seumur hidup + sertifikat</p>
                <Button className="mt-5 w-full bg-[#F97316] text-white hover:bg-[#ea6a0c]" onClick={daftar}>
                  {user ? "Buka Dasbor Kelas" : "Daftar Kursus Ini"}
                </Button>
                <ul className="mt-5 space-y-2 text-sm text-blue-50">
                  {course.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" /> {h}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-6 py-10">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <Card className="rounded-2xl border-slate-200 shadow-sm">
              <CardHeader className="border-b border-slate-100">
                <CardTitle className="font-serif text-xl">Silabus Pembelajaran</CardTitle>
                <CardDescription>Kurikulum bertahap dari dasar hingga mahir.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5 p-6">
                {course.syllabus.map((mod, i) => (
                  <div key={mod.title} className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A4A7E] text-sm font-bold text-white">
                        {i + 1}
                      </div>
                      <p className="font-medium">{mod.title}</p>
                    </div>
                    <ul className="mt-3 space-y-2 pl-11">
                      {mod.items.map((it) => (
                        <li key={it} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <ChevronRight className="h-3.5 w-3.5 text-[#0A4A7E]" /> {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="rounded-2xl border-slate-200 shadow-sm">
              <CardHeader className="border-b border-slate-100">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="font-serif text-xl">Materi Gratis</CardTitle>
                    <CardDescription>Terbuka untuk semua peserta terdaftar.</CardDescription>
                  </div>
                  <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100">GRATIS</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 p-6">
                {loading && <p className="text-sm text-muted-foreground">Memuat materi...</p>}
                {!loading && gratis.length === 0 && (
                  <p className="rounded-xl border border-dashed border-slate-300 p-5 text-center text-sm text-muted-foreground">
                    Belum ada materi gratis untuk kursus ini.
                  </p>
                )}
                {gratis.map((m) => (
                  <div key={m.id} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 transition hover:shadow-md">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{m.judul}</p>
                      <p className="truncate text-xs text-muted-foreground">{m.deskripsi || "Materi pembelajaran"}</p>
                    </div>
                    <Button size="sm" variant="outline" onClick={() => toast.info("Materi gratis dapat diakses di dasbor member.")}>
                      Buka
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="rounded-2xl border-slate-200 shadow-sm">
              <CardHeader className="border-b border-slate-100">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="font-serif text-xl">Kelas Premium</CardTitle>
                    <CardDescription>Terbuka setelah pembayaran diverifikasi admin.</CardDescription>
                  </div>
                  <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">PREMIUM</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 p-6">
                {!loading && premium.length === 0 && (
                  <p className="rounded-xl border border-dashed border-slate-300 p-5 text-center text-sm text-muted-foreground">
                    Belum ada materi premium untuk kursus ini.
                  </p>
                )}
                {premium.map((m) => {
                  const locked = !verified;
                  return (
                    <div key={m.id} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 transition hover:shadow-md">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${locked ? "bg-slate-100 text-slate-400" : "bg-amber-50 text-amber-700"}`}>
                        {locked ? <Lock className="h-5 w-5" /> : <Video className="h-5 w-5" />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className={`truncate text-sm font-medium ${locked ? "text-slate-400" : ""}`}>{m.judul}</p>
                        <p className="truncate text-xs text-muted-foreground">
                          {locked ? "Terkunci — selesaikan pembayaran untuk membuka." : m.deskripsi || "Materi premium"}
                        </p>
                      </div>
                      {locked ? (
                        <Button size="sm" className="bg-[#0A4A7E] hover:bg-[#083a63]" onClick={daftar}>
                          <Lock className="mr-1 h-3.5 w-3.5" /> Buka
                        </Button>
                      ) : (
                        <Button size="sm" variant="outline" onClick={() => toast.success("Membuka materi premium...")}>
                          <PlayCircle className="mr-1 h-3.5 w-3.5" /> Putar
                        </Button>
                      )}
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>

          <aside className="space-y-6">
            <Card className="rounded-2xl border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle className="font-serif text-lg">Ringkasan Kursus</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { icon: Layers, label: "Modul", value: `${course.syllabus.length} modul` },
                  { icon: BookOpen, label: "Pelajaran", value: `${course.lessons} pelajaran` },
                  { icon: Clock, label: "Durasi", value: course.duration },
                  { icon: Award, label: "Sertifikat", value: "Tersedia" },
                  { icon: Calendar, label: "Jadwal", value: "Fleksibel / mandiri" },
                ].map((r) => {
                  const Icon = r.icon;
                  return (
                    <div key={r.label} className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0A4A7E]/10 text-[#0A4A7E]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-muted-foreground">{r.label}</p>
                        <p className="text-sm font-medium">{r.value}</p>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            <Card className="rounded-2xl border-[#0A4A7E]/20 bg-[#0A4A7E]/5 shadow-sm">
              <CardContent className="p-6">
                <p className="font-serif text-lg font-bold text-[#0A4A7E]">Siap memulai?</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Daftar sekarang dan dapatkan akses materi gratis seketika.
                </p>
                <Button className="mt-4 w-full bg-[#0A4A7E] hover:bg-[#083a63]" onClick={daftar}>
                  {user ? "Ke Dasbor Saya" : "Daftar Sekarang"}
                </Button>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle className="font-serif text-lg">Kursus Lainnya</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {COURSES.filter((c) => c.slug !== course.slug).slice(0, 4).map((c) => (
                  <button
                    key={c.slug}
                    onClick={() => go({ name: "course", slug: c.slug })}
                    className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 text-left transition hover:border-[#0A4A7E]/40 hover:shadow-md"
                  >
                    <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${c.accent} text-white`}>
                      <GraduationCap className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{c.title}</p>
                      <p className="text-xs text-muted-foreground">{c.price}</p>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                  </button>
                ))}
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
    </div>
  );
}

export { COURSES };
export type { CourseMeta };