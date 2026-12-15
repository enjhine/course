import { lazy, Suspense, useState } from "react";
import { AuthProvider, useAuth } from "@/lib/auth";
import { Toaster } from "@/components/ui/sonner";
import AdsenseHead from "@/components/AdsenseHead";
import CatalogPage from "@/components/CatalogPage";
import LoginPage from "@/components/LoginPage";
import RegisterPage from "@/components/RegisterPage";
import MemberDashboard from "@/components/MemberDashboard";
import AdminDashboard from "@/components/AdminDashboard";
import CertificatePage from "@/components/CertificatePage";

const CourseModulesPage = lazy(() => import("@/components/CourseModulesPage"));
const MaterialsPage = lazy(() => import("@/components/MaterialsPage"));

export type Route =
  | { name: "catalog" }
  | { name: "login" }
  | { name: "register"; program?: string }
  | { name: "member"; tab?: "beranda" | "gratis" | "premium" | "pembayaran" | "profil" }
  | { name: "admin" }
  | { name: "certificate" }
  | { name: "modules" }
  | { name: "materials" };

function Shell() {
  const { ready } = useAuth();
  const [route, setRoute] = useState<Route>({ name: "catalog" });

  const go = (r: Route) => {
    setRoute(r);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#0A4A7E]/20 border-t-[#0A4A7E]" />
          <p className="text-sm text-muted-foreground">Memuat enjhine.xyz...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div
        role="alert"
        className="sticky top-0 z-[60] bg-amber-100 px-4 py-2 text-center text-xs font-medium text-amber-950 sm:text-sm"
      >
        Mode demo statis: data hanya tersimpan di browser ini. Jangan masukkan NIK, password nyata, atau data pembayaran.
      </div>
      <AdsenseHead />
      {route.name === "catalog" && <CatalogPage go={go} />}
      {route.name === "login" && <LoginPage go={go} />}
      {route.name === "register" && <RegisterPage go={go} program={route.program} />}
      {route.name === "member" && <MemberDashboard go={go} initialTab={route.tab} />}
      {route.name === "admin" && <AdminDashboard go={go} />}
      {route.name === "certificate" && <CertificatePage go={go} />}
      {route.name === "modules" && (
        <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-600">Memuat modul kursus...</div>}>
          <CourseModulesPage go={go} />
        </Suspense>
      )}
      {route.name === "materials" && (
        <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-600">Memuat bahan ajar...</div>}>
          <MaterialsPage go={go} />
        </Suspense>
      )}
      <Toaster position="top-right" richColors />
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Shell />
    </AuthProvider>
  );
}