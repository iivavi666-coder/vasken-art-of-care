import { describe, expect, it } from "vitest";
import { legacyTeamTarget } from "./legacy-redirects";

describe("old team addresses", () => {
  it("sends an old artist address to that artist's new profile", () => {
    expect(legacyTeamTarget("alinda")).toEqual({ to: "/artists/$slug", params: { slug: "alinda" } });
    expect(legacyTeamTarget("Mauro/")).toEqual({ to: "/artists/$slug", params: { slug: "mauro" } });
  });
  it("sends the founder's old address to the founder page", () => {
    expect(legacyTeamTarget("vasken")).toEqual({ to: "/vasken" });
  });
  it("sends an unknown or missing team address to the team page", () => {
    expect(legacyTeamTarget("someone-else")).toEqual({ to: "/artists" });
    expect(legacyTeamTarget(undefined)).toEqual({ to: "/artists" });
  });
});
