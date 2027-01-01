import { describe, expect, it } from "vitest";
import { finderEnquiry, finderInstructions, finderRequestSchema, readPicks, type FinderRequest } from "./service-finder";
import { ALL_SERVICES, findServicePage, pageForService, servicesNamedIn } from "./service-pages";

const asked: FinderRequest = { goal: "Brighter or blonder", hair: "Colored", upkeep: "As little as possible", note: "" };
const reply = (...services: string[]) => JSON.stringify({ picks: services.map((service) => ({ service, reason: "It fits." })) });

describe("Service finder", () => {
  it("only ever suggests services from the salon's menu, each once and three at most", () => {
    expect(readPicks(reply("Half Balayage", "Scalp Tattoo", "Half Balayage", "Lowlights", "Blowout", "Perm")).map((p) => p.service)).toEqual([
      "Half Balayage", "Lowlights", "Blowout",
    ]);
    expect(() => readPicks("not json")).toThrow();
  });

  it("needs a goal from the list and a short note", () => {
    expect(finderRequestSchema.safeParse(asked).success).toBe(true);
    expect(finderRequestSchema.safeParse({ ...asked, goal: undefined }).error?.issues[0]?.message).toBe("Please choose what you would like.");
    expect(finderRequestSchema.safeParse({ ...asked, note: "a".repeat(301) }).success).toBe(false);
  });

  it("leaves health questions to the salon's team", () => {
    expect(finderInstructions()).toContain("return an empty list so the salon's team can answer");
  });

  it("passes the visitor's answers and suggestions to the enquiry form", () => {
    expect(finderEnquiry(asked, [{ service: "Half Balayage", reason: "It fits." }])).toBe(
      "From the service finder:\nWhat I want: Brighter or blonder\nMy hair now: Colored\nUpkeep: As little as possible\nSuggested on the website: Half Balayage\n\n",
    );
  });
});

describe("Links from AI answers to service pages", () => {
  it("has a page for every service on the menu", () => {
    for (const service of ALL_SERVICES) {
      const slug = pageForService(service.name);
      expect(slug === "highlights" || findServicePage(slug) !== undefined, service.name).toBe(true);
    }
  });

  it("reads the longest menu name, in the order mentioned", () => {
    expect(servicesNamedIn("A Brazilian Blowout smooths; a women’s precision cut reshapes. Permanent is not a service.")).toEqual([
      { name: "Brazilian Blowout", slug: "keratin-treatment" },
      { name: "Women's Precision Cut", slug: "haircuts" },
    ]);
  });
});
