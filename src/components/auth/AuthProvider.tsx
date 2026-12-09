import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useRouter } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { signOutAccount } from "@/lib/auth-actions";

type AuthState = { user: User | null; loading: boolean; recovery: boolean; signOut: () => Promise<void> };
const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [recovery, setRecovery] = useState(false);

  useEffect(() => {
    let active = true;
    let identityChanged = false;
    setRecovery(new URLSearchParams(window.location.hash.slice(1)).get("type") === "recovery");
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY") {
        if (session?.user) sessionStorage.setItem("vasken-recovery-user", session.user.id);
        setRecovery(true); setUser(session?.user ?? null); setLoading(false); return;
      }
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      identityChanged = true;
      setUser(session?.user ?? null);
      setLoading(false);
      if (event === "SIGNED_OUT") { setRecovery(false); sessionStorage.removeItem("vasken-recovery-user"); }
      void router.invalidate();
      if (event !== "SIGNED_OUT") void queryClient.invalidateQueries();
    });
    void supabase.auth.getUser().then(({ data }) => {
      if (active && !identityChanged) {
        setUser(data.user);
        if (data.user && sessionStorage.getItem("vasken-recovery-user") === data.user.id) setRecovery(true);
        setLoading(false);
      }
    }).catch(() => { if (active && !identityChanged) { setUser(null); setLoading(false); } });
    return () => { active = false; subscription.unsubscribe(); };
  }, [router, queryClient]);

  const signOut = async () => {
    await signOutAccount(queryClient, () => router.navigate({ to: "/auth", replace: true }));
  };

  return <AuthContext.Provider value={{ user, loading, recovery, signOut }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error("AuthProvider is required");
  return auth;
}