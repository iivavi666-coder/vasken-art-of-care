import { describe, expect, it } from "vitest";
import { articleStructuredData, faqStructuredData, salonStructuredData, serviceStructuredData } from "./salon-seo";
import { HIGHLIGHT_FAQ } from "./salon";

describe("Salon search details", () => {
  it("describes the real White Plains salon without inventing ratings or prices", () => {
    const data = JSON.parse(JSON.stringify(salonStructuredData()));
    expect(data).toMatchObject({
      "@context": "https://schema.org",
      "@type": "HairSalon",
      name: "Vasken Salon",
      alternateName: "Vasken Demirjian Salon",
      founder: { name: "Vasken Demirjian", url: "https://www.vaskensalon.com/vasken" },
      url: "https://www.vaskensalon.com/",
      telephone: "+19142850800",
      address: {
        "@type": "PostalAddress",
        streetAddress: "12 City Place",
        addressLocality: "White Plains",
        addressRegion: "NY",
        postalCode: "10601",
        addressCountry: "US",
      },
    });
    expect(data).not.toHaveProperty("aggregateRating");
    expect(data).not.toHaveProperty("priceRange");
  });

  it("publishes the approved weekly hours and omits closed Monday", () => {
    const hours = salonStructuredData().openingHoursSpecification;
    expect(hours.map(({ dayOfWeek, opens, closes }) => [dayOfWeek, opens, closes])).toEqual([
      ["https://schema.org/Sunday", "10:00", "16:00"],
      ["https://schema.org/Tuesday", "09:00", "17:00"],
      ["https://schema.org/Wednesday", "09:00", "20:00"],
      ["https://schema.org/Thursday", "09:00", "20:00"],
      ["https://schema.org/Friday", "09:00", "18:00"],
      ["https://schema.org/Saturday", "09:00", "18:00"],
    ]);
  });

  it("publishes every highlights answer exactly as shown and never a price", () => {
    const data = faqStructuredData(HIGHLIGHT_FAQ);
    expect(data.mainEntity.map((q) => q.name)).toEqual(HIGHLIGHT_FAQ.map((q) => q.question));
    expect(JSON.stringify(data)).not.toMatch(/\$\d/);
    expect(JSON.stringify(data)).toContain("(914) 285-0800");
  });

  it("ties the highlights service to the homepage salon rather than a second business", () => {
    expect(serviceStructuredData("Hair highlights", "/highlights")).toMatchObject({
      "@type": "Service",
      url: "https://www.vaskensalon.com/highlights",
      provider: { "@id": "https://www.vaskensalon.com/#salon" },
    });
  });
});

describe("search location and article details", () => {
  it("places the salon in White Plains, New York, United States", () => {
    const data = salonStructuredData();
    expect(data.address.addressCountry).toBe("US");
    expect(data.address.addressRegion).toBe("NY");
    expect(data.areaServed.map((a) => a.name)).toEqual(["White Plains", "Westchester County, New York"]);
  });
  it("describes an article with its own address and date, and omits a missing photo", () => {
    const data = articleStructuredData({ title: "T", slug: "a-b", description: "D", image: null, publishedAt: "2026-12-01T00:00:00Z" });
    expect(data.url).toBe("https://www.vaskensalon.com/blog/a-b");
    expect(data.datePublished).toBe("2026-12-01T00:00:00Z");
    expect("image" in data).toBe(false);
  });
});
