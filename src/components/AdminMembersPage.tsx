import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api, PROGRAMS, type UserRow, type PembayaranRow } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import type { Route } from "@/App";
import { toast } from "sonner";
import {
  GraduationCap, ArrowLeft, Search, Users, CheckCircle2, XCircle, Clock,
  ShieldCheck, Mail, Phone, MapPin, CreditCard, FileText, ChevronRight, X,
  BadgeCheck, AlertTriangle, Download,
} from "lucide-react";

interface PesertaRow extends UserRow {
  order_id: string;
  status_bayar: string;
}

interface BayarRow extends PembayaranRow {
  nama_peserta: string;
  email: string;
}

type Filter = "ALL" | "PENDING" | "TERVERIFIKASI" | "MENUNGGU_CEK_ADMIN" | "LUNAS" | "DITOLAK";

function statusBadge(status: string) {
  const map: Record<string, string> = {
    TERVERIFIKASI: "border-0 bg-emerald-100 text-emerald-700",
    PENDING: "border-0 bg-amber-100 text-amber-800",
    MENUNGGU_CEK_ADMIN: "border-0 bg-orange-100 text-orange-700",
    LUNAS: "border-0 bg-emerald-100 text-emerald-700",
    BELUM_BAYAR: "border-0 bg-slate-200 text-slate-700",
    DITOLAK: "border-0 bg-rose-100 text-rose-700",
  };
  return map[status] ?? "border-0 bg-slate-200 text-slate-700";
}

export default function AdminMembersPage({ go }: { go: (r: Route) => void }) {
  const { user, setUser } = useAuth();
  const [peserta, setPeserta] = useState<PesertaRow[]>([]);
  const [bayar, setBayar] = useState<BayarRow[]>([]);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<Filter>("ALL");
  const [selected, setSelected] = useState<PesertaRow | null>(null);

  const load = async () => {
    setPeserta(await api.listPeserta());
    setBayar(await api.listPembayaran());
  };

  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => {
    return peserta.filter((p) => {
      const okQ =
        q === "" ||
        p.nama_lengkap.toLowerCase().includes(q.toLowerCase()) ||
        p.email.toLowerCase().includes(q.toLowerCase()) ||
        p.order_id.toLowerCase().includes(q.toLowerCase());
      let okF = true;
      if (filter === "PENDING") okF = p.status_verifikasi === "PENDING";
      else if (filter === "TERVERIFIKASI") okF = p.status_verifikasi === "TERVERIFIKASI";
      else if (filter === "MENUNGGU_CEK_ADMIN") okF = p.status_bayar === "MENUNGGU_CEK_ADMIN";
      else if (filter === "LUNAS") okF = p.status_bayar === "LUNAS";
      else if (filter === "DITOLAK") okF = p.status_bayar === "DITOLAK";
      return okQ && okF;
    });
  }, [peserta, q, filter]);

  const stats = {
    total: peserta.length,
    pending: peserta.filter((p) => p.status_verifikasi === "PENDING").length,
    verified: peserta.filter((p) => p.status_verifikasi === "TERVERIFIKASI").length,
    menunggu: peserta.filter((p) => p.status_bayar === "MENUNGGU_CEK_ADMIN").length,
  };

  const selectedBayar = useMemo(
    () => (selected ? bayar.find((b) => b.user_id === selected.id) ?? null : null),
    [selected, bayar]
  );

  if (!user || user.role !== "admin") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <Card className="max-w-sm rounded-2xl border-slate-200 p-8 text-center shadow-md">
          <p className="font-serif text-lg font-bold">Akses khusus admin</p>
          <p className="mt-1 text-sm text-muted-foreground">Anda tidak memiliki izin.</p>
          <Button className="mt-5 w-full bg-[#0A4A7E] hover:bg-[#083a63]" onClick={() => go({ name: "login" })}>
            Masuk sebagai Admin
          </Button>
        </Card>
      </div>
    );
  }

  const acc = async (id: number) => {
    await api.accPembayaran(id);
    await load();
    const refreshed = await api.listPeserta();
    setSelected(refreshed.find((p) => p.id === selected?.id) ?? null);
    toast.success("Pembayaran disetujui. Member menjadi TERVERIFIKASI.");
  };

  const tolak = async (id: number) => {
    await api.tolakPembayaran(id);
    await load();
    const refreshed = await api.listPeserta();
    setSelected(refreshed.find((p) => p.id === selected?.id) ?? null);
    toast.error("Pembayaran ditolak.");
  };

  const exportCSV = () => {
    const head = ["ID", "Nama", "Email", "No HP", "Program", "Invoice", "Status Bayar", "Verifikasi"];
    const rows = filtered.map((p) => [p.id, p.nama_lengkap, p.email, p.no_hp, p.program_kursus, p.order_id, p.status_bayar, p.status_verifikasi]);
    const csv = [head, ...rows].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "pengecekan-member-enjhine.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Export CSV berhasil.");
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
        <div className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div className="leading-tight">
              <p className="font-serif text-lg font-bold">Pengecekan Member</p>
              <p className="text-xs text-blue-100">Enjhine Online Courses — Admin</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" className="text-white hover:bg-white/10" onClick={() => go({ name: "admin" })}>
              <ArrowLeft className="mr-1 h-4 w-4" /> Dasbor Admin
            </Button>
            <Button
              variant="ghost"
              className="text-white hover:bg-white/10"
              onClick={async () => { await api.logout(); setUser(null); go({ name: "catalog" }); }}
            >
              Keluar
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-6 py-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Member", value: stats.total, icon: Users, tone: "bg-[#0A4A7E]/10 text-[#0A4A7E]" },
            { label: "Menunggu Verifikasi", value: stats.pending, icon: Clock, tone: "bg-amber-50 text-amber-700" },
            { label: "Terverifikasi", value: stats.verified, icon: BadgeCheck, tone: "bg-emerald-50 text-emerald-700" },
            { label: "Perlu Dicek Admin", value: stats.menunggu, icon: AlertTriangle, tone: "bg-orange-50 text-orange-700" },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <Card key={s.label} className="rounded-2xl border-slate-200 shadow-sm">
                <CardContent className="flex items-center gap-4 p-5">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${s.tone}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-serif text-2xl font-bold">{s.value}</p>
                    <p className="text-xs text-muted-foreground">{s.label}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="rounded-2xl border-slate-200 shadow-sm">
          <CardHeader className="border-b border-slate-100">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <CardTitle className="font-serif text-xl">Daftar Pengecekan Member</CardTitle>
                <CardDescription>{filtered.length} member ditampilkan. Klik baris untuk melihat detail lengkap.</CardDescription>
              </div>
              <Button variant="outline" onClick={exportCSV}>
                <Download className="mr-1 h-4 w-4" /> Export CSV
              </Button>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="relative sm:col-span-2">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  className="pl-9"
                  placeholder="Cari nama, email, atau nomor invoice..."
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                />
              </div>
              <Select value={filter} onValueChange={(v) => setFilter(v as Filter)}>
                <SelectTrigger><SelectValue placeholder="Filter status" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">Semua Status</SelectItem>
                  <SelectItem value="PENDING">Verifikasi Pending</SelectItem>
                  <SelectItem value="TERVERIFIKASI">Terverifikasi</SelectItem>
                  <SelectItem value="MENUNGGU_CEK_ADMIN">Menunggu Cek Admin</SelectItem>
                  <SelectItem value="LUNAS">Lunas</SelectItem>
                  <SelectItem value="DITOLAK">Ditolak</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                    {["Member", "Program", "Invoice", "Status Bayar", "Verifikasi", ""].map((h) => (
                      <th key={h} className="whitespace-nowrap px-4 py-3 font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p) => (
                    <tr
                      key={p.id}
                      className="cursor-pointer border-t border-slate-100 transition hover:bg-slate-50"
                      onClick={() => setSelected(p)}
                    >
                      <td className="px-4 py-3">
                        <p className="font-medium text-slate-900">{p.nama_lengkap}</p>
                        <p className="text-xs text-muted-foreground">{p.email}</p>
                      </td>
                      <td className="px-4 py-3 text-slate-600">{p.program_kursus}</td>
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-slate-600">{p.order_id}</td>
                      <td className="px-4 py-3">
                        <Badge className={statusBadge(p.status_bayar)}>{p.status_bayar.replace(/_/g, " ")}</Badge>
                      </td>
                      <td className="px-4 py-3">
                        <Badge className={statusBadge(p.status_verifikasi)}>{p.status_verifikasi}</Badge>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <ChevronRight className="ml-auto h-4 w-4 text-slate-400" />
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-4 py-16 text-center">
                        <p className="font-serif text-base font-bold">Tidak ada member ditemukan</p>
                        <p className="mt-1 text-sm text-muted-foreground">Ubah kata kunci atau filter status.</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>

      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-sm" onClick={() => setSelected(null)}>
          <div
            className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-[#0A4A7E] px-6 py-4 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/25">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div className="leading-tight">
                  <p className="font-serif text-base font-bold">{selected.nama_lengkap}</p>
                  <p className="text-xs text-blue-100">ID Member #{selected.id}</p>
                </div>
              </div>
              <Button variant="ghost" className="text-white hover:bg-white/10" onClick={() => setSelected(null)}>
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-6">
              <div className="flex flex-wrap gap-2">
                <Badge className={statusBadge(selected.status_verifikasi)}>
                  Verifikasi: {selected.status_verifikasi}
                </Badge>
                <Badge className={statusBadge(selected.status_bayar)}>
                  Bayar: {selected.status_bayar.replace(/_/g, " ")}
                </Badge>
              </div>

              <div className="space-y-3 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Data Akun & Kontak</p>
                <p className="flex items-center gap-2 text-sm"><Mail className="h-4 w-4 text-[#0A4A7E]" /> {selected.email}</p>
                <p className="flex items-center gap-2 text-sm"><Phone className="h-4 w-4 text-[#0A4A7E]" /> {selected.no_hp}</p>
                <p className="flex items-start gap-2 text-sm"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0A4A7E]" /> {selected.alamat_lengkap}</p>
                <p className="text-xs text-muted-foreground">Terdaftar: {selected.tanggal_daftar}</p>
              </div>

              <div className="space-y-3 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Profil Peserta</p>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div><p className="text-xs text-muted-foreground">NIK</p><p className="font-medium">{selected.nik}</p></div>
                  <div><p className="text-xs text-muted-foreground">Jenis Kelamin</p><p className="font-medium">{selected.jenis_kelamin}</p></div>
                  <div className="col-span-2"><p className="text-xs text-muted-foreground">Tempat, Tanggal Lahir</p><p className="font-medium">{selected.tempat_tanggal_lahir}</p></div>
                  <div><p className="text-xs text-muted-foreground">Pekerjaan</p><p className="font-medium">{selected.pekerjaan || "-"}</p></div>
                  <div><p className="text-xs text-muted-foreground">Instansi</p><p className="font-medium">{selected.instansi || "-"}</p></div>
                </div>
              </div>

              <div className="space-y-3 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Pilihan Kursus</p>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="col-span-2"><p className="text-xs text-muted-foreground">Program</p><p className="font-medium">{selected.program_kursus}</p></div>
                  <div><p className="text-xs text-muted-foreground">Jadwal Kelas</p><p className="font-medium">{selected.jadwal_kelas}</p></div>
                  <div><p className="text-xs text-muted-foreground">Metode Bayar</p><p className="font-medium">{selected.metode_bayar}</p></div>
                  <div><p className="text-xs text-muted-foreground">Kode Promo</p><p className="font-medium">{selected.kode_promo || "-"}</p></div>
                </div>
              </div>

              <div className="space-y-3 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Tagihan & Konfirmasi</p>
                <p className="flex items-center gap-2 text-sm"><FileText className="h-4 w-4 text-[#0A4A7E]" /> Invoice: <span className="font-mono">{selected.order_id}</span></p>
                {selectedBayar ? (
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div><p className="text-xs text-muted-foreground">Nominal</p><p className="font-medium">{selectedBayar.nominal}</p></div>
                    <div><p className="text-xs text-muted-foreground">Platform</p><p className="font-medium">{selectedBayar.metode}</p></div>
                    <div className="col-span-2"><p className="text-xs text-muted-foreground">Akun Pengirim / ID Transaksi</p><p className="font-medium">{selectedBayar.akun_pengirim_atau_txid || "-"}</p></div>
                    <div className="col-span-2"><p className="text-xs text-muted-foreground">Tanggal Konfirmasi</p><p className="font-medium">{selectedBayar.tanggal_konfirmasi || "-"}</p></div>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">Belum ada data pembayaran.</p>
                )}
              </div>
            </div>

            <div className="flex gap-2 border-t border-slate-200 bg-white p-4">
              <Button
                className="flex-1 bg-emerald-600 hover:bg-emerald-700"
                disabled={!selectedBayar || selectedBayar.status_bayar === "LUNAS"}
                onClick={() => selectedBayar && acc(selectedBayar.id)}
              >
                <CheckCircle2 className="mr-1 h-4 w-4" /> Setujui (ACC)
              </Button>
              <Button
                variant="outline"
                className="flex-1 border-rose-200 text-rose-600 hover:bg-rose-50"
                disabled={!selectedBayar || selectedBayar.status_bayar === "DITOLAK"}
                onClick={() => selectedBayar && tolak(selectedBayar.id)}
              >
                <XCircle className="mr-1 h-4 w-4" /> Tolak
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}