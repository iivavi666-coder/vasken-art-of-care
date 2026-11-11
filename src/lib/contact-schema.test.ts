import { describe, expect, it } from "vitest";
import { contactSchema } from "./contact-schema";

describe("contact validation", () => {
  const valid = { name: "Salon visitor", email: "visitor@example.com", message: "I would like a consultation." };
  it("accepts a complete enquiry", () => expect(contactSchema.safeParse(valid).success).toBe(true));
  it("rejects invalid reply addresses", () => expect(contactSchema.safeParse({ ...valid, email: "not-email" }).success).toBe(false));
  it("rejects blank messages", () => expect(contactSchema.safeParse({ ...valid, message: "  " }).success).toBe(false));
  it("limits messages to 3000 characters", () => expect(contactSchema.safeParse({ ...valid, message: "x".repeat(3001) }).success).toBe(false));
});