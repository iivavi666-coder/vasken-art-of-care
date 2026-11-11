import { describe, expect, it } from "vitest";
import { salonStatus } from "./salon";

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
