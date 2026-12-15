import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import AdSlot from "@/components/AdSlot";
import { api } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import type { Route } from "@/App";
import { toast } from "sonner";
import { GraduationCap, ArrowLeft, LogIn, ShieldCheck } from "lucide-react";

export default function LoginPage({ go }: { go: (r: Route) => void }) {
  const { setUser } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Email dan password wajib diisi.");
      return;
    }
    setBusy(true);
    try {
      const u = await api.login(email.trim(), password);
      setUser(u);
      toast.success(`Selamat datang, ${u.nama_lengkap}!`);
      go({ name: u.role === "admin" ? "admin" : "member" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Login gagal.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="relative overflow-hidden bg-[#0A4A7E] text-white">
        <div className="absolute -top-20 right-0 h-56 w-56 rotate-12 bg-[#0d5c9c]" />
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

      <main className="mx-auto grid max-w-6xl gap-8 px-6 py-12 lg:grid-cols-5">
        <Card className="rounded-2xl border-slate-200 shadow-md lg:col-span-3">
          <CardHeader>
            <CardTitle className="font-serif text-2xl">Masuk ke Akun Anda</CardTitle>
            <CardDescription>Gunakan email dan password yang terdaftar.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={submit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nama@email.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
              </div>
              <Button type="submit" disabled={busy} className="w-full bg-[#0A4A7E] hover:bg-[#083a63]">
                <LogIn className="mr-2 h-4 w-4" /> {busy ? "Memproses..." : "Masuk"}
              </Button>
            </form>
            <p className="mt-5 text-center text-sm text-muted-foreground">
              Belum punya akun?{" "}
              <button className="font-medium text-[#0A4A7E] hover:underline" onClick={() => go({ name: "register" })}>
                Daftar sekarang
              </button>
            </p>
          </CardContent>
        </Card>

        <div className="space-y-6 lg:col-span-2">
          <Card className="rounded-2xl border-slate-200 bg-[#0A4A7E] text-white shadow-md">
            <CardContent className="space-y-3 p-6">
              <ShieldCheck className="h-8 w-8 text-amber-300" />
              <p className="font-serif text-lg font-bold">Keamanan Terjamin</p>
              <p className="text-sm text-blue-100">
                Password disimpan dengan PBKDF2-SHA256 (100.000 iterasi) dan sesi dilindungi
                cookie HttpOnly bertanda tangan HMAC-SHA256.
              </p>
            </CardContent>
          </Card>
          <AdSlot slot="1234567890" />
        </div>
      </main>
    </div>
  );
}