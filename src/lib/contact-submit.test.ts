import { afterEach, describe, expect, it, vi } from "vitest";
import { submitContact } from "./contact-submit";

function enquiry() {
  const data = new FormData();
  data.set("name", "Salon visitor");
  data.set("email", "visitor@example.com");
  data.set("message", "I would like a consultation.");
  return data;
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("FormSubmit contact delivery", () => {
  it("sends the enquiry only to the owner's selected FormSubmit destination", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue({ ok: true, json: async () => ({ success: "true" }) });
    vi.stubGlobal("fetch", fetchMock);
    await submitContact(enquiry());
    expect(fetchMock).toHaveBeenCalledWith(
      "https://formsubmit.co/ajax/info@vaskendemirjian.com",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({
          name: "Salon visitor",
          email: "visitor@example.com",
          message: "I would like a consultation.",
          _subject: "New Vasken Salon website enquiry",
          _template: "table",
          _replyto: "visitor@example.com",
          _honey: "",
        }),
      }),
    );
  });
  it("does not report success when the provider rejects the message", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: "false" }) }),
    );
    await expect(submitContact(enquiry())).rejects.toThrow("could not be confirmed");
  });
  it("rejects the real pending-activation response instead of clearing the enquiry", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValue({
          ok: true,
          json: async () => ({
            success: "false",
            message:
              "This form needs Activation. We've sent you an email containing an 'Activate Form' link.",
          }),
        }),
    );
    await expect(submitContact(enquiry())).rejects.toThrow();
  });
  it("does not report success on an HTTP failure", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, json: async () => ({ success: true }) }),
    );
    await expect(submitContact(enquiry())).rejects.toThrow("could not be confirmed");
  });
  it("preserves an actionable error on a connection failure", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));
    await expect(submitContact(enquiry())).rejects.toThrow("check your connection");
  });
  it("validates the reply address before submitting", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const data = enquiry();
    data.set("email", "not-email");
    await expect(submitContact(data)).rejects.toThrow();
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it("never silently discards a filled honeypot as a successful message", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const data = enquiry();
    data.set("_honey", "autofilled");
    await expect(submitContact(data)).rejects.toThrow("hidden field");
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
