import { supabase } from "@/integrations/supabase/client";

export async function registerAccount(email: string, password: string, origin: string) {
  const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: origin } });
  if (error) throw error;
  return data.session ? "signed-in" : "confirm-email";
}

export async function signInAccount(email: string, password: string) {
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
}

export async function requestPasswordReset(email: string, origin: string) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/reset-password` });
  if (error) throw error;
}

export async function resetPassword(password: string) {
  const { error } = await supabase.auth.updateUser({ password });
  if (error) throw error;
}

export async function signOutAccount(cache: { cancelQueries: () => Promise<unknown>; clear: () => void }, navigate: () => Promise<unknown>) {
  await cache.cancelQueries();
  cache.clear();
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
  await navigate();
}