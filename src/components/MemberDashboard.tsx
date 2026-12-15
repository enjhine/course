import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api, PAY_CHANNELS, type MateriRow, type PembayaranRow, type UserRow } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import type { Route } from "@/App";
import { toast } from "sonner";
import {
  GraduationCap, Home, BookOpen, Lock, Unlock, CreditCard, User as UserIcon, LogOut,
  ExternalLink, Send, CheckCircle2, Clock, XCircle, Award, FileText, Copy,
} from "lucide-react";

type Tab = "beranda" | "gratis" | "premium" | "pembayaran" | "profil";

const STATUS_META: Record<string, { label: string; cls: string; icon: typeof Clock }> = {
  BELUM_BAYAR: { label: "Belum Bayar", cls: "bg-rose-50 text-rose-700 ring-rose-200", icon: XCircle },
  MENUNGGU_CEK_ADMIN: { label: "Menunggu Cek Admin", cls: "bg-amber-50 text-amber-700 ring-amber-200", icon: Clock },
  LUNAS: { label: "Lunas", cls: "bg-emerald-50 text-emerald-700 ring-emerald-200", icon: CheckCircle2 },
  DITOLAK: { label: "Ditolak", cls: "bg-slate-100 text-slate-600 ring-slate-200", icon: XCircle },
};

export default function MemberDashboard({ go, initialTab }: { go: (r: Route) => void; initialTab?: Tab }) {
  const { user, setUser, refresh } = useAuth();
  const [tab, setTab] = useState<Tab>(initialTab ?? "beranda");
  const [materi, setMateri] = useState<MateriRow[]>([]);
  const [tagihan, setTagihan] = useState<PembayaranRow | null>(null);
  const [metode, setMetode] = useState(PAY_CHANNELS[0].id);
  const [akun, setAkun] = useState("");
  const [busy, setBusy] = useState(false);

  const load = async () => {
    setMateri(await api.myMateri());
    setTagihan(await api.myPembayaran());
  };

  useEffect(() => { load(); }, [user?.status_verifikasi]);

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <Card className="max-w-sm rounded-2xl border-slate-200 p-8 text-center shadow-md">
          <p className="font-serif text-lg font-bold">Sesi berakhir</p>
          <p className="mt-1 text-sm text-muted-foreground">Silakan masuk kembali.</p>
          <Button className="mt-5 w-full bg-[#0A4A7E] hover:bg-[#083a63]" onClick={() => go({ name: "login" })}>Masuk</Button>
        </Card>
      </div>
    );
  }

  const verified = user.status_verifikasi === "TERVERIFIKASI";
  const gratis = materi.filter((m) => m.tipe_akses === "GRATIS");
  const premium = materi.filter((m) => m.tipe_akses === "PREMIUM");
  const st = STATUS_META[tagihan?.status_bayar ?? "BELUM_BAYAR"];

  const logout = async () => {
    await api.logout();
    setUser(null);
    toast.success("Berhasil keluar.");
    go({ name: "catalog" });
  };

  const kirimKonfirmasi = async () => {
    if (!akun.trim()) {
      toast.error("Isi nama akun / email pengirim / ID transaksi.");
      return;
    }
    setBusy(true);
    try {
      await api.konfirmasiPembayaran(metode, akun.trim());
      await load();
      await refresh();
      setAkun("");
      toast.success("Konfirmasi terkirim. Menunggu verifikasi admin.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Gagal mengirim konfirmasi.");
    } finally {
      setBusy(false);
    }
  };

  const copyInvoice = async () => {
    if (!tagihan) return;
    try {
      await navigator.clipboard.writeText(tagihan.order_id);
      toast.success("Nomor invoice disalin.");
    } catch {
      toast.error("Gagal menyalin.");
    }
  };

  const MENU: { key: Tab; label: string; icon: typeof Home }[] = [
    { key: "beranda", label: "Beranda", icon: Home },
    { key: "gratis", label: "Materi Gratis", icon: BookOpen },
    { key: "premium", label: "Kelas Premium", icon: verified ? Unlock : Lock },
    { key: "pembayaran", label: "Pembayaran & Konfirmasi", icon: CreditCard },
    { key: "profil", label: "Profil Saya", icon: UserIcon },
  ];

  const MateriCard = ({ m, locked }: { m: MateriRow; locked: boolean }) => (
    <Card className="rounded-2xl border-slate-200 shadow-sm transition hover:shadow-md">
      <CardContent className="flex h-full flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${locked ? "bg-amber-50 text-amber-600" : "bg-[#0A4A7E]/10 text-[#0A4A7E]"}`}>
            {locked ? <Lock className="h-5 w-5" /> : <BookOpen className="h-5 w-5" />}
          </div>
          <Badge className={m.tipe_akses === "PREMIUM" ? "bg-amber-100 text-amber-800 ring-amber-200" : "bg-emerald-100 text-emerald-800 ring-emerald-200"}>
            {m.tipe_akses}
          </Badge>
        </div>
        <div className="flex-1">
          <p className="font-serif text-base font-bold text-slate-900">{m.judul}</p>
          <p className="mt-1 text-sm text-muted-foreground">{m.deskripsi}</p>
          <p className="mt-2 text-xs text-slate-400">{m.program_kursus}</p>
        </div>
        {locked ? (
          <Button variant="outline" className="w-full border-amber-200 text-amber-700 hover:bg-amber-50" onClick={() => setTab("pembayaran")}>
            <Lock className="mr-2 h-4 w-4" /> Terkunci — Selesaikan Pembayaran
          </Button>
        ) : (
          <a href={m.link ?? "#"} target="_blank" rel="noreferrer" className="block">
            <Button className="w-full bg-[#0A4A7E] hover:bg-[#083a63]">
              <ExternalLink className="mr-2 h-4 w-4" /> Buka Materi
            </Button>
          </a>
        )}
      </CardContent>
    </Card>
  );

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
              <p className="font-serif text-lg font-bold">Dasbor Peserta</p>
              <p className="text-xs text-blue-100">enjhine.xyz</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge className={`hidden sm:inline-flex ring-1 ${verified ? "bg-emerald-100 text-emerald-800 ring-emerald-200" : "bg-amber-100 text-amber-800 ring-amber-200"}`}>
              {verified ? "TERVERIFIKASI" : "PENDING"}
            </Badge>
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium">{user.nama_lengkap}</p>
              <p className="text-xs text-blue-100">{user.email}</p>
            </div>
            <Button variant="ghost" className="text-white hover:bg-white/10" onClick={logout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="relative mx-auto max-w-7xl px-6 pb-6">
          <div className="flex flex-wrap gap-2">
            {MENU.map((m) => {
              const Icon = m.icon;
              const active = tab === m.key;
              return (
                <button
                  key={m.key}
                  onClick={() => setTab(m.key)}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition ${
                    active ? "bg-white text-[#0A4A7E] shadow-sm" : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  <Icon className="h-4 w-4" /> {m.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-6 py-8">
        {tab === "beranda" && (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Status Akun", value: verified ? "Terverifikasi" : "Pending", tone: verified ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700" },
                { label: "Materi Gratis", value: String(gratis.length), tone: "bg-[#0A4A7E]/10 text-[#0A4A7E]" },
                { label: "Kelas Premium", value: String(premium.length), tone: "bg-amber-50 text-amber-700" },
                { label: "Status Tagihan", value: st.label, tone: "bg-slate-100 text-slate-700" },
              ].map((s) => (
                <Card key={s.label} className="rounded-2xl border-slate-200 shadow-sm">
                  <CardContent className="p-5">
                    <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${s.tone}`}>
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <p className="font-serif text-xl font-bold text-slate-900">{s.value}</p>
                    <p className="text-xs text-muted-foreground">{s.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              <Card className="rounded-2xl border-slate-200 shadow-sm lg:col-span-2">
                <CardHeader>
                  <CardTitle className="font-serif text-xl">Selamat belajar, {user.nama_lengkap.split(" ")[0]}!</CardTitle>
                  <CardDescription>Program aktif: {user.program_kursus}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
                      <p className="text-xs text-muted-foreground">Jadwal Kelas</p>
                      <p className="mt-1 text-sm font-medium text-slate-800">{user.jadwal_kelas}</p>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
                      <p className="text-xs text-muted-foreground">Metode Pembayaran</p>
                      <p className="mt-1 text-sm font-medium text-slate-800">{user.metode_bayar}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button className="bg-[#0A4A7E] hover:bg-[#083a63]" onClick={() => setTab("gratis")}>
                      <BookOpen className="mr-2 h-4 w-4" /> Materi Gratis
                    </Button>
                    <Button variant="outline" onClick={() => setTab("premium")}>
                      {verified ? <Unlock className="mr-2 h-4 w-4" /> : <Lock className="mr-2 h-4 w-4" />} Kelas Premium
                    </Button>
                    {verified && (
                      <Button variant="outline" className="border-amber-200 text-amber-700 hover:bg-amber-50" onClick={() => go({ name: "certificate" })}>
                        <Award className="mr-2 h-4 w-4" /> Sertifikat
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-2xl border-slate-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="font-serif text-lg">Tagihan Terkini</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Invoice</span>
                    <span className="font-mono text-xs font-semibold text-slate-800">{tagihan?.order_id ?? "-"}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Nominal</span>
                    <span className="text-sm font-semibold text-slate-800">{tagihan?.nominal ?? "-"}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Status</span>
                    <Badge className={`ring-1 ${st.cls}`}>{st.label}</Badge>
                  </div>
                  <Button variant="outline" className="w-full" onClick={() => setTab("pembayaran")}>
                    <CreditCard className="mr-2 h-4 w-4" /> Kelola Pembayaran
                  </Button>
                </CardContent>
              </Card>
            </div>
          </>
        )}

        {tab === "gratis" && (
          <div>
            <div className="mb-4">
              <h2 className="font-serif text-2xl font-bold text-slate-900">Materi Gratis</h2>
              <p className="text-sm text-muted-foreground">Terbuka untuk semua member terdaftar.</p>
            </div>
            {gratis.length === 0 ? (
              <Card className="rounded-2xl border-dashed border-slate-300 p-10 text-center">
                <p className="text-sm text-muted-foreground">Belum ada materi gratis.</p>
              </Card>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {gratis.map((m) => <MateriCard key={m.id} m={m} locked={false} />)}
              </div>
            )}
          </div>
        )}

        {tab === "premium" && (
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-2xl font-bold text-slate-900">Kelas Premium</h2>
                <p className="text-sm text-muted-foreground">
                  {verified ? "Akses penuh terbuka untuk akun terverifikasi." : "Terkunci hingga pembayaran diverifikasi admin."}
                </p>
              </div>
              <Badge className={`ring-1 ${verified ? "bg-emerald-100 text-emerald-800 ring-emerald-200" : "bg-amber-100 text-amber-800 ring-amber-200"}`}>
                {verified ? "AKSES TERBUKA" : "AKSES TERKUNCI"}
              </Badge>
            </div>
            {premium.length === 0 ? (
              <Card className="rounded-2xl border-dashed border-slate-300 p-10 text-center">
                <p className="text-sm text-muted-foreground">Belum ada materi premium.</p>
              </Card>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {premium.map((m) => <MateriCard key={m.id} m={m} locked={!verified} />)}
              </div>
            )}
          </div>
        )}

        {tab === "pembayaran" && (
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="rounded-2xl border-slate-200 shadow-sm lg:col-span-2">
              <CardHeader>
                <CardTitle className="font-serif text-xl">Pembayaran &amp; Konfirmasi</CardTitle>
                <CardDescription>
                  Bayar melalui salah satu kanal resmi, lalu kirim konfirmasi dengan mencantumkan nomor invoice.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="rounded-xl bg-[#0A4A7E]/5 p-4 ring-1 ring-[#0A4A7E]/15">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-muted-foreground">Nomor Invoice</p>
                      <p className="font-mono text-lg font-bold text-[#0A4A7E]">{tagihan?.order_id ?? "-"}</p>
                    </div>
                    <Button variant="outline" size="sm" onClick={copyInvoice}>
                      <Copy className="mr-2 h-3.5 w-3.5" /> Salin
                    </Button>
                  </div>
                  <div className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
                    <div>
                      <p className="text-xs text-muted-foreground">Program</p>
                      <p className="font-medium text-slate-800">{tagihan?.program_kursus ?? user.program_kursus}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Nominal</p>
                      <p className="font-medium text-slate-800">{tagihan?.nominal ?? "-"}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Status</p>
                      <Badge className={`ring-1 ${st.cls}`}>{st.label}</Badge>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="mb-3 text-sm font-semibold text-slate-800">Pilih Kanal Pembayaran</p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {PAY_CHANNELS.map((c) => (
                      <a
                        key={c.id}
                        href={c.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-[#0A4A7E]/40 hover:shadow-sm"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-slate-800">{c.label}</p>
                          <p className="truncate text-xs text-muted-foreground">{c.note}</p>
                        </div>
                        <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-[#0A4A7E]" />
                      </a>
                    ))}
                  </div>
                  <p className="mt-3 rounded-lg bg-amber-50 p-3 text-xs text-amber-800 ring-1 ring-amber-200">
                    Penting: cantumkan Nomor Invoice <b>{tagihan?.order_id ?? "-"}</b> pada catatan/berita pembayaran Anda.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 p-4">
                  <p className="mb-3 text-sm font-semibold text-slate-800">Form Konfirmasi Pembayaran</p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Platform yang Digunakan</Label>
                      <Select value={metode} onValueChange={setMetode}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {PAY_CHANNELS.map((c) => (
                            <SelectItem key={c.id} value={c.id}>{c.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Nama Akun / Email Pengirim / ID Transaksi</Label>
                      <Input value={akun} onChange={(e) => setAkun(e.target.value)} placeholder="cth: budi@mail.com / TX-889123" />
                    </div>
                  </div>
                  <Button
                    className="mt-4 w-full bg-[#0A4A7E] hover:bg-[#083a63]"
                    disabled={busy || tagihan?.status_bayar === "LUNAS"}
                    onClick={kirimKonfirmasi}
                  >
                    <Send className="mr-2 h-4 w-4" />
                    {tagihan?.status_bayar === "LUNAS" ? "Pembayaran Sudah Lunas" : busy ? "Mengirim..." : "Kirim Konfirmasi Pembayaran"}
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="rounded-2xl border-slate-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="font-serif text-lg">Ringkasan Status</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
                    <st.icon className="h-5 w-5 text-slate-500" />
                    <div>
                      <p className="font-medium text-slate-800">{st.label}</p>
                      <p className="text-xs text-muted-foreground">
                        {tagihan?.tanggal_konfirmasi
                          ? `Dikonfirmasi ${new Date(tagihan.tanggal_konfirmasi).toLocaleString("id-ID")}`
                          : "Belum ada konfirmasi"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Metode tercatat</span>
                    <span className="text-xs font-medium text-slate-800">{tagihan?.metode ?? "-"}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Akun / TXID</span>
                    <span className="max-w-40 truncate text-xs font-medium text-slate-800">{tagihan?.akun_pengirim_atau_txid || "-"}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-2xl border-slate-200 bg-[#0A4A7E] text-white shadow-sm">
                <CardContent className="space-y-3 p-5">
                  <Award className="h-7 w-7 text-amber-300" />
                  <p className="font-serif text-lg font-bold">Sertifikat Otomatis</p>
                  <p className="text-sm text-blue-100">
                    Setelah admin menyetujui pembayaran, sertifikat Anda langsung dapat diunduh.
                  </p>
                  <Button
                    variant="secondary"
                    className="w-full"
                    disabled={!verified}
                    onClick={() => go({ name: "certificate" })}
                  >
                    <FileText className="mr-2 h-4 w-4" /> {verified ? "Buka Sertifikat" : "Terkunci"}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {tab === "profil" && (
          <Card className="rounded-2xl border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle className="font-serif text-xl">Profil Saya</CardTitle>
              <CardDescription>Data peserta terdaftar di enjhine.xyz</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              {[
                ["Nama Lengkap", user.nama_lengkap],
                ["Email", user.email],
                ["No. HP / WhatsApp", user.no_hp],
                ["NIK", user.nik],
                ["Tempat, Tanggal Lahir", user.tempat_tanggal_lahir],
                ["Jenis Kelamin", user.jenis_kelamin],
                ["Pekerjaan", user.pekerjaan || "-"],
                ["Instansi", user.instansi || "-"],
                ["Alamat Lengkap", user.alamat_lengkap],
                ["Program Kursus", user.program_kursus],
                ["Jadwal Kelas", user.jadwal_kelas],
                ["Metode Pembayaran", user.metode_bayar],
                ["Kode Promo", user.kode_promo || "-"],
                ["Status Verifikasi", user.status_verifikasi],
                ["Tanggal Daftar", new Date(user.tanggal_daftar).toLocaleString("id-ID")],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
                  <p className="text-xs text-muted-foreground">{k}</p>
                  <p className="mt-1 text-sm font-medium text-slate-800">{v}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}