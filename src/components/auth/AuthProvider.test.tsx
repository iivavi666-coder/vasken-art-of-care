import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { AuthChangeEvent, Session, User } from "@supabase/supabase-js";
import { AuthProvider, useAuth } from "./AuthProvider";

const mocks = vi.hoisted(() => ({
  getUser: vi.fn(),
  listener: undefined as ((event: AuthChangeEvent, session: Session | null) => void) | undefined,
  router: { invalidate: vi.fn(), navigate: vi.fn() },
  cache: { invalidateQueries: vi.fn(), cancelQueries: vi.fn(), clear: vi.fn() },
}));
vi.mock("@tanstack/react-router", () => ({ useRouter: () => mocks.router }));
vi.mock("@tanstack/react-query", () => ({ useQueryClient: () => mocks.cache }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { auth: {
  getUser: mocks.getUser,
  onAuthStateChange: (callback: typeof mocks.listener) => { mocks.listener = callback; return { data: { subscription: { unsubscribe: vi.fn() } } }; },
} } }));
const user: User = { id: "recovery-user", app_metadata: {}, user_metadata: {}, aud: "authenticated", created_at: "2026-01-01T00:00:00Z" };
function Probe() { const auth = useAuth(); return <p>{auth.loading ? "loading" : auth.recovery ? "recovery" : "not-recovery"}</p>; }

describe("Recovery session state", () => {
  beforeEach(() => { sessionStorage.clear(); vi.clearAllMocks(); });
  afterEach(cleanup);
  it("restores recovery after a refresh only for the same validated user", async () => {
    sessionStorage.setItem("vasken-recovery-user", user.id);
    mocks.getUser.mockResolvedValue({ data: { user } });
    render(<AuthProvider><Probe /></AuthProvider>);
    await waitFor(() => expect(screen.getByText("recovery")).toBeInTheDocument());
    act(() => mocks.listener?.("SIGNED_OUT", null));
    expect(sessionStorage.getItem("vasken-recovery-user")).toBeNull();
    expect(screen.getByText("not-recovery")).toBeInTheDocument();
  });
  it("does not restore another account's recovery marker", async () => {
    sessionStorage.setItem("vasken-recovery-user", "different-user");
    mocks.getUser.mockResolvedValue({ data: { user } });
    render(<AuthProvider><Probe /></AuthProvider>);
    await waitFor(() => expect(screen.getByText("not-recovery")).toBeInTheDocument());
  });
});