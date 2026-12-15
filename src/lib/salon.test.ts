import { describe, expect, it } from "vitest";
import {
  salonStatus,
  GIFT_URL,
  POLICY_RULES,
  ARTISTS,
  PRODUCT_LINES,
  TREATMENT_SERVICES,
  HAIR_SERVICES,
  CONTACT_EMAIL,
  CONTACT_FORM_URL,
  SOCIAL,
  SOCIAL_LINKS,
  COLOR_SERVICES,
  HIGHLIGHT_SERVICES,
} from "./salon";

// Local Date constructor: (year, monthIndex, day, hour, minute). Nov 2026: 9 = Mon, 10 = Tue, 11 = Wed, 15 = Sun.
describe("salon opening hours", () => {
  it("is closed all day on Monday", () => {
    expect(salonStatus(new Date(2026, 10, 9, 12, 0)).open).toBe(false);
  });
  it("closes at 5 pm on Tuesday", () => {
    expect(salonStatus(new Date(2026, 10, 10, 16, 59)).open).toBe(true);
    expect(salonStatus(new Date(2026, 10, 10, 17, 0)).open).toBe(false);
  });
  it("stays open until 8 pm on Wednesday", () => {
    expect(salonStatus(new Date(2026, 10, 11, 19, 30)).text).toBe("Open until 8 pm");
  });
  it("opens at 10 am on Sunday", () => {
    expect(salonStatus(new Date(2026, 10, 15, 9, 30)).text).toBe("Opens at 10 am");
    expect(salonStatus(new Date(2026, 10, 15, 10, 0)).open).toBe(true);
  });
});

describe("salon services and official links", () => {
  it("delivers enquiries to the owner's requested address", () => {
    expect(CONTACT_EMAIL).toBe("info@vaskendemirjian.com");
    expect(CONTACT_FORM_URL).toBe("https://formsubmit.co/info@vaskendemirjian.com");
  });
  it.each([
    ["Keratin Treatment", 350],
    ["Express Keratin Treatment", 150],
    ["Chronologiste Treatment", 75],
    ["Kérastase Discipline Treatment", 150],
    ["Fusio-Dose Treatment", 3],
    ["Kérastase Delux Treatment", 45],
    ["Kérastase Masque", 30],
    ["Scalp Treatment", 85],
  ])("preserves the official %s starting price", (name, price) => {
    expect(TREATMENT_SERVICES.find((s) => s.name === name)?.startingPrice).toBe(price);
  });
  it("lists Express Keratin once, with its $150 treatment price", () => {
    const entries = [...HAIR_SERVICES, ...TREATMENT_SERVICES].filter((service) =>
      /express keratin/i.test(service.name),
    );
    expect(entries).toHaveLength(1);
    expect(entries[0]?.startingPrice).toBe(150);
  });
  it("shows the six lightening services from the color menu on the Highlights page", () => {
    expect(HIGHLIGHT_SERVICES.map((s) => s.name)).toEqual([
      "Full Highlights",
      "Half Highlights",
      "Face Frame Highlights",
      "Full Balayage",
      "Half Balayage",
      "Lowlights",
    ]);
    expect(HIGHLIGHT_SERVICES.every((s) => COLOR_SERVICES.includes(s))).toBe(true);
  });
  it("links to the salon Instagram account", () => {
    expect(SOCIAL.instagram).toBe("https://www.instagram.com/vaskensalon/");
  });
  it("uses the requested official gift ordering page", () => {
    expect(GIFT_URL).toBe("https://na0.meevo.com/EgiftApp/order?tenantId=103139");
  });
  it("includes all six non-founder artists", () => {
    expect(ARTISTS.map((a) => a.slug)).toEqual([
      "alinda",
      "arta",
      "aysen",
      "lisa",
      "mauro",
      "unal",
    ]);
  });
  it("includes all four product houses", () => {
    expect(PRODUCT_LINES.map((p) => p.slug)).toEqual(["loreal", "kerastase", "oribe", "k18"]);
  });
  it("requires 24 hours cancellation notice", () => {
    expect(POLICY_RULES.cancellationHours).toBe(24);
  });
  it("charges 50 percent for late cancellation or no-show", () => {
    expect(POLICY_RULES.cancellationPercent).toBe(50);
  });
  it("accepts adjustment inquiries within two weeks", () => {
    expect(POLICY_RULES.adjustmentDays).toBe(14);
  });
  it("accepts cash gratuity only", () => {
    expect(POLICY_RULES.tipsCashOnly).toBe(true);
  });
  it("links to the salon's own Facebook page", () => {
    expect(SOCIAL.facebook).toBe("https://www.facebook.com/VaskenSalon");
  });
  it("links to Vasken's YouTube channel", () => {
    expect(SOCIAL.youtube).toBe("https://www.youtube.com/@VaskenTheExplorer");
  });
  it("shows Instagram, Facebook, YouTube and Yelp in that order", () => {
    expect(SOCIAL_LINKS.map((s) => s.label)).toEqual(["Instagram", "Facebook", "YouTube", "Yelp"]);
  });
});
