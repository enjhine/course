import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Route } from "@/App";
import {
  GraduationCap, ChevronDown, BookOpen, FileText, Users, CreditCard,
  LayoutDashboard, LogIn, UserPlus, Menu, X, Sparkles,
} from "lucide-react";

interface Props {
  go: (r: Route) => void;
  active?: string;
}

const KURSUS_LINKS = [
  { label: "Katalog Kursus", route: { name: "catalog" } as Route, icon: Sparkles },
  { label: "Modul Ajar", route: { name: "modules" } as Route, icon: BookOpen },
  { label: "Bahan Ajar", route: { name: "materials" } as Route, icon: FileText },
];

const AKUN_LINKS = [
  { label: "Masuk", route: { name: "login" } as Route, icon: LogIn },
  { label: "Daftar Sekarang", route: { name: "register" } as Route, icon: UserPlus },
  { label: "Dasbor Member", route: { name: "member" } as Route, icon: LayoutDashboard },
  { label: "Dasbor Admin", route: { name: "admin" } as Route, icon: Users },
];

export default function SiteHeader({ go, active }: Props) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);

  const toggle = (k: string) => setOpenMenu(openMenu === k ? null : k);

  return (
    <header className="relative z-40 overflow-visible bg-[#0A4A7E] text-white">
      <div className="absolute -top-24 -right-10 h-72 w-72 rotate-12 bg-[#0d5c9c]" />
      <div className="absolute -bottom-16 right-48 h-40 w-40 -rotate-12 bg-[#083a63]" />
      <div
        className="absolute top-6 right-16 h-32 w-52 opacity-40"
        style={{ backgroundImage: "radial-gradient(#ffffff 1.5px, transparent 1.5px)", backgroundSize: "12px 12px" }}
      />

      <div className="relative mx-auto max-w-7xl px-6 py-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button className="flex items-center gap-3" onClick={() => go({ name: "catalog" })}>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div className="text-left leading-tight">
              <p className="font-serif text-lg font-bold">Enjhine Online Courses</p>
              <p className="text-xs text-blue-100">Courses and Events</p>
            </div>
          </button>

          <nav className="hidden items-center gap-1 lg:flex">
            <button
              onClick={() => go({ name: "catalog" })}
              className={`rounded-xl px-3 py-2 text-sm font-medium transition hover:bg-white/10 ${
                active === "catalog" ? "bg-white/15" : ""
              }`}
            >
              Beranda
            </button>

            <div className="relative">
              <button
                onClick={() => toggle("kursus")}
                className={`flex items-center gap-1 rounded-xl px-3 py-2 text-sm font-medium transition hover:bg-white/10 ${
                  openMenu === "kursus" ? "bg-white/15" : ""
                }`}
              >
                Kursus <ChevronDown className={`h-4 w-4 transition ${openMenu === "kursus" ? "rotate-180" : ""}`} />
              </button>
              {openMenu === "kursus" && (
                <div className="absolute left-0 top-full mt-2 w-56 overflow-hidden rounded-xl bg-white p-2 text-slate-700 shadow-lg ring-1 ring-slate-200">
                  {KURSUS_LINKS.map((l) => {
                    const Icon = l.icon;
                    return (
                      <button
                        key={l.label}
                        onClick={() => { go(l.route); setOpenMenu(null); }}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition hover:bg-[#0A4A7E]/5 hover:text-[#0A4A7E]"
                      >
                        <Icon className="h-4 w-4 text-[#0A4A7E]" /> {l.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => toggle("akun")}
                className={`flex items-center gap-1 rounded-xl px-3 py-2 text-sm font-medium transition hover:bg-white/10 ${
                  openMenu === "akun" ? "bg-white/15" : ""
                }`}
              >
                Akun <ChevronDown className={`h-4 w-4 transition ${openMenu === "akun" ? "rotate-180" : ""}`} />
              </button>
              {openMenu === "akun" && (
                <div className="absolute left-0 top-full mt-2 w-56 overflow-hidden rounded-xl bg-white p-2 text-slate-700 shadow-lg ring-1 ring-slate-200">
                  {AKUN_LINKS.map((l) => {
                    const Icon = l.icon;
                    return (
                      <button
                        key={l.label}
                        onClick={() => { go(l.route); setOpenMenu(null); }}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition hover:bg-[#0A4A7E]/5 hover:text-[#0A4A7E]"
                      >
                        <Icon className="h-4 w-4 text-[#0A4A7E]" /> {l.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <Button className="ml-2 bg-[#F97316] hover:bg-[#ea6a0c]" onClick={() => go({ name: "register" })}>
              Daftar Sekarang
            </Button>
          </nav>

          <button
            className="rounded-xl bg-white/10 p-2 lg:hidden"
            onClick={() => setMobile(!mobile)}
            aria-label="Menu"
          >
            {mobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobile && (
          <div className="mt-4 space-y-2 rounded-xl bg-white/10 p-3 lg:hidden">
            <button onClick={() => { go({ name: "catalog" }); setMobile(false); }} className="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-white/10">
              Beranda
            </button>
            {KURSUS_LINKS.map((l) => (
              <button key={l.label} onClick={() => { go(l.route); setMobile(false); }} className="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-white/10">
                {l.label}
              </button>
            ))}
            {AKUN_LINKS.map((l) => (
              <button key={l.label} onClick={() => { go(l.route); setMobile(false); }} className="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-white/10">
                {l.label}
              </button>
            ))}
            <Button className="w-full bg-[#F97316] hover:bg-[#ea6a0c]" onClick={() => { go({ name: "register" }); setMobile(false); }}>
              Daftar Sekarang
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}