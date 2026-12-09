import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, LogOut, LoaderCircle } from "lucide-react";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { lovable } from "@/integrations/lovable";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArtMotion } from "@/components/site/ArtMotion";
import { PasswordField } from "@/components/auth/PasswordField";
import { useAuth } from "@/components/auth/AuthProvider";
import { registerAccount, requestPasswordReset, signInAccount } from "@/lib/auth-actions";

export const Route = createFileRoute("/auth")({
  staticData: { sitemap: false },
  head: () => ({ meta: [
    { title: "Sign In & Create an Account | Vasken Salon" },
    { name: "description", content: "Sign in or create your Vasken Salon account with email, Google or Lovable." },
    { property: "og:title", content: "Your Account — Vasken Salon" },
    { property: "og:description", content: "Secure sign-in and registration for Vasken Salon." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: AuthPage,
});

function GoogleMark() {
  return <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="size-[18px]">
    <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
    <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
  </svg>;
}

function AuthPage() {
  const { user, loading, signOut } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup" | "forgot">("signin");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const changeMode = (next: typeof mode) => { setMode(next); setError(null); setNotice(null); };
  const handleSocial = async (provider: "google" | "lovable") => {
    setBusy(true); setError(null); setNotice(null);
    try {
      const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: `${window.location.origin}/auth` });
      if (result.error) throw result.error;
      if (!result.redirected) {
        const { data, error: sessionError } = await supabase.auth.getUser();
        if (sessionError) throw sessionError;
        if (!data.user) throw new Error("Sign-in could not be completed. Please try again.");
      }
    } catch (e) { setError(e instanceof Error ? e.message : "Sign-in could not be completed. Please try again."); }
    finally { setBusy(false); }
  };

  return <>
    <section className="art-layer relative overflow-hidden bg-ink px-6 pb-12 pt-36 md:pt-44">
      <ArtMotion />
      <div className="mx-auto max-w-5xl text-center">
        <p className="eyebrow text-cream-dim">Vasken Salon · White Plains</p>
        <h1 className="display-lg mt-6">{user ? "Your account." : mode === "forgot" ? "Reset password." : "Welcome."}</h1>
      </div>
    </section>
    <section className="bg-ink px-6 pb-24 pt-10">
      <div className="mx-auto max-w-md">
        {loading ? <p role="status" className="flex items-center justify-center gap-3"><LoaderCircle className="size-5 animate-spin" />Checking your account…</p> : user ? <div className="space-y-8">
          <p role="status" className="text-center text-xl">You’re signed in.</p>
          <p className="break-all text-center text-cream-dim">{user.email}</p>
          {error && <p role="alert">{error}</p>}
          <Button asChild className="h-12 w-full rounded-none"><Link to="/">Return to the salon<ArrowUpRight /></Link></Button>
          <Button variant="outline" className="h-12 w-full rounded-none" disabled={busy} onClick={async () => {
            setBusy(true); setError(null);
            try { await signOut(); } catch (e) { setError(e instanceof Error ? e.message : "Please try signing out again."); }
            finally { setBusy(false); }
          }}><LogOut />Sign out</Button>
        </div> : <>
          {mode !== "forgot" && <div role="tablist" aria-label="Account access" className="mb-8 grid grid-cols-2 border-b border-input">
            <Button role="tab" aria-selected={mode === "signin"} variant="ghost" disabled={busy} onClick={() => changeMode("signin")} className={`h-12 rounded-none ${mode === "signin" ? "border-b-2 border-primary" : "text-cream-dim"}`}>Sign in</Button>
            <Button role="tab" aria-selected={mode === "signup"} variant="ghost" disabled={busy} onClick={() => changeMode("signup")} className={`h-12 rounded-none ${mode === "signup" ? "border-b-2 border-primary" : "text-cream-dim"}`}>Create account</Button>
          </div>}
          {notice ? <div className="space-y-6"><p role="status" className="text-center">{notice}</p><Button variant="outline" className="h-12 w-full rounded-none" onClick={() => changeMode("signin")}>Back to sign in</Button></div> : <>
            {mode !== "forgot" && <><div className="space-y-3">
              <Button variant="outline" className="google-sign-in h-12 w-full rounded-none" disabled={busy} onClick={() => void handleSocial("google")}><GoogleMark />Continue with Google</Button>
              <Button variant="outline" className="h-12 w-full rounded-none" disabled={busy} onClick={() => void handleSocial("lovable")}><LovableMark className="size-[18px]" />Continue with Lovable</Button>
            </div><div className="my-7 flex items-center gap-4 text-sm text-cream-dim"><span className="h-px flex-1 bg-input" />or with email<span className="h-px flex-1 bg-input" /></div></>}
            <form className="space-y-6" onSubmit={async event => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              const email = String(data.get("email") ?? "").trim();
              const password = String(data.get("password") ?? "");
              setBusy(true); setError(null);
              try {
                if (mode === "forgot") { await requestPasswordReset(email, window.location.origin); setNotice("If an account exists for this email, you’ll receive a password-reset link. Please check your inbox and spam folder."); }
                else if (mode === "signup") {
                  const result = await registerAccount(email, password, window.location.origin);
                  if (result === "confirm-email") setNotice("Check your email to confirm your account, then return here to sign in. If you already have an account, sign in instead.");
                } else { await signInAccount(email, password); }
              } catch (e) { setError(e instanceof Error ? e.message : "Please try again."); }
              finally { setBusy(false); }
            }}>
              <div><label htmlFor="auth-email" className="eyebrow">Email address</label><Input id="auth-email" name="email" type="email" autoComplete="email" required maxLength={255} className="mt-3 h-12 rounded-none" /></div>
              {mode !== "forgot" && <PasswordField id="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} {...(mode === "signup" ? { minLength: 8 } : {})} />}
              {mode === "signup" && <p className="text-sm text-cream-dim">At least 8 characters. Confirm your email to activate your account.</p>}
              {error && <p role="alert">{error}</p>}
              <Button type="submit" className="h-12 w-full rounded-none" disabled={busy}>{busy ? <><LoaderCircle className="animate-spin" />Please wait…</> : mode === "signup" ? "Create account" : mode === "forgot" ? "Send reset link" : "Sign in"}</Button>
            </form>
            <div className="mt-4 text-center"><Button variant="link" className="text-cream-dim" disabled={busy} onClick={() => changeMode(mode === "forgot" ? "signin" : "forgot")}>{mode === "forgot" ? "Back to sign in" : "Forgot password?"}</Button></div>
          </>}
        </>}
      </div>
    </section>
  </>;
}