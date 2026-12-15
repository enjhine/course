import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, LogIn, UserPlus, CreditCard, ShieldCheck } from "lucide-react";
import type { Course } from "@/components/CourseCard";
import type { Route } from "@/App";

interface Props {
  course: Course | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
  isLoggedIn: boolean;
  go: (r: Route) => void;
}

export default function CourseSelectDialog({ course, open, onOpenChange, isLoggedIn, go }: Props) {
  if (!course) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg rounded-2xl border-slate-200 p-0">
        <div className="relative overflow-hidden rounded-t-2xl bg-[#0A4A7E] px-6 py-6 text-white">
          <div className="absolute -top-10 right-0 h-32 w-32 rotate-12 bg-[#0d5c9c]" />
          <div
            className="absolute bottom-0 right-16 h-16 w-28 opacity-40"
            style={{ backgroundImage: "radial-gradient(#ffffff 1.5px, transparent 1.5px)", backgroundSize: "10px 10px" }}
          />
          <DialogHeader className="relative">
            <Badge className="mb-2 w-fit rounded-full bg-white/15 text-white ring-1 ring-white/25">
              {course.status}
            </Badge>
            <DialogTitle className="font-serif text-xl font-bold leading-snug">
              {course.title}
            </DialogTitle>
            <DialogDescription className="text-blue-100">
              {course.duration} · {course.audience}
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="space-y-5 p-6">
          <p className="text-sm leading-relaxed text-slate-600">{course.description}</p>

          <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Yang Anda dapatkan</p>
            <ul className="mt-2 space-y-1.5">
              {course.benefits.map((b) => (
                <li key={b} className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" /> {b}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-[#0A4A7E]/5 p-4 ring-1 ring-[#0A4A7E]/15">
            <div>
              <p className="text-xs text-slate-500">Investasi kursus</p>
              <p className="font-serif text-lg font-bold text-[#0A4A7E]">
                {course.priceMin} <span className="text-sm font-normal text-slate-500">– {course.priceMax}</span>
              </p>
            </div>
            <ShieldCheck className="h-8 w-8 text-[#0A4A7E]/60" />
          </div>

          <div className="space-y-2">
            {isLoggedIn ? (
              <Button
                className="w-full bg-[#0A4A7E] hover:bg-[#083a63]"
                onClick={() => {
                  onOpenChange(false);
                  go({ name: "member", tab: "pembayaran" });
                }}
              >
                <CreditCard className="mr-2 h-4 w-4" /> Lanjut ke Pembayaran
              </Button>
            ) : (
              <>
                <Button
                  className="w-full bg-[#0A4A7E] hover:bg-[#083a63]"
                  onClick={() => {
                    onOpenChange(false);
                    go({ name: "register", program: course.title });
                  }}
                >
                  <UserPlus className="mr-2 h-4 w-4" /> Registrasi &amp; Ambil Kursus
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    onOpenChange(false);
                    go({ name: "login" });
                  }}
                >
                  <LogIn className="mr-2 h-4 w-4" /> Sudah punya akun? Masuk
                </Button>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}