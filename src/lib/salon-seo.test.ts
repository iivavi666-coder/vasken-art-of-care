import { describe, expect, it } from "vitest";
import { faqStructuredData, salonStructuredData, serviceStructuredData } from "./salon-seo";
import { HIGHLIGHT_FAQ } from "./salon";

describe("Salon search details", () => {
  it("describes the real White Plains salon without inventing ratings or prices", () => {
    const data = JSON.parse(JSON.stringify(salonStructuredData()));
    expect(data).toMatchObject({
      "@context": "https://schema.org",
      "@type": "HairSalon",
      name: "Vasken Salon",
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
