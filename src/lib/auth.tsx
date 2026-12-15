import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { api, type UserRow } from "@/lib/store";

interface AuthCtx {
  user: UserRow | null;
  setUser: (u: UserRow | null) => void;
  refresh: () => Promise<void>;
  ready: boolean;
}

const Ctx = createContext<AuthCtx>({
  user: null,
  setUser: () => {},
  refresh: async () => {},
  ready: false,
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserRow | null>(null);
  const [ready, setReady] = useState(false);

  const refresh = async () => {
    const me = await api.me();
    setUser(me);
  };

  useEffect(() => {
    let active = true;
    void refresh()
      .catch((error: unknown) => {
        console.error("Gagal memuat sesi pengguna.", error);
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setReady(true);
      });
    return () => {
      active = false;
    };
  }, []);

  return <Ctx.Provider value={{ user, setUser, refresh, ready }}>{children}</Ctx.Provider>;
}

export function useAuth() {
  return useContext(Ctx);
}