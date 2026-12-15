import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import AdSlot from "@/components/AdSlot";
import { api, PROGRAMS, PAY_CHANNELS, JADWAL } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import type { Route } from "@/App";
import { toast } from "sonner";
import { GraduationCap, ArrowLeft, UserPlus, CheckCircle2 } from "lucide-react";

export default function RegisterPage({ go, program }: { go: (r: Route) => void; program?: string }) {
  const { setUser } = useAuth();
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({
    nama_lengkap: "",
    email: "",
    no_hp: "",
    password: "",
    nik: "",
    tempat_tanggal_lahir: "",
    jenis_kelamin: "Laki-laki",
    pekerjaan: "",
    alamat_lengkap: "",
    instansi: "",
    program_kursus: program ?? PROGRAMS[0],
    jadwal_kelas: JADWAL[0],
    metode_bayar: PAY_CHANNELS[0].label,
    kode_promo: "",
  });

  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const required: (keyof typeof form)[] = [
      "nama_lengkap", "email", "no_hp", "password", "nik",
      "tempat_tanggal_lahir", "alamat_lengkap",
    ];
    for (const k of required) {
      if (!String(form[k]).trim()) {
        toast.error("Lengkapi semua kolom wajib.");
        return;
      }
    }
    if (form.password.length < 6) {
      toast.error("Password minimal 6 karakter.");
      return;
    }
    setBusy(true);
    try {
      const u = await api.register(form);
      setUser(u);
      toast.success("Registrasi berhasil! Invoice awal telah dibuat.");
      go({ name: "member", tab: "pembayaran" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Registrasi gagal.");
    } finally {
      setBusy(false);
    }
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
        <div className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <button className="flex items-center gap-3" onClick={() => go({ name: "catalog" })}>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div className="text-left leading-tight">
              <p className="font-serif text-lg font-bold">Enjhine Online Courses</p>
              <p className="text-xs text-blue-100">enjhine.xyz</p>
            </div>
          </button>
          <Button variant="ghost" className="text-white hover:bg-white/10" onClick={() => go({ name: "catalog" })}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Katalog
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-8">
          <Badge className="mb-3 bg-[#0A4A7E]/10 text-[#0A4A7E] ring-1 ring-[#0A4A7E]/20">Formulir Registrasi</Badge>
          <h1 className="font-serif text-3xl font-bold text-slate-900">Daftar E-Course Enjhine</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Lengkapi tiga bagian berikut. Setelah mendaftar, Anda langsung mendapat akses materi gratis
            dan sebuah invoice tagihan untuk membuka kelas premium.
          </p>
        </div>

        <form onSubmit={submit} className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <Card className="rounded-2xl border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle className="font-serif text-lg">A. Data Akun</CardTitle>
                <CardDescription>Kredensial untuk masuk ke dasbor.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2">
                  <Label>Nama Lengkap *</Label>
                  <Input value={form.nama_lengkap} onChange={(e) => set("nama_lengkap", e.target.value)} placeholder="Nama sesuai identitas" />
                </div>
                <div className="space-y-2">
                  <Label>Email *</Label>
                  <Input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="nama@email.com" />
                </div>
                <div className="space-y-2">
                  <Label>No. HP / WhatsApp *</Label>
                  <Input value={form.no_hp} onChange={(e) => set("no_hp", e.target.value)} placeholder="08xxxxxxxxxx" />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label>Password *</Label>
                  <Input type="password" value={form.password} onChange={(e) => set("password", e.target.value)} placeholder="Minimal 6 karakter" />
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle className="font-serif text-lg">B. Profil Peserta</CardTitle>
                <CardDescription>Data untuk sertifikat dan administrasi.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>NIK *</Label>
                  <Input value={form.nik} onChange={(e) => set("nik", e.target.value)} placeholder="16 digit NIK" />
                </div>
                <div className="space-y-2">
                  <Label>Tempat, Tanggal Lahir *</Label>
                  <Input value={form.tempat_tanggal_lahir} onChange={(e) => set("tempat_tanggal_lahir", e.target.value)} placeholder="Jakarta, 1 Januari 2000" />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label>Jenis Kelamin *</Label>
                  <RadioGroup value={form.jenis_kelamin} onValueChange={(v) => set("jenis_kelamin", v)} className="flex gap-6 pt-1">
                    {["Laki-laki", "Perempuan"].map((g) => (
                      <div key={g} className="flex items-center gap-2">
                        <RadioGroupItem value={g} id={`jk-${g}`} />
                        <Label htmlFor={`jk-${g}`} className="font-normal">{g}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
                <div className="space-y-2">
                  <Label>Pekerjaan</Label>
                  <Input value={form.pekerjaan} onChange={(e) => set("pekerjaan", e.target.value)} placeholder="Opsional" />
                </div>
                <div className="space-y-2">
                  <Label>Instansi</Label>
                  <Input value={form.instansi} onChange={(e) => set("instansi", e.target.value)} placeholder="Opsional" />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label>Alamat Lengkap *</Label>
                  <Textarea value={form.alamat_lengkap} onChange={(e) => set("alamat_lengkap", e.target.value)} placeholder="Alamat domisili lengkap" rows={3} />
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle className="font-serif text-lg">C. Pilihan Kursus &amp; Metode Pembayaran</CardTitle>
                <CardDescription>Pilih program, jadwal, dan kanal pembayaran.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Program Kursus *</Label>
                  <Select value={form.program_kursus} onValueChange={(v) => set("program_kursus", v)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {PROGRAMS.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Jadwal Kelas *</Label>
                  <Select value={form.jadwal_kelas} onValueChange={(v) => set("jadwal_kelas", v)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {JADWAL.map((j) => <SelectItem key={j} value={j}>{j}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Metode Pembayaran *</Label>
                  <Select value={form.metode_bayar} onValueChange={(v) => set("metode_bayar", v)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {PAY_CHANNELS.map((c) => <SelectItem key={c.id} value={c.label}>{c.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Kode Promo</Label>
                  <Input value={form.kode_promo} onChange={(e) => set("kode_promo", e.target.value)} placeholder="Opsional" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="rounded-2xl border-slate-200 bg-[#0A4A7E] text-white shadow-md">
              <CardContent className="space-y-4 p-6">
                <UserPlus className="h-8 w-8 text-amber-300" />
                <p className="font-serif text-lg font-bold">Ringkasan Pendaftaran</p>
                <div className="space-y-2 text-sm text-blue-100">
                  <p className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-300" /> Akses materi gratis langsung</p>
                  <p className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-300" /> Invoice tagihan otomatis</p>
                  <p className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-300" /> Sertifikat setelah verifikasi</p>
                </div>
                <Button type="submit" disabled={busy} className="w-full bg-white text-[#0A4A7E] hover:bg-blue-50">
                  {busy ? "Memproses..." : "Daftar Sekarang"}
                </Button>
                <p className="text-center text-xs text-blue-100">
                  Sudah punya akun?{" "}
                  <button type="button" className="font-medium text-white underline" onClick={() => go({ name: "login" })}>Masuk</button>
                </p>
              </CardContent>
            </Card>
            <AdSlot slot="1234567890" />
          </div>
        </form>
      </main>
    </div>
  );
}