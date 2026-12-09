import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PasswordField } from "@/components/auth/PasswordField";
import { useAuth } from "@/components/auth/AuthProvider";
import { resetPassword } from "@/lib/auth-actions";

export const Route = createFileRoute("/reset-password")({
  staticData: { sitemap: false },
  head: () => ({ meta: [
    { title: "Reset Your Password | Vasken Salon" },
    { name: "description", content: "Choose a new password for your Vasken Salon account." },
    { property: "og:title", content: "Reset Your Password — Vasken Salon" },
    { property: "og:description", content: "Securely reset your Vasken Salon account password." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const { user, loading, recovery, signOut } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  return <section className="min-h-[75vh] bg-ink px-6 pb-24 pt-36 md:pt-44">
    <div className="mx-auto max-w-md">
      <p className="eyebrow text-cream-dim">Vasken Salon</p>
      <h1 className="mt-6 font-display text-3xl uppercase leading-tight">New password.</h1>
      {loading ? <p role="status" className="mt-8">Checking your reset link…</p> : saved ? <p role="status" className="mt-8">Your password has been updated. Please sign in with your new password.</p> : user && recovery ? <form className="mt-10 space-y-6" onSubmit={async event => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const password = String(data.get("new-password") ?? "");
        if (password !== data.get("confirm-password")) { setError("The passwords do not match."); return; }
        setBusy(true); setError(null);
        try { await resetPassword(password); setSaved(true); await signOut(); }
        catch (e) { setError(e instanceof Error ? e.message : "Your password could not be updated. Please try again."); }
        finally { setBusy(false); }
      }}>
        <PasswordField id="new-password" label="New password" autoComplete="new-password" minLength={8} />
        <PasswordField id="confirm-password" label="Confirm password" autoComplete="new-password" minLength={8} />
        <p className="text-sm text-cream-dim">At least 8 characters.</p>
        {error && <p role="alert">{error}</p>}
        <Button type="submit" disabled={busy} className="h-12 w-full rounded-none">{busy ? "Updating…" : "Update password"}</Button>
      </form> : <p role="status" className="mt-8">This reset link is missing or has expired. Request a new link from the sign-in page.</p>}
      <Button asChild variant="link" className="mt-6 px-0 text-cream"><Link to="/auth">Back to sign in</Link></Button>
    </div>
  </section>;
}