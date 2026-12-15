import type { Route } from "@/App";
import {
  GraduationCap, Mail, Phone, MapPin, Share2, Camera, Play, AtSign,
  Briefcase, ShieldCheck,
} from "lucide-react";

interface Props {
  go: (r: Route) => void;
}

const WAJIB = [
  { label: "About", route: { name: "about" } as Route },
  { label: "Contact", route: { name: "contact" } as Route },
  { label: "Privacy", route: { name: "privacy" } as Route },
  { label: "Terms", route: { name: "terms" } as Route },
  { label: "Disclaimer", route: { name: "disclaimer" } as Route },
  { label: "License", route: { name: "license" } as Route },
  { label: "Cookies", route: { name: "cookies" } as Route },
  { label: "Partner", route: { name: "partner" } as Route },
  { label: "Forum", route: { name: "forum" } as Route },
];

const KURSUS = [
  { label: "Katalog Kursus", route: { name: "catalog" } as Route },
  { label: "Modul Ajar", route: { name: "modules" } as Route },
  { label: "Bahan Ajar", route: { name: "materials" } as Route },
  { label: "Registrasi", route: { name: "register" } as Route },
  { label: "Masuk", route: { name: "login" } as Route },
];

const AKUN = [
  { label: "Dasbor Member", route: { name: "member" } as Route },
  { label: "Dasbor Admin", route: { name: "admin" } as Route },
  { label: "Pembayaran", route: { name: "member" } as Route },
  { label: "Profil Saya", route: { name: "member" } as Route },
];

const SOCIALS = [
  { icon: Share2, label: "Facebook" },
  { icon: Camera, label: "Instagram" },
  { icon: Play, label: "YouTube" },
  { icon: AtSign, label: "Twitter" },
  { icon: Briefcase, label: "LinkedIn" },
];

export default function SiteFooter({ go }: Props) {
  return (
    <footer className="relative overflow-hidden bg-[#083a63] text-blue-100">
      <div className="absolute -top-20 right-0 h-56 w-56 rotate-12 bg-[#0A4A7E]" />
      <div
        className="absolute bottom-6 right-24 h-24 w-40 opacity-30"
        style={{ backgroundImage: "radial-gradient(#ffffff 1.5px, transparent 1.5px)", backgroundSize: "12px 12px" }}
      />

      <div className="relative mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div className="leading-tight">
                <p className="font-serif text-lg font-bold text-white">Enjhine Online Courses</p>
                <p className="text-xs text-blue-200">Courses and Events</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              Platform e-course & membership dengan katalog kursus paling diminati di Indonesia. Belajar materi
              gratis, buka kelas premium setelah verifikasi pembayaran, dan raih sertifikat kompetensi.
            </p>
            <div className="mt-5 space-y-2 text-sm">
              <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-[#F97316]" /> cs@enjhine.xyz</p>
              <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-[#F97316]" /> +62 812-3456-7890</p>
              <p className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" /> Jl. Pendidikan Digital No. 27, Jakarta Selatan, Indonesia</p>
            </div>
            <div className="mt-5 flex gap-2">
              {SOCIALS.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href="#"
                    aria-label={s.label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-[#F97316]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <p className="font-serif text-sm font-bold uppercase tracking-wide text-white">Halaman</p>
            <ul className="mt-4 space-y-2 text-sm">
              {WAJIB.map((l) => (
                <li key={l.label}>
                  <button onClick={() => go(l.route)} className="transition hover:text-white hover:underline">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-serif text-sm font-bold uppercase tracking-wide text-white">Kursus</p>
            <ul className="mt-4 space-y-2 text-sm">
              {KURSUS.map((l) => (
                <li key={l.label}>
                  <button onClick={() => go(l.route)} className="transition hover:text-white hover:underline">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-serif text-sm font-bold uppercase tracking-wide text-white">Akun</p>
            <ul className="mt-4 space-y-2 text-sm">
              {AKUN.map((l, i) => (
                <li key={i}>
                  <button onClick={() => go(l.route)} className="transition hover:text-white hover:underline">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-xl bg-white/10 p-3">
              <p className="flex items-center gap-2 text-xs font-medium text-white">
                <ShieldCheck className="h-4 w-4 text-emerald-400" /> Pembayaran Terverifikasi
              </p>
              <p className="mt-1 text-xs text-blue-200">PayPal, SociaBuzz, Saweria, Trakteer, Patreon, GitHub Sponsors.</p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs">
          <p>© 2027 Enjhine Online Courses. Seluruh hak cipta dilindungi.</p>
          <div className="flex flex-wrap gap-4">
            {WAJIB.slice(0, 6).map((l) => (
              <button key={l.label} onClick={() => go(l.route)} className="transition hover:text-white hover:underline">
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}