import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { api } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import type { Route } from "@/App";
import { toast } from "sonner";
import {
  GraduationCap, LogOut, Camera, Plus, Trash2, Save, Pencil, X, Check,
  Share2, Play, AtSign, Briefcase, Globe, Link2, User, ArrowLeft,
} from "lucide-react";

interface SocialLink {
  id: string;
  platform: string;
  url: string;
}

const PLATFORMS = [
  { key: "facebook", label: "Facebook", icon: Share2 },
  { key: "instagram", label: "Instagram", icon: Camera },
  { key: "youtube", label: "YouTube", icon: Play },
  { key: "twitter", label: "Twitter / X", icon: AtSign },
  { key: "linkedin", label: "LinkedIn", icon: Briefcase },
  { key: "website", label: "Website", icon: Globe },
  { key: "lainnya", label: "Lainnya", icon: Link2 },
];

const iconFor = (platform: string) => PLATFORMS.find((p) => p.key === platform)?.icon ?? Link2;
const labelFor = (platform: string) => PLATFORMS.find((p) => p.key === platform)?.label ?? "Lainnya";

const seedLinks: SocialLink[] = [
  { id: "s1", platform: "youtube", url: "https://youtube.com/@enjhine" },
  { id: "s2", platform: "instagram", url: "https://instagram.com/enjhine" },
];

const roleLabel: Record<string, string> = {
  admin: "Administrator",
  pengajar: "Pengajar",
  member: "Peserta",
};

export default function ProfileEditor({ go }: { go: (r: Route) => void }) {
  const { user, setUser } = useAuth();
  const [nama, setNama] = useState("");
  const [bio, setBio] = useState("");
  const [keahlian, setKeahlian] = useState("");
  const [avatar, setAvatar] = useState<string>("");
  const [links, setLinks] = useState<SocialLink[]>(seedLinks);
  const [newPlatform, setNewPlatform] = useState("facebook");
  const [newUrl, setNewUrl] = useState("");
  const [editId, setEditId] = useState<string | null>(null);
  const [editUrl, setEditUrl] = useState("");
  const [dirty, setDirty] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (user) {
      setNama(user.nama_lengkap);
      setBio((user as { bio?: string }).bio ?? "Anggota Enjhine Online Courses yang aktif belajar dan berkarya.");
      setKeahlian((user as { keahlian?: string }).keahlian ?? "");
      setAvatar((user as { avatar?: string }).avatar ?? "");
    }
  }, [user]);

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <Card className="max-w-sm rounded-2xl border-slate-200 p-8 text-center shadow-md">
          <p className="font-serif text-lg font-bold">Silakan masuk terlebih dahulu</p>
          <p className="mt-1 text-sm text-muted-foreground">Anda perlu login untuk mengelola profil.</p>
          <Button className="mt-5 w-full bg-[#0A4A7E] hover:bg-[#083a63]" onClick={() => go({ name: "login" })}>
            Masuk
          </Button>
        </Card>
      </div>
    );
  }

  const isPengajar = user.role === "pengajar" || user.role === "admin";
  const backRoute: Route = user.role === "admin"
    ? { name: "admin" }
    : user.role === "pengajar"
    ? { name: "teacher" }
    : { name: "member" };

  const logout = async () => {
    await api.logout();
    setUser(null);
    toast.success("Berhasil keluar.");
    go({ name: "catalog" });
  };

  const onPickAvatar = (files: FileList | null) => {
    const f = files?.[0];
    if (!f) return;
    if (!f.type.startsWith("image")) {
      toast.error("Berkas harus berupa gambar.");
      return;
    }
    setAvatar(URL.createObjectURL(f));
    setDirty(true);
    toast.success("Foto profil diperbarui (belum disimpan).");
  };

  const addLink = () => {
    if (!newUrl.trim()) {
      toast.error("URL wajib diisi.");
      return;
    }
    setLinks((l) => [...l, { id: `s${Date.now()}`, platform: newPlatform, url: newUrl.trim() }]);
    setNewUrl("");
    setDirty(true);
    toast.success("Tautan ditambahkan.");
  };

  const saveEdit = (id: string) => {
    if (!editUrl.trim()) {
      toast.error("URL tidak boleh kosong.");
      return;
    }
    setLinks((l) => l.map((x) => (x.id === id ? { ...x, url: editUrl.trim() } : x)));
    setEditId(null);
    setEditUrl("");
    setDirty(true);
    toast.success("Tautan diperbarui.");
  };

  const removeLink = (id: string) => {
    setLinks((l) => l.filter((x) => x.id !== id));
    setDirty(true);
    toast.success("Tautan dihapus.");
  };

  const simpan = async () => {
    if (!nama.trim()) {
      toast.error("Nama lengkap wajib diisi.");
      return;
    }
    await api.updateProfile({ nama_lengkap: nama, bio, keahlian, avatar });
    setUser({ ...user, nama_lengkap: nama, bio, keahlian, avatar } as never);
    setDirty(false);
    toast.success("Profil berhasil disimpan.");
  };

  const initials = nama.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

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
              <p className="font-serif text-lg font-bold">Profil Saya</p>
              <p className="text-xs text-blue-100">Enjhine Online Courses</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" className="text-white hover:bg-white/10" onClick={() => go(backRoute)}>
              <ArrowLeft className="mr-1 h-4 w-4" /> Kembali
            </Button>
            <Button variant="ghost" className="text-white hover:bg-white/10" onClick={logout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-6 py-8">
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="rounded-2xl border-slate-200 shadow-sm lg:col-span-1">
            <CardContent className="flex flex-col items-center p-6 text-center">
              <div className="relative">
                <Avatar className="h-28 w-28 ring-4 ring-[#0A4A7E]/10">
                  {avatar ? <AvatarImage src={avatar} alt={nama} /> : null}
                  <AvatarFallback className="bg-[#0A4A7E] font-serif text-2xl font-bold text-white">
                    {initials || "EN"}
                  </AvatarFallback>
                </Avatar>
                <button
                  onClick={() => fileRef.current?.click()}
                  className="absolute -bottom-1 -right-1 flex h-9 w-9 items-center justify-center rounded-full bg-[#F97316] text-white shadow-md transition hover:bg-[#ea6a0c]"
                  title="Unggah foto profil"
                >
                  <Camera className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-4 font-serif text-lg font-bold">{nama || "Nama Pengguna"}</p>
              <p className="text-xs text-muted-foreground">{user.email}</p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                <span className="rounded-full bg-[#0A4A7E]/10 px-3 py-1 text-xs font-medium text-[#0A4A7E]">
                  {roleLabel[user.role] ?? "Pengguna"}
                </span>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-800">
                  {user.status_verifikasi === "TERVERIFIKASI" ? "Terverifikasi" : "Pending"}
                </span>
              </div>
              <Button variant="outline" className="mt-4 w-full" onClick={() => fileRef.current?.click()}>
                <Camera className="mr-2 h-4 w-4" /> Ganti Foto Profil
              </Button>
              <p className="mt-2 text-xs text-muted-foreground">JPG atau PNG, maksimal 2 MB.</p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-slate-200 shadow-sm lg:col-span-2">
            <CardHeader className="border-b border-slate-100">
              <CardTitle className="font-serif text-xl">Data Diri & Bio</CardTitle>
              <CardDescription>Perbarui informasi profil Anda.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 p-6">
              <div className="space-y-2">
                <Label>Nama Lengkap</Label>
                <Input value={nama} onChange={(e) => { setNama(e.target.value); setDirty(true); }} placeholder="Nama lengkap" />
              </div>
              <div className="space-y-2">
                <Label>{isPengajar ? "Keahlian" : "Minat Belajar"}</Label>
                <Input
                  value={keahlian}
                  onChange={(e) => { setKeahlian(e.target.value); setDirty(true); }}
                  placeholder={isPengajar ? "Contoh: Web Development, UI/UX" : "Contoh: Desain Grafis, Data Science"}
                />
              </div>
              <div className="space-y-2">
                <Label>Bio</Label>
                <Textarea
                  value={bio}
                  onChange={(e) => { setBio(e.target.value); setDirty(true); }}
                  rows={5}
                  placeholder="Ceritakan tentang diri Anda..."
                />
                <p className="text-xs text-muted-foreground">{bio.length} karakter</p>
              </div>
              <div className="flex items-center justify-between gap-3 pt-1">
                <p className="text-xs text-muted-foreground">
                  {dirty ? "Ada perubahan yang belum disimpan." : "Semua perubahan tersimpan."}
                </p>
                <Button className="bg-[#0A4A7E] hover:bg-[#083a63]" onClick={simpan} disabled={!dirty}>
                  <Save className="mr-2 h-4 w-4" /> Simpan Perubahan
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="rounded-2xl border-slate-200 shadow-sm">
          <CardHeader className="border-b border-slate-100">
            <CardTitle className="font-serif text-xl">Tautan Media Sosial & Lainnya</CardTitle>
            <CardDescription>Tambah, edit, atau hapus tautan yang tampil di profil Anda.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5 p-6">
            <div className="grid gap-3 rounded-2xl border border-slate-200 bg-slate-50/60 p-4 sm:grid-cols-[minmax(0,180px)_1fr_auto]">
              <div className="space-y-2">
                <Label>Platform</Label>
                <select
                  value={newPlatform}
                  onChange={(e) => setNewPlatform(e.target.value)}
                  className="h-9 w-full rounded-md border border-slate-200 bg-white px-3 text-sm outline-none focus:border-[#0A4A7E] focus:ring-2 focus:ring-[#0A4A7E]/20"
                >
                  {PLATFORMS.map((p) => (
                    <option key={p.key} value={p.key}>{p.label}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label>URL</Label>
                <Input value={newUrl} onChange={(e) => setNewUrl(e.target.value)} placeholder="https://..." />
              </div>
              <div className="flex items-end">
                <Button className="w-full bg-[#0A4A7E] hover:bg-[#083a63]" onClick={addLink}>
                  <Plus className="mr-1 h-4 w-4" /> Tambah
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              {links.length === 0 && (
                <p className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-muted-foreground">
                  Belum ada tautan. Tambahkan media sosial Anda di atas.
                </p>
              )}
              {links.map((l) => {
                const Icon = iconFor(l.platform);
                const editing = editId === l.id;
                return (
                  <div key={l.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition hover:shadow-md">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0A4A7E]/10 text-[#0A4A7E]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium">{labelFor(l.platform)}</p>
                      {editing ? (
                        <Input className="mt-1 h-8" value={editUrl} onChange={(e) => setEditUrl(e.target.value)} autoFocus />
                      ) : (
                        <a href={l.url} target="_blank" rel="noreferrer" className="block truncate text-xs text-[#0A4A7E] hover:underline">
                          {l.url}
                        </a>
                      )}
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      {editing ? (
                        <>
                          <Button size="icon" variant="ghost" className="h-8 w-8 text-emerald-600" onClick={() => saveEdit(l.id)}>
                            <Check className="h-4 w-4" />
                          </Button>
                          <Button size="icon" variant="ghost" className="h-8 w-8 text-slate-500" onClick={() => { setEditId(null); setEditUrl(""); }}>
                            <X className="h-4 w-4" />
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-8 w-8 text-slate-500 hover:text-[#0A4A7E]"
                            onClick={() => { setEditId(l.id); setEditUrl(l.url); }}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-8 w-8 text-slate-400 hover:text-rose-600"
                            onClick={() => removeLink(l.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </main>

      <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => onPickAvatar(e.target.files)} />
    </div>
  );
}