import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, Users, Award, CheckCircle2, Lock, Sparkles } from "lucide-react";

export interface Course {
  id: string;
  title: string;
  status: "Tersedia" | "Segera Hadir" | "Populer";
  description: string;
  audience: string;
  duration: string;
  benefits: string[];
  priceMin: string;
  priceMax: string;
  accent: string;
}

interface Props {
  course: Course;
  onSelect: (course: Course) => void;
}

export default function CourseCard({ course, onSelect }: Props) {
  const statusTone =
    course.status === "Tersedia"
      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
      : course.status === "Populer"
      ? "bg-amber-50 text-amber-700 border-amber-200"
      : "bg-slate-100 text-slate-600 border-slate-200";

  return (
    <Card className="group flex flex-col overflow-hidden rounded-2xl border-slate-200 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className={`relative h-2 w-full ${course.accent}`} />
      <CardContent className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-3">
          <Badge variant="outline" className={`rounded-full border px-3 py-1 text-xs font-medium ${statusTone}`}>
            {course.status}
          </Badge>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0A4A7E]/10 text-[#0A4A7E]">
            <Sparkles className="h-4 w-4" />
          </div>
        </div>

        <div>
          <h3 className="font-serif text-lg font-bold leading-snug text-slate-900">{course.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{course.description}</p>
        </div>

        <div className="grid gap-2 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <Users className="h-3.5 w-3.5 text-[#0A4A7E]" />
            <span>{course.audience}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-[#0A4A7E]" />
            <span>{course.duration}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {course.benefits.map((b) => (
            <span
              key={b}
              className="inline-flex items-center gap-1 rounded-full bg-slate-50 px-2.5 py-1 text-xs text-slate-600 ring-1 ring-slate-200"
            >
              <CheckCircle2 className="h-3 w-3 text-emerald-600" />
              {b}
            </span>
          ))}
        </div>

        <div className="mt-auto space-y-3 border-t border-slate-100 pt-4">
          <div className="flex items-baseline gap-1">
            <span className="font-serif text-xl font-bold text-[#0A4A7E]">{course.priceMin}</span>
            <span className="text-sm text-muted-foreground">– {course.priceMax}</span>
          </div>
          <Button
            className="w-full bg-[#0A4A7E] hover:bg-[#083a63]"
            onClick={() => onSelect(course)}
          >
            <Lock className="mr-2 h-4 w-4" />
            Pilih Kursus Ini
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            Akses setelah login / registrasi &amp; pembayaran
          </p>
        </div>
      </CardContent>
    </Card>
  );
}