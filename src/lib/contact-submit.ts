import { CONTACT_FORM_URL } from "./salon";
import { contactSchema } from "./contact-schema";

/** FormSubmit owns delivery; a positive response confirms acceptance, not inbox delivery. */
export async function submitContact(data: FormData): Promise<void> {
  const fields = contactSchema.parse(Object.fromEntries(data));
  if (String(data.get("_honey") ?? "").trim()) {
    throw new Error("Please try again without autofilling the hidden field.");
  }
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(
      CONTACT_FORM_URL.replace("formsubmit.co/", "formsubmit.co/ajax/"),
      {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...fields,
          _subject: "New Vasken Salon website enquiry",
          _template: "table",
          _replyto: fields.email,
          _honey: "",
        }),
        signal: controller.signal,
      },
    );
    const result: unknown = await response.json();
    if (
      result &&
      typeof result === "object" &&
      "success" in result &&
      result.success !== true &&
      result.success !== "true" &&
      "message" in result &&
      typeof result.message === "string" &&
      /needs activation/i.test(result.message)
    ) {
      throw new Error(
        "Online enquiries are not available yet. Please email the salon directly using the email link on this page.",
      );
    }
    if (
      !response.ok ||
      !result ||
      typeof result !== "object" ||
      !("success" in result) ||
      (result.success !== true && result.success !== "true")
    ) {
      throw new Error(
        "Your message could not be confirmed. Please try again or email the salon directly.",
      );
    }
  } catch (error) {
    if (controller.signal.aborted) {
      throw new Error(
        "The request timed out, so we could not confirm your message. Please email the salon directly or try again.",
      );
    }
    if (error instanceof TypeError || error instanceof SyntaxError) {
      throw new Error(
        "We could not confirm your message. Please check your connection, try again, or email the salon directly.",
      );
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}
