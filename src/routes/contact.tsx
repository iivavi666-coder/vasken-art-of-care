import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArtMotion } from "@/components/site/ArtMotion";
import { InstagramLink } from "@/components/site/InstagramLink";
import {
  CONTACT_EMAIL,
  CONTACT_FORM_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  ADDRESS_LINE_1,
  ADDRESS_LINE_2,
  HOURS_DISPLAY,
  MAPS_URL,
  SOCIAL_LINKS,
} from "@/lib/salon";
import { contactSchema } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact-submit";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Contact Vasken Salon | White Plains, New York" },
      {
        name: "description",
        content:
          "Contact Vasken Salon for hair enquiries, appointments and personalized care at 12 City Place, White Plains.",
      },
      { property: "og:title", content: "Contact — Vasken Salon" },
      {
        property: "og:description",
        content: "A conversation with Vasken Salon. Email, call or visit our White Plains salon.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  return (
    <>
      <section className="art-layer relative overflow-hidden bg-ink">
        <ArtMotion />
        <div className="mx-auto max-w-[1600px] px-6 pb-20 pt-40 md:px-10">
          <p className="eyebrow text-cream">Vasken Salon · White Plains</p>
          <h1 className="display-lg mt-6">Contact.</h1>
        </div>
      </section>
      <section className="fresh-surface">
        <div className="mx-auto grid max-w-[1400px] gap-16 px-6 py-24 md:grid-cols-2 md:px-10">
          <div className="min-w-0">
            <h2 className="display-md">Let’s talk hair.</h2>
            <div className="mt-10 flex flex-col items-start gap-6">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex max-w-full items-center gap-3 text-xl"
              >
                <Mail className="size-5 shrink-0 text-primary" />
                <span className="break-all">{CONTACT_EMAIL}</span>
              </a>
              <a href={PHONE_HREF} className="flex items-center gap-3 text-xl">
                <Phone className="size-5 text-primary" />
                {PHONE_DISPLAY}
              </a>
              <a href={MAPS_URL} target="_blank" rel="noreferrer" className="link-luxe">
                {ADDRESS_LINE_1} · {ADDRESS_LINE_2}
                <ArrowUpRight className="size-4 shrink-0" />
              </a>
            </div>
            <ul className="mt-12 border-t border-hairline">
              {HOURS_DISPLAY.map((h) => (
                <li
                  key={h.days}
                  className="flex flex-wrap justify-between gap-3 border-b border-hairline py-3"
                >
                  <span>{h.days}</span>
                  <span>{h.hours}</span>
                </li>
              ))}
            </ul>
            <div className="mt-12">
              <p className="eyebrow">Follow</p>
              <div className="mt-6">
                <InstagramLink />
              </div>
              <div className="mt-6 flex flex-wrap gap-x-10 gap-y-5">
                {SOCIAL_LINKS.filter((s) => s.label !== "Instagram").map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="link-luxe hover:text-primary"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <form
            action={CONTACT_FORM_URL}
            method="POST"
            className="space-y-7"
            aria-busy={sending}
            onSubmit={async (event) => {
              event.preventDefault();
              if (sending) return;
              const form = event.currentTarget;
              const data = new FormData(event.currentTarget);
              const result = contactSchema.safeParse(Object.fromEntries(data));
              setSubmitted(false);
              if (!result.success) {
                setError(result.error.issues[0]?.message ?? "Please check your message.");
                return;
              }
              setError(null);
              setSending(true);
              try {
                await submitContact(data);
                setSubmitted(true);
                form.reset();
              } catch (failure) {
                setError(
                  failure instanceof Error
                    ? failure.message
                    : "We could not confirm your message. Please try again or email the salon directly.",
                );
              } finally {
                setSending(false);
              }
            }}
          >
            <h2 className="display-md">Write to us.</h2>
            <input type="hidden" name="_subject" value="New Vasken Salon website enquiry" />
            <input type="hidden" name="_template" value="table" />
            <div className="hidden" aria-hidden="true">
              <input name="_honey" tabIndex={-1} autoComplete="off" />
            </div>
            <div>
              <label htmlFor="contact-name" className="eyebrow">
                Name
              </label>
              <Input
                id="contact-name"
                name="name"
                required
                maxLength={100}
                autoComplete="name"
                className="mt-3 h-12 rounded-none"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="eyebrow">
                Email
              </label>
              <Input
                id="contact-email"
                name="email"
                type="email"
                required
                maxLength={255}
                autoComplete="email"
                className="mt-3 h-12 rounded-none"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="eyebrow">
                Message
              </label>
              <Textarea
                id="contact-message"
                name="message"
                required
                maxLength={3000}
                rows={6}
                className="mt-3 rounded-none"
              />
            </div>
            {error && (
              <p role="alert" className="text-primary">
                {error}
              </p>
            )}
            {submitted && (
              <p role="status" className="text-foreground">
                Thank you. FormSubmit has accepted your enquiry for Vasken Salon.
              </p>
            )}
            <p className="text-sm text-muted-foreground">
              Please do not include payment details or sensitive medical information.
            </p>
            <Button
              type="submit"
              size="lg"
              disabled={sending}
              className="eyebrow rounded-none min-w-48"
            >
              {sending ? "Sending…" : "Send message"}
              <ArrowUpRight className="size-4" />
            </Button>
          </form>
        </div>
      </section>
    </>
  );
}
