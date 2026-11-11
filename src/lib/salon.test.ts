import { describe, expect, it } from "vitest";
import { EGIFT_URL, GUEST_REVIEWS, PRICING_GUIDE, salonStatus } from "./salon";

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

describe("service pricing", () => {
  it("offers four service categories and directs every price to the front desk", () => {
    expect(PRICING_GUIDE.map((row) => row.category)).toEqual([
      "Personalized Color",
      "Cut & Style",
      "Treatments",
      "Bridal & Occasion",
    ]);
    expect(PRICING_GUIDE.every((row) => row.price === "Call for pricing")).toBe(true);
  });
});

describe("gift cards and guest reviews", () => {
  it("uses the official Meevo gift-card ordering page", () => {
    expect(EGIFT_URL).toBe("https://na0.meevo.com/EgiftApp/order?tenantId=103139");
  });

  it("preserves the three supplied reviews verbatim", () => {
    expect(GUEST_REVIEWS).toEqual([
      {
        quote: "I am a long-time, loyal customer of Vasken Salon. My home base is now in RI having re-located from Westchester in 2014. I make the trip down regularly as I am unwilling to put my head in any other hands. This is a splendid place with exceptional, skillful people.",
        rating: "5 / 5 Stars",
        name: "Elizabeth Hecht",
      },
      {
        quote: "Pleasant experience. Very satisfied with both cut and color. A bit too much of a wait between color and cut. Hairstylist commented that appointments were booked too far apart (??).",
        rating: "5 / 5 Stars",
        name: "Lori Brescia",
      },
      {
        quote: "Look no further- Vasken Salon is your one stop shop for color, cut, style, eyebrows, products and more. Vasken has lived and continues to study color all over the world, bringing new and cutting edge techniques and ideas back to his stylists and straight to the clients of Vasken Salon. The salon is located in City Center in White Plains NY, a prime location...",
        rating: "5 / 5 Stars",
        name: "valerie constantino",
      },
    ]);
  });
});
