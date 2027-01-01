import { HelperConversation } from "@/components/site/HelperConversation";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/salon";
import { enquiryMessage } from "@/lib/service-helper";

/** Answers visitor questions from the salon's published information and hands each one on to the enquiry form. */
export function ServiceHelper({ page, topic, suggestions }: { page: string; topic: string; suggestions: string[] }) {
  return (
    <section aria-labelledby="service-helper" data-no-reveal className="fresh-surface border-t border-hairline">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-6 py-24 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <p className="eyebrow tick-label text-primary">Questions</p>
          <h2 id="service-helper" className="display-md mt-6 text-primary">
            Ask about {topic}.
          </h2>
          <p className="prose-luxe mt-6">
            Answers are written automatically from the salon's own published service information.
            For advice about your own hair, send your question to the salon or call{" "}
            <a href={PHONE_HREF} className="underline underline-offset-4">
              {PHONE_DISPLAY}
            </a>
            .
          </p>
        </div>
        <div className="min-w-0 md:col-span-7">
          <HelperConversation
            endpoint="/api/service-helper"
            about={{ page }}
            suggestions={suggestions}
            enquiry={(question) => enquiryMessage(page, question)}
            current={page}
          />
        </div>
      </div>
    </section>
  );
}
