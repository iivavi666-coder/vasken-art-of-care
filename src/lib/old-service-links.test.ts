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
    ["express-keratin-blowout/", { to: "/$service", params: { service: "keratin-treatment" } }],
    ["female-hair-cut/", { to: "/$service", params: { service: "haircuts" } }],
    ["male-hair-cut/", { to: "/$service", params: { service: "haircuts" } }],
    ["childrens-hair-cut/", { to: "/$service", params: { service: "haircuts" } }],
    ["bang-trim/", { to: "/$service", params: { service: "haircuts" } }],
    ["extensions/", { to: "/$service", params: { service: "hair-extensions" } }],
    ["treatments/", { to: "/$service", params: { service: "hair-treatments" } }],
    ["blowdry/", { to: "/$service", params: { service: "blowouts" } }],
    ["mens-color/", { to: "/$service", params: { service: "hair-color" } }],
    ["hair-line-color/", { to: "/$service", params: { service: "hair-color" } }],
    ["color-balance/", { to: "/$service", params: { service: "color-correction" } }],
  ])("sends %s to the page that covers it", (rest, target) => {
    expect(oldServiceTarget(rest)).toEqual(target);
  });

  it.each(["something-else", "", undefined])("falls back to Services for %s", (rest) => {
    expect(oldServiceTarget(rest)).toEqual({ to: "/services" });
  });
});
