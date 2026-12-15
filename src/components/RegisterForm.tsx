import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api, PROGRAMS, PAY_METHODS } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import type { Route } from "@/App";
import { toast } from "sonner";
import {
  GraduationCap, ArrowLeft, User, IdCard, CreditCard, Upload, CheckCircle2,
  FileImage, X, ShieldCheck, AlertCircle,
} from "lucide-react";

const JADWAL = ["Pagi (08.00–11.00)", "Siang (13.00–16.00)", "Malam (19.00–21.00)", "Akhir Pekan (Sabtu)"];
const KELAMIN = ["Laki-laki", "Perempuan"];

export default function RegisterForm({ go }: { go: (r: Route) => void }) {
  const { setUser } = useAuth();
  const [step, setStep] = useState(1);
  const [saving, setSaving] = useState(false);
  const [ktp, setKtp] = useState<string>("");
  const [ktpName, setKtpName] = useState<string>("");
  const ktpRef = useRef<HTMLInputElement>(null);

  const [f, setF] = useState({
    nama_lengkap: "", email: "", no_hp: "", password: "", konfirmasi: "",
    nik: "", tempat_tanggal_lahir: "", jenis_kelamin: "Laki-laki", pekerjaan: "",
    alamat_lengkap: "", instansi: "", program_kursus: PROGRAMS[0], jadwal_kelas: JADWAL[0],
    metode_bayar: PAY_METHODS[0].label, kode_promo: "",
  });

  const set = (k: keyof typeof f, v: string) => setF((p) => ({ ...p, [k]: v }));

  const onPickKtp = (files: FileList | null) => {
    const file = files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image")) {
      toast.error("Berkas identitas harus berupa gambar (JPG/PNG).");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast.error("Ukuran berkas maksimal 2 MB.");
      return;
    }
    setKtp(URL.createObjectURL(file));
    setKtpName(file.name);
    toast.success("Berkas identitas siap diunggah.");
  };

  const validateStep1 = () => {
    if (!f.nama_lengkap || !f.email || !f.no_hp || !f.password) {
      toast.error("Lengkapi semua data akun.");
      return false;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) {
      toast.error("Format email tidak valid.");
      return false;
    }
    if (f.password.length < 6) {
      toast.error("Password minimal 6 karakter.");
      return false;
    }
    if (f.password !== f.konfirmasi) {
      toast.error("Konfirmasi password tidak cocok.");
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    if (!f.nik || !f.tempat_tanggal_lahir || !f.alamat_lengkap) {
      toast.error("Lengkapi NIK, tempat/tanggal lahir, dan alamat.");
      return false;
    }
    if (f.nik.replace(/\D/g, "").length !== 16) {
      toast.error("NIK harus 16 digit angka.");
      return false;
    }
    if (!ktp) {
      toast.error("Unggah foto identitas (KTP/Kartu Pelajar) terlebih dahulu.");
      return false;
    }
    return true;
  };

  const next = () => {
    if (step === 1 && !validateStep1()) return;
    if (step === 2 && !validateStep2()) return;
    setStep((s) => Math.min(3, s + 1));
  };

  const submit = async () => {
    setSaving(true);
    try {
      const res = await api.register({
        ...f,
        identitas_nama: ktpName,
        identitas_url: ktp,
      });
      setUser(res.user);
      toast.success("Pendaftaran berhasil! Invoice tagihan telah dibuat.");
      go({ name: "member" });
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Pendaftaran gagal.");
    } finally {
      setSaving(false);
    }
  };

  const steps = [
    { n: 1, label: "Data Akun", icon: User },
    { n: 2, label: "Profil Peserta", icon: IdCard },
    { n: 3, label: "Kursus & Pembayaran", icon: CreditCard },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="relative overflow-hidden bg-[#0A4A7E] text-white">
        <div className="absolute -top-24 right-0 h-64 w-64 rotate-12 bg-[#0d5c9c]" />
        <div className="absolute bottom-0 right-48 h-40 w-40 -rotate-12 bg-[#083a63]" />
        <div
          className="absolute top-4 right-16 h-32 w-52 opacity-40"
          style={{ backgroundImage: "radial-gradient(#ffffff 1.5px, transparent 1.5px)", backgroundSize: "12px 12px" }}
        />
        <div className="relative mx-auto max-w-5xl px-6 py-5">
          <div className="flex items-center justify-between">
            <button onClick={() => go({ name: "catalog" })} className="flex items-center gap-2 text-sm text-blue-100 transition hover:text-white">
              <ArrowLeft className="h-4 w-4" /> Kembali
            </button>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="font-serif text-sm font-bold">Enjhine</span>
            </div>
          </div>
          <div className="mt-6 pb-8">
            <h1 className="font-serif text-3xl font-bold">Formulir Registrasi E-Course</h1>
            <p className="mt-2 max-w-2xl text-sm text-blue-100">
              Lengkapi tiga bagian berikut untuk mendaftar. Data identitas Anda diverifikasi oleh admin.
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-8">
        <div className="mb-6 grid gap-3 sm:grid-cols-3">
          {steps.map((s) => {
            const Icon = s.icon;
            const active = step === s.n;
            const done = step > s.n;
            return (
              <button
                key={s.n}
                onClick={() => s.n < step && setStep(s.n)}
                className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${
                  active
                    ? "border-[#0A4A7E] bg-white shadow-md"
                    : done
                    ? "border-emerald-200 bg-emerald-50/60"
                    : "border-slate-200 bg-white/60"
                }`}
              >
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                  active ? "bg-[#0A4A7E] text-white" : done ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-400"
                }`}>
                  {done ? <CheckCircle2 className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Bagian {s.n}</p>
                  <p className="text-sm font-medium">{s.label}</p>
                </div>
              </button>
            );
          })}
        </div>

        <Card className="rounded-2xl border-slate-200 shadow-sm">
          <CardHeader className="border-b border-slate-100">
            <CardTitle className="font-serif text-xl">
              {step === 1 ? "A. Data Akun" : step === 2 ? "B. Profil Peserta" : "C. Pilihan Kursus & Metode Pembayaran"}
            </CardTitle>
            <CardDescription>
              {step === 1
                ? "Informasi untuk masuk ke akun Anda."
                : step === 2
                ? "Data identitas dan profil peserta."
                : "Pilih program kursus dan saluran pembayaran."}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5 p-6">
            {step === 1 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2">
                  <Label>Nama Lengkap *</Label>
                  <Input value={f.nama_lengkap} onChange={(e) => set("nama_lengkap", e.target.value)} placeholder="Sesuai KTP" />
                </div>
                <div className="space-y-2">
                  <Label>Email *</Label>
                  <Input type="email" value={f.email} onChange={(e) => set("email", e.target.value)} placeholder="nama@email.com" />
                </div>
                <div className="space-y-2">
                  <Label>No. HP / WhatsApp *</Label>
                  <Input value={f.no_hp} onChange={(e) => set("no_hp", e.target.value)} placeholder="08xxxxxxxxxx" />
                </div>
                <div className="space-y-2">
                  <Label>Password *</Label>
                  <Input type="password" value={f.password} onChange={(e) => set("password", e.target.value)} placeholder="Minimal 6 karakter" />
                </div>
                <div className="space-y-2">
                  <Label>Konfirmasi Password *</Label>
                  <Input type="password" value={f.konfirmasi} onChange={(e) => set("konfirmasi", e.target.value)} placeholder="Ulangi password" />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label>NIK (16 digit) *</Label>
                    <Input value={f.nik} onChange={(e) => set("nik", e.target.value.replace(/\D/g, "").slice(0, 16))} placeholder="16 digit angka" />
                  </div>
                  <div className="space-y-2">
                    <Label>Tempat, Tanggal Lahir *</Label>
                    <Input value={f.tempat_tanggal_lahir} onChange={(e) => set("tempat_tanggal_lahir", e.target.value)} placeholder="Contoh: Makassar, 12 Mei 1998" />
                  </div>
                  <div className="space-y-2">
                    <Label>Jenis Kelamin *</Label>
                    <Select value={f.jenis_kelamin} onValueChange={(v) => set("jenis_kelamin", v)}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {KELAMIN.map((k) => <SelectItem key={k} value={k}>{k}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Pekerjaan</Label>
                    <Input value={f.pekerjaan} onChange={(e) => set("pekerjaan", e.target.value)} placeholder="Contoh: Mahasiswa / Karyawan" />
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label>Instansi / Sekolah</Label>
                    <Input value={f.instansi} onChange={(e) => set("instansi", e.target.value)} placeholder="Nama instansi (opsional)" />
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label>Alamat Lengkap *</Label>
                    <Textarea rows={3} value={f.alamat_lengkap} onChange={(e) => set("alamat_lengkap", e.target.value)} placeholder="Alamat domisili lengkap" />
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0A4A7E]/10 text-[#0A4A7E]">
                      <IdCard className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">Unggah Foto Identitas *</p>
                      <p className="text-xs text-muted-foreground">
                        KTP / Kartu Pelajar / SIM. Format JPG atau PNG, maksimal 2 MB. Digunakan admin untuk verifikasi.
                      </p>
                    </div>
                  </div>

                  {ktp ? (
                    <div className="mt-4 flex flex-wrap items-center gap-4 rounded-xl border border-emerald-200 bg-white p-3">
                      <img src={ktp} alt="Identitas" className="h-20 w-32 rounded-lg border border-slate-200 object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="flex items-center gap-2 text-sm font-medium text-emerald-700">
                          <CheckCircle2 className="h-4 w-4" /> Berkas terunggah
                        </p>
                        <p className="truncate text-xs text-muted-foreground">{ktpName}</p>
                      </div>
                      <Button variant="ghost" size="sm" className="text-rose-600" onClick={() => { setKtp(""); setKtpName(""); }}>
                        <X className="mr-1 h-4 w-4" /> Hapus
                      </Button>
                    </div>
                  ) : (
                    <button
                      onClick={() => ktpRef.current?.click()}
                      className="mt-4 flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-white p-8 transition hover:border-[#0A4A7E] hover:bg-[#0A4A7E]/5"
                    >
                      <FileImage className="h-8 w-8 text-slate-400" />
                      <p className="text-sm font-medium">Klik untuk memilih berkas</p>
                      <p className="text-xs text-muted-foreground">JPG / PNG · maks 2 MB</p>
                    </button>
                  )}
                  <input ref={ktpRef} type="file" accept="image/*" hidden onChange={(e) => onPickKtp(e.target.files)} />
                </div>

                <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <p>Pastikan foto identitas jelas dan tidak terpotong agar proses verifikasi berjalan cepat.</p>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Program Kursus *</Label>
                    <Select value={f.program_kursus} onValueChange={(v) => set("program_kursus", v)}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {PROGRAMS.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Jadwal Kelas *</Label>
                    <Select value={f.jadwal_kelas} onValueChange={(v) => set("jadwal_kelas", v)}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {JADWAL.map((j) => <SelectItem key={j} value={j}>{j}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Metode Pembayaran *</Label>
                    <Select value={f.metode_bayar} onValueChange={(v) => set("metode_bayar", v)}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {PAY_METHODS.map((m) => <SelectItem key={m.label} value={m.label}>{m.label}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Kode Promo</Label>
                    <Input value={f.kode_promo} onChange={(e) => set("kode_promo", e.target.value.toUpperCase())} placeholder="Opsional" />
                  </div>
                </div>

                <div className="rounded-2xl border border-[#0A4A7E]/20 bg-[#0A4A7E]/5 p-5">
                  <p className="flex items-center gap-2 font-medium text-[#0A4A7E]">
                    <ShieldCheck className="h-4 w-4" /> Ringkasan Pendaftaran
                  </p>
                  <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                    <p><span className="text-muted-foreground">Nama:</span> {f.nama_lengkap || "-"}</p>
                    <p><span className="text-muted-foreground">Email:</span> {f.email || "-"}</p>
                    <p><span className="text-muted-foreground">Program:</span> {f.program_kursus}</p>
                    <p><span className="text-muted-foreground">Jadwal:</span> {f.jadwal_kelas}</p>
                    <p><span className="text-muted-foreground">Metode:</span> {f.metode_bayar}</p>
                    <p><span className="text-muted-foreground">Identitas:</span> {ktp ? "Terunggah" : "Belum ada"}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
              <Button variant="outline" onClick={() => (step === 1 ? go({ name: "catalog" }) : setStep((s) => s - 1))}>
                {step === 1 ? "Batal" : "Sebelumnya"}
              </Button>
              {step < 3 ? (
                <Button className="bg-[#0A4A7E] hover:bg-[#083a63]" onClick={next}>
                  Lanjut ke Bagian {step + 1}
                </Button>
              ) : (
                <Button className="bg-[#F97316] text-white hover:bg-[#ea6a0c]" onClick={submit} disabled={saving}>
                  {saving ? "Memproses..." : "Kirim Pendaftaran"}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}