import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api, PROGRAMS, type MateriRow, type UserRow, type PembayaranRow } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import type { Route } from "@/App";
import { toast } from "sonner";
import {
  GraduationCap, Users, CreditCard, BookOpen, LogOut, Search, Download, Plus,
  Pencil, Trash2, CheckCircle2, XCircle, Settings, ChevronLeft, ChevronRight, ShieldCheck,
} from "lucide-react";

type Tab = "peserta" | "verifikasi" | "materi" | "pengaturan";

interface PesertaRow extends UserRow {
  order_id: string;
  status_bayar: string;
}

interface BayarRow extends PembayaranRow {
  nama_peserta: string;
  email: string;
}

const PAGE_SIZE = 5;

export default function AdminDashboard({ go }: { go: (r: Route) => void }) {
  const { user, setUser } = useAuth();
  const [tab, setTab] = useState<Tab>("peserta");
  const [peserta, setPeserta] = useState<PesertaRow[]>([]);
  const [bayar, setBayar] = useState<BayarRow[]>([]);
  const [materi, setMateri] = useState<MateriRow[]>([]);
  const [q, setQ] = useState("");
  const [fStatus, setFStatus] = useState("ALL");
  const [fProgram, setFProgram] = useState("ALL");
  const [page, setPage] = useState(1);
  const [form, setForm] = useState<Partial<MateriRow> & { tipe_akses: "GRATIS" | "PREMIUM" }>({
    judul: "", deskripsi: "", program_kursus: PROGRAMS[0], link: "", tipe_akses: "GRATIS",
  });

  const load = async () => {
    setPeserta(await api.listPeserta());
    setBayar(await api.listPembayaran());
    setMateri(await api.listMateri());
  };

  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => {
    return peserta.filter((p) => {
      const okQ = q === "" || p.nama_lengkap.toLowerCase().includes(q.toLowerCase()) || p.email.toLowerCase().includes(q.toLowerCase());
      const okS = fStatus === "ALL" || p.status_verifikasi === fStatus;
      const okP = fProgram === "ALL" || p.program_kursus === fProgram;
      return okQ && okS && okP;
    });
  }, [peserta, q, fStatus, fProgram]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const stats = {
    total: peserta.length,
    verified: peserta.filter((p) => p.status_verifikasi === "TERVERIFIKASI").length,
    pending: peserta.filter((p) => p.status_verifikasi === "PENDING").length,
    menunggu: bayar.filter((b) => b.status_bayar === "MENUNGGU_CEK_ADMIN").length,
  };

  if (!user || user.role !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <Card className="max-w-sm rounded-2xl border-slate-200 p-8 text-center shadow-md">
          <p className="font-serif text-lg font-bold">Akses khusus admin</p>
          <p className="mt-1 text-sm text-muted-foreground">Anda tidak memiliki izin.</p>
          <Button className="mt-5 w-full bg-[#0A4A7E] hover:bg-[#083a63]" onClick={() => go({ name: "login" })}>Masuk sebagai Admin</Button>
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

  const exportCSV = () => {
    const head = ["ID", "Nama", "Email", "No HP", "NIK", "Program", "Jadwal", "Metode", "Invoice", "Status Bayar", "Verifikasi"];
    const rows = filtered.map((p) => [p.id, p.nama_lengkap, p.email, p.no_hp, p.nik, p.program_kursus, p.jadwal_kelas, p.metode_bayar, p.order_id, p.status_bayar, p.status_verifikasi]);
    const csv = [head, ...rows].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "rekap-peserta-enjhine.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Export CSV berhasil.");
  };

  const acc = async (id: number) => {
    await api.accPembayaran(id);
    await load();
    toast.success("Pembayaran disetujui. User menjadi TERVERIFIKASI.");
  };

  const tolak = async (id: number) => {
    await api.tolakPembayaran(id);
    await load();
    toast.error("Pembayaran ditolak.");
  };

  const hapusPeserta = async (id: number) => {
    await api.deletePeserta(id);
    await load();
    toast.success("Peserta dihapus.");
  };

  const simpanMateri = async () => {
    if (!form.judul || !form.link) {
      toast.error("Judul dan link wajib diisi.");
      return;
    }
    await api.saveMateri(form as never);
    await load();
    setForm({ judul: "", deskripsi: "", program_kursus: PROGRAMS[0], link: "", tipe_akses: "GRATIS" });
    toast.success("Materi disimpan.");
  };

  const TABS: { key: Tab; label: string; icon: typeof Users }[] = [
    { key: "peserta", label: "Data Peserta", icon: Users },
    { key: "verifikasi", label: "Verifikasi Pembayaran", icon: CreditCard },
    { key: "materi", label: "Kelola Materi", icon: BookOpen },
    { key: "pengaturan", label: "Pengaturan", icon: Settings },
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
              <p className="font-serif text-lg font-bold">Dasbor Admin</p>
              <p className="text-xs text-blue-100">Enjhine Online Courses</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" className="text-white hover:bg-white/10" onClick={() => go({ name: "admin-members" })}>
              <ShieldCheck className="mr-1 h-4 w-4" /> Pengecekan Member
            </Button>
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium">{user.nama_lengkap}</p>
              <p className="text-xs text-blue-100">Administrator</p>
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
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Peserta", value: stats.total, tone: "bg-[#0A4A7E]/10 text-[#0A4A7E]" },
            { label: "Terverifikasi", value: stats.verified, tone: "bg-emerald-50 text-emerald-700" },
            { label: "Pending", value: stats.pending, tone: "bg-amber-50 text-amber-700" },
            { label: "Menunggu Cek", value: stats.menunggu, tone: "bg-rose-50 text-rose-700" },
          ].map((s) => (
            <Card key={s.label} className="rounded-2xl border-slate-200 shadow-sm">
              <CardContent className="flex items-center gap-4 p-5">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${s.tone}`}>
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold">{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {tab === "peserta" && (
          <Card className="rounded-2xl border-slate-200 shadow-sm">
            <CardHeader className="border-b border-slate-100">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <CardTitle className="font-serif text-xl">Data Rekapitulasi Peserta</CardTitle>
                  <CardDescription>{filtered.length} peserta ditemukan.</CardDescription>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" onClick={exportCSV}><Download className="mr-1 h-4 w-4" /> Export Excel (CSV)</Button>
                  <Button
                    className="bg-[#0A4A7E] hover:bg-[#083a63]"
                    onClick={async () => {
                      await api.addPeserta({ nama_lengkap: "Peserta Baru", email: `peserta${Date.now()}@mail.com` });
                      await load();
                      toast.success("Peserta baru ditambahkan.");
                    }}
                  >
                    <Plus className="mr-1 h-4 w-4" /> Tambah Peserta
                  </Button>
                </div>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input className="pl-9" placeholder="Cari nama atau email..." value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
                </div>
                <Select value={fStatus} onValueChange={(v) => { setFStatus(v); setPage(1); }}>
                  <SelectTrigger><SelectValue placeholder="Filter status" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ALL">Semua Status</SelectItem>
                    <SelectItem value="PENDING">Pending</SelectItem>
                    <SelectItem value="TERVERIFIKASI">Terverifikasi</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={fProgram} onValueChange={(v) => { setFProgram(v); setPage(1); }}>
                  <SelectTrigger><SelectValue placeholder="Filter program" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ALL">Semua Program</SelectItem>
                    {PROGRAMS.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                      {["ID", "Nama", "Email", "No HP", "NIK", "Program", "Jadwal", "Metode", "Invoice", "Status Bayar", "Verifikasi", "Aksi"].map((h) => (
                        <th key={h} className="whitespace-nowrap px-4 py-3 font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {paged.map((p) => (
                      <tr key={p.id} className="border-t border-slate-100 hover:bg-slate-50">
                        <td className="px-4 py-3 text-slate-500">{p.id}</td>
                        <td className="px-4 py-3 font-medium text-slate-900">{p.nama_lengkap}</td>
                        <td className="px-4 py-3 text-slate-600">{p.email}</td>
                        <td className="px-4 py-3 text-slate-600">{p.no_hp}</td>
                        <td className="px-4 py-3 text-slate-600">{p.nik}</td>
                        <td className="px-4 py-3 text-slate-600">{p.program_kursus}</td>
                        <td className="px-4 py-3 text-slate-600">{p.jadwal_kelas}</td>
                        <td className="px-4 py-3 text-slate-600">{p.metode_bayar}</td>
                        <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-slate-600">{p.order_id}</td>
                        <td className="px-4 py-3">
                          <Badge className={p.status_bayar === "LUNAS" ? "border-0 bg-emerald-100 text-emerald-700" : p.status_bayar === "MENUNGGU_CEK_ADMIN" ? "border-0 bg-orange-100 text-orange-700" : p.status_bayar === "DITOLAK" ? "border-0 bg-rose-100 text-rose-700" : "border-0 bg-slate-200 text-slate-700"}>
                            {p.status_bayar.replace(/_/g, " ")}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <Badge className={p.status_verifikasi === "TERVERIFIKASI" ? "border-0 bg-emerald-100 text-emerald-700" : "border-0 bg-amber-100 text-amber-800"}>
                            {p.status_verifikasi}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-1">
                            <Button size="sm" variant="ghost" onClick={() => toast.info(`Edit ${p.nama_lengkap}`)}>
                              <Pencil className="h-4 w-4 text-[#0A4A7E]" />
                            </Button>
                            <Button size="sm" variant="ghost" onClick={() => hapusPeserta(p.id)}>
                              <Trash2 className="h-4 w-4 text-rose-600" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3">
                <p className="text-xs text-muted-foreground">Halaman {page} dari {totalPages}</p>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="outline" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {tab === "verifikasi" && (
          <Card className="rounded-2xl border-slate-200 shadow-sm">
            <CardHeader className="border-b border-slate-100">
              <CardTitle className="font-serif text-xl">Verifikasi Pembayaran</CardTitle>
              <CardDescription>Setujui (ACC) untuk mengubah tagihan menjadi LUNAS dan member menjadi TERVERIFIKASI.</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                      {["Order ID", "Nama Peserta", "Platform", "Pengirim / TxID", "Status", "Aksi"].map((h) => (
                        <th key={h} className="whitespace-nowrap px-4 py-3 font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {bayar.map((b) => (
                      <tr key={b.id} className="border-t border-slate-100 hover:bg-slate-50">
                        <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-slate-600">{b.order_id}</td>
                        <td className="px-4 py-3">
                          <p className="font-medium text-slate-900">{b.nama_peserta}</p>
                          <p className="text-xs text-muted-foreground">{b.email}</p>
                        </td>
                        <td className="px-4 py-3 text-slate-600">{b.metode}</td>
                        <td className="px-4 py-3 text-slate-600">{b.akun_pengirim_atau_txid || "-"}</td>
                        <td className="px-4 py-3">
                          <Badge className={b.status_bayar === "LUNAS" ? "border-0 bg-emerald-100 text-emerald-700" : b.status_bayar === "MENUNGGU_CEK_ADMIN" ? "border-0 bg-orange-100 text-orange-700" : b.status_bayar === "DITOLAK" ? "border-0 bg-rose-100 text-rose-700" : "border-0 bg-slate-200 text-slate-700"}>
                            {b.status_bayar.replace(/_/g, " ")}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700" disabled={b.status_bayar === "LUNAS"} onClick={() => acc(b.id)}>
                              <CheckCircle2 className="mr-1 h-4 w-4" /> ACC
                            </Button>
                            <Button size="sm" variant="outline" className="border-rose-200 text-rose-600 hover:bg-rose-50" disabled={b.status_bayar === "DITOLAK"} onClick={() => tolak(b.id)}>
                              <XCircle className="mr-1 h-4 w-4" /> Tolak
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {bayar.length === 0 && (
                      <tr><td colSpan={6} className="px-4 py-16 text-center text-sm text-muted-foreground">Belum ada transaksi pembayaran.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {tab === "materi" && (
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="rounded-2xl border-slate-200 shadow-sm lg:col-span-1">
              <CardHeader>
                <CardTitle className="font-serif text-lg">Tambah / Edit Materi</CardTitle>
                <CardDescription>Pilih tipe akses GRATIS atau PREMIUM.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Program Kursus</Label>
                  <Select value={form.program_kursus} onValueChange={(v) => setForm({ ...form, program_kursus: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {PROGRAMS.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Judul Materi</Label>
                  <Input value={form.judul ?? ""} onChange={(e) => setForm({ ...form, judul: e.target.value })} placeholder="Contoh: Modul 1 - Dasar AI" />
                </div>
                <div className="space-y-2">
                  <Label>Deskripsi</Label>
                  <Textarea value={form.deskripsi ?? ""} onChange={(e) => setForm({ ...form, deskripsi: e.target.value })} placeholder="Ringkasan materi..." />
                </div>
                <div className="space-y-2">
                  <Label>Tipe Akses</Label>
                  <Select value={form.tipe_akses} onValueChange={(v) => setForm({ ...form, tipe_akses: v as "GRATIS" | "PREMIUM" })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="GRATIS">GRATIS</SelectItem>
                      <SelectItem value="PREMIUM">PREMIUM</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Link Materi</Label>
                  <Input value={form.link ?? ""} onChange={(e) => setForm({ ...form, link: e.target.value })} placeholder="https://..." />
                </div>
                <Button className="w-full bg-[#0A4A7E] hover:bg-[#083a63]" onClick={simpanMateri}>Simpan Materi</Button>
              </CardContent>
            </Card>

            <Card className="rounded-2xl border-slate-200 shadow-sm lg:col-span-2">
              <CardHeader>
                <CardTitle className="font-serif text-lg">Daftar Materi ({materi.length})</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {materi.map((m) => (
                  <div key={m.id} className="flex items-start justify-between gap-3 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-slate-900">{m.judul}</p>
                        <Badge className={m.tipe_akses === "PREMIUM" ? "border-0 bg-[#0A4A7E] text-white" : "border-0 bg-emerald-100 text-emerald-700"}>
                          {m.tipe_akses}
                        </Badge>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">{m.program_kursus} • {m.deskripsi}</p>
                    </div>
                    <div className="flex gap-1">
                      <Button size="sm" variant="ghost" onClick={() => setForm(m)}><Pencil className="h-4 w-4 text-[#0A4A7E]" /></Button>
                      <Button size="sm" variant="ghost" onClick={async () => { await api.deleteMateri(m.id); await load(); toast.success("Materi dihapus."); }}>
                        <Trash2 className="h-4 w-4 text-rose-600" />
                      </Button>
                    </div>
                  </div>
                ))}
                {materi.length === 0 && <p className="py-8 text-center text-sm text-muted-foreground">Belum ada materi.</p>}
              </CardContent>
            </Card>
          </div>
        )}

        {tab === "pengaturan" && (
          <Card className="rounded-2xl border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle className="font-serif text-xl">Pengaturan Sistem</CardTitle>
              <CardDescription>Konfigurasi umum platform Enjhine Online Courses.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
                <p className="text-xs text-muted-foreground">Nama Platform</p>
                <p className="font-medium">Enjhine Online Courses</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
                <p className="text-xs text-muted-foreground">Warna Utama</p>
                <p className="font-medium">#0A4A7E (Biru Tua Korporat)</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
                <p className="text-xs text-muted-foreground">Metode Pembayaran</p>
                <p className="font-medium">6 saluran resmi</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
                <p className="text-xs text-muted-foreground">Keamanan</p>
                <p className="font-medium">PBKDF2 + HMAC-SHA256</p>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}