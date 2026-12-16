import { describe, expect, it } from "vitest";
import { COLOR_SERVICES, HAIR_SERVICES, HIGHLIGHT_SERVICES, TREATMENT_SERVICES } from "./salon";
import { SEARCH_TAGS, SERVICE_PAGES, artistsFor, findServicePage, servicesFor } from "./service-pages";

describe("Service search pages", () => {
  it("gives every service on the salon menu a search page", () => {
    const shown = new Set([
      ...HIGHLIGHT_SERVICES.map((s) => s.name),
      ...SERVICE_PAGES.flatMap((page) => servicesFor(page).map((s) => s.name)),
    ]);
    const menu = [...COLOR_SERVICES, ...HAIR_SERVICES, ...TREATMENT_SERVICES].map((s) => s.name);
    expect(menu.filter((name) => !shown.has(name))).toEqual([]);
  });

  it("lists only services that exist on the salon menu", () => {
    for (const page of SERVICE_PAGES) {
      expect(servicesFor(page).map((s) => s.name)).toEqual(page.services);
    }
  });

  it("keeps each page's address, title and description unique and never quotes a price in copy", () => {
    for (const key of ["slug", "title", "description", "h1", "tag"] as const) {
      expect(new Set(SERVICE_PAGES.map((page) => page[key])).size).toBe(SERVICE_PAGES.length);
    }
    for (const page of SERVICE_PAGES) {
      expect(page.description.length).toBeLessThanOrEqual(160);
      expect([page.description, ...page.paragraphs].join(" ")).not.toMatch(/\$\d/);
    }
  });

  it("keeps the official keratin starting price and names Lisa for keratin", () => {
    const keratin = findServicePage("keratin-treatment");
    if (!keratin) throw new Error("Keratin page missing");
    expect(servicesFor(keratin)[0]).toMatchObject({ name: "Keratin Treatment", startingPrice: 350 });
    expect(artistsFor(keratin).map((a) => a.name)).toEqual(["Lisa"]);
  });

  it("has no page for an unknown address", () => {
    expect(findServicePage("nail-art")).toBeUndefined();
    expect(findServicePage(undefined)).toBeUndefined();
  });

  it("points every popular-search hashtag at an existing page without repeating a service tag", () => {
    const tags = [...SERVICE_PAGES.map((page) => page.tag), "Highlights", ...SEARCH_TAGS.map((t) => t.tag)];
    expect(new Set(tags.map((tag) => tag.toLowerCase())).size).toBe(tags.length);
    for (const item of SEARCH_TAGS) {
      if ("service" in item) expect(findServicePage(item.service)?.slug).toBe(item.service);
    }
  });
});
