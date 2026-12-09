import { beforeEach, describe, expect, it, vi } from "vitest";
import type { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { registerAccount, requestPasswordReset, resetPassword, signInAccount, signOutAccount } from "./auth-actions";

vi.mock("@/integrations/supabase/client", () => ({ supabase: { auth: { signUp: vi.fn(), signInWithPassword: vi.fn(), resetPasswordForEmail: vi.fn(), updateUser: vi.fn(), signOut: vi.fn() } } }));
const user: User = { id: "test-user", app_metadata: {}, user_metadata: {}, aud: "authenticated", created_at: "2026-01-01T00:00:00Z" };
const session: Session = { user, access_token: "test-token", refresh_token: "test-refresh", expires_in: 3600, token_type: "bearer" };

describe("Account actions", () => {
  beforeEach(() => vi.clearAllMocks());
  it("requires email confirmation rather than treating a sessionless signup as signed in", async () => {
    vi.mocked(supabase.auth.signUp).mockResolvedValue({ data: { user: null, session: null }, error: null });
    expect(await registerAccount("client@example.com", "sample-password", "https://vaskensalon.com")).toBe("confirm-email");
    expect(supabase.auth.signUp).toHaveBeenCalledWith({ email: "client@example.com", password: "sample-password", options: { emailRedirectTo: "https://vaskensalon.com" } });
    expect(supabase.auth.signInWithPassword).not.toHaveBeenCalled();
  });
  it("uses the supplied email for password sign-in", async () => {
    vi.mocked(supabase.auth.signInWithPassword).mockResolvedValue({ data: { user, session }, error: null });
    await signInAccount("client@example.com", "sample-password");
    expect(supabase.auth.signInWithPassword).toHaveBeenCalledWith({ email: "client@example.com", password: "sample-password" });
  });
  it("sends reset links to the public recovery page on the current origin", async () => {
    vi.mocked(supabase.auth.resetPasswordForEmail).mockResolvedValue({ data: {}, error: null });
    await requestPasswordReset("client@example.com", "https://vaskensalon.com");
    expect(supabase.auth.resetPasswordForEmail).toHaveBeenCalledWith("client@example.com", { redirectTo: "https://vaskensalon.com/reset-password" });
  });
  it("updates a recovery password without requiring a current password", async () => {
    vi.mocked(supabase.auth.updateUser).mockResolvedValue({ data: { user }, error: null });
    await resetPassword("new-sample-password");
    expect(supabase.auth.updateUser).toHaveBeenCalledWith({ password: "new-sample-password" });
  });
  it("stops requests and clears cache before ending the session and navigating", async () => {
    const order: string[] = [];
    vi.mocked(supabase.auth.signOut).mockImplementation(async () => { order.push("sign-out"); return { error: null }; });
    await signOutAccount({ cancelQueries: async () => { order.push("cancel"); }, clear: () => { order.push("clear"); } }, async () => { order.push("navigate"); });
    expect(order).toEqual(["cancel", "clear", "sign-out", "navigate"]);
  });
});