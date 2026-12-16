import { describe, expect, it } from "vitest";
import { oldServiceTarget } from "./old-service-links";

describe("Old single-service addresses", () => {
  it.each([
    ["face-frame-highlights/", { to: "/highlights" }],
    ["blowout/", { to: "/$service", params: { service: "blowouts" } }],
    ["updo", { to: "/$service", params: { service: "blowouts" } }],
    ["brazilian-blowout/", { to: "/$service", params: { service: "keratin-treatment" } }],
    ["effisol-color-remover/", { to: "/$service", params: { service: "color-correction" } }],
    ["inoa-single-process/", { to: "/$service", params: { service: "hair-color" } }],
    ["perm/", { to: "/$service", params: { service: "keratin-treatment" } }],
    ["kerastase/", { to: "/$service", params: { service: "hair-treatments" } }],
    ["extension-removal/", { to: "/$service", params: { service: "hair-extensions" } }],
  ])("sends %s to the page that covers it", (rest, target) => {
    expect(oldServiceTarget(rest)).toEqual(target);
  });

  it.each(["something-else", "", undefined])("falls back to Services for %s", (rest) => {
    expect(oldServiceTarget(rest)).toEqual({ to: "/services" });
  });
});
