import { describe, expect, it } from "vitest";
import { salonStructuredData } from "./salon-seo";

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
});