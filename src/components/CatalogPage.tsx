import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import AdSlot from "@/components/AdSlot";
import { PROGRAMS } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import type { Route } from "@/App";
import {
  GraduationCap, Sparkles, Clock, Users, ArrowRight, CheckCircle2, Star, PlayCircle, BookOpen,
} from "lucide-react";

const META = [
  { level: "Pemula", durasi: "8 minggu", peserta: "1.240", rating: "4.9" },
  { level: "Menengah", durasi: "10 minggu", peserta: "980", rating: "4.8" },
  { level: "Pemula", durasi: "12 minggu", peserta: "1.560", rating: "4.9" },
  { level: "Menengah", durasi: "9 minggu", peserta: "720", rating: "4.7" },
  { level: "Lanjutan", durasi: "14 minggu", peserta: "640", rating: "4.8" },
  { level: "Pemula", durasi: "8 minggu", peserta: "1.120", rating: "4.9" },
];
const NEW_PROGRAM_META = { level: "Pemula", durasi: "10 minggu", rating: "Baru" };

export default function CatalogPage({ go }: { go: (r: Route) => void }) {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="relative overflow-hidden bg-[#0A4A7E] text-white">
        <div className="absolute -top-24 right-0 h-72 w-72 rotate-12 bg-[#0d5c9c]" />
        <div className="absolute top-24 right-40 h-40 w-40 -rotate-12 bg-[#083a63]" />
        <div className="absolute -bottom-16 right-10 h-48 w-48 rotate-6 bg-[#0d5c9c]/60" />
        <div
          className="absolute top-6 right-16 h-40 w-72 opacity-40"
          style={{ backgroundImage: "radial-gradient(#ffffff 1.6px, transparent 1.6px)", backgroundSize: "13px 13px" }}
        />
        <div
          className="absolute bottom-8 right-72 h-28 w-40 opacity-25"
          style={{ backgroundImage: "radial-gradient(#ffffff 1.6px, transparent 1.6px)", backgroundSize: "11px 11px" }}
        />

        <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div className="leading-tight">
              <p className="font-serif text-lg font-bold">Enjhine Online Courses</p>
              <p className="text-xs text-blue-100">Courses and Events &middot; enjhine.xyz</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {user ? (
              <Button
                className="bg-white text-[#0A4A7E] hover:bg-blue-50"
                onClick={() => go({ name: user.role === "admin" ? "admin" : "member" })}
              >
                Dasbor Saya <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <>
                <Button variant="ghost" className="text-white hover:bg-white/10" onClick={() => go({ name: "login" })}>
                  Masuk
                </Button>
                <Button className="bg-white text-[#0A4A7E] hover:bg-blue-50" onClick={() => go({ name: "register" })}>
                  Daftar Sekarang
                </Button>
              </>
            )}
          </div>
        </nav>

        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 pb-20 pt-10 lg:grid-cols-2 lg:items-center">
          <div>
            <Badge className="mb-5 bg-amber-400/20 text-amber-200 ring-1 ring-amber-300/40">
              <Sparkles className="mr-1.5 h-3.5 w-3.5" /> Batch Baru Dibuka
            </Badge>
            <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl">
              Kuasai keterampilan digital yang benar-benar dibutuhkan industri
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-blue-100">
              Enjhine Online Courses menghadirkan kelas praktis dengan mentor berpengalaman,
              materi gratis untuk memulai, dan kelas premium dengan pendampingan penuh.
              Belajar dari mana saja, kapan saja.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" className="bg-white text-[#0A4A7E] hover:bg-blue-50" onClick={() => go({ name: "register" })}>
                Mulai Belajar Gratis <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-white/40 bg-transparent text-white hover:bg-white/10" onClick={() => go({ name: "login" })}>
                <PlayCircle className="mr-2 h-4 w-4" /> Masuk Member
              </Button>
            </div>
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-4">
              {[
                { v: "6.200+", l: "Peserta aktif" },
                { v: "48", l: "Kelas & event" },
                { v: "4.9/5", l: "Rating peserta" },
              ].map((s) => (
                <div key={s.l} className="rounded-xl bg-white/10 p-3 ring-1 ring-white/15">
                  <p className="font-serif text-xl font-bold">{s.v}</p>
                  <p className="text-xs text-blue-100">{s.l}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="rounded-2xl bg-white/10 p-6 ring-1 ring-white/20 backdrop-blur">
              <div className="rounded-xl bg-white p-5 text-slate-900 shadow-lg">
                <div className="flex items-center justify-between">
                  <p className="font-serif text-base font-bold">Kelas Populer</p>
                  <Badge className="bg-emerald-100 text-emerald-800 ring-1 ring-emerald-200">Gratis</Badge>
                </div>
                <div className="mt-4 space-y-3">
                  {PROGRAMS.slice(0, 3).map((p, i) => (
                    <div key={p} className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0A4A7E]/10 text-[#0A4A7E]">
                        <GraduationCap className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{p}</p>
                        <p className="text-xs text-muted-foreground">{META[i].durasi} &middot; {META[i].level}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-14">
        <AdSlot slot="1234567890" className="mb-10" />

        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0A4A7E]">Katalog Kursus</p>
            <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900">Pilih program yang sesuai tujuan Anda</h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
              Setiap program memiliki materi gratis sebagai pengantar dan kelas premium dengan proyek nyata.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => go({ name: "modules" })}>
              <BookOpen className="mr-2 h-4 w-4" /> Jelajahi Modul Kursus
            </Button>
            <Button variant="outline" onClick={() => go({ name: "register" })}>
              Daftar Program <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((p, i) => (
            <Card key={p} className="group flex flex-col rounded-2xl border-slate-200 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <CardContent className="flex flex-1 flex-col p-6">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0A4A7E]/10 text-[#0A4A7E]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <Badge className="bg-amber-100 text-amber-800 ring-1 ring-amber-200">
                    <Star className="mr-1 h-3 w-3" /> {META[i]?.rating ?? NEW_PROGRAM_META.rating}
                  </Badge>
                </div>
                <h3 className="font-serif text-lg font-bold leading-snug text-slate-900">{p}</h3>
                <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {META[i]?.durasi ?? NEW_PROGRAM_META.durasi}</span>
                  <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {META[i]?.peserta ? `${META[i].peserta} peserta` : "Program baru"}</span>
                  <span className="flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> {META[i]?.level ?? NEW_PROGRAM_META.level}</span>
                </div>
                <div className="mt-5 flex-1 space-y-2">
                  {["Materi gratis pengantar", "Kelas premium + proyek", "Sertifikat kelulusan"].map((f) => (
                    <div key={f} className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" /> {f}
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Mulai dari</p>
                    <p className="font-serif text-lg font-bold text-[#0A4A7E]">Rp750.000</p>
                  </div>
                  <Button className="bg-[#0A4A7E] hover:bg-[#083a63]" onClick={() => go({ name: "register", program: p })}>
                    Daftar <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <AdSlot slot="1234567890" className="mt-10" />

        <Card className="mt-14 overflow-hidden rounded-2xl border-slate-200 bg-[#0A4A7E] text-white shadow-md">
          <CardContent className="relative flex flex-wrap items-center justify-between gap-6 p-8">
            <div className="absolute -top-16 right-0 h-48 w-48 rotate-12 bg-white/5" />
            <div
              className="absolute top-2 right-24 h-24 w-40 opacity-30"
              style={{ backgroundImage: "radial-gradient(#ffffff 1.6px, transparent 1.6px)", backgroundSize: "12px 12px" }}
            />
            <div className="relative">
              <p className="font-serif text-2xl font-bold">Siap memulai perjalanan belajar Anda?</p>
              <p className="mt-2 max-w-xl text-sm text-blue-100">
                Daftar sekarang, dapatkan akses materi gratis langsung, dan buka kelas premium setelah pembayaran terverifikasi.
              </p>
            </div>
            <div className="relative flex gap-3">
              <Button className="bg-white text-[#0A4A7E] hover:bg-blue-50" onClick={() => go({ name: "register" })}>
                Daftar Sekarang
              </Button>
              <Button variant="outline" className="border-white/40 bg-transparent text-white hover:bg-white/10" onClick={() => go({ name: "login" })}>
                Masuk
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0A4A7E] text-white">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <p className="font-serif font-bold text-slate-800">Enjhine Online Courses</p>
              <p className="text-xs">enjhine.xyz &middot; Courses and Events</p>
            </div>
          </div>
          <p className="text-xs">&copy; {new Date().getFullYear()} Enjhine Online Courses. Seluruh hak cipta dilindungi.</p>
        </div>
      </footer>
    </div>
  );
}