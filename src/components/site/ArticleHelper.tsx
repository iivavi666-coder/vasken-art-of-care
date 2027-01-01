import { HelperConversation } from "@/components/site/HelperConversation";
import { journalEnquiry } from "@/lib/service-helper";

const SUGGESTIONS = [
  "What are the main points of this article?",
  "Which salon service fits this?",
  "What should I ask at my consultation?",
];

/** A panel at the end of a Journal article that answers questions about it and points to the salon's services. */
export function ArticleHelper({ slug, title }: { slug: string; title: string }) {
  return (
    <section aria-labelledby="article-helper" className="article-panel">
      <div className="article-panel-labels" aria-hidden="true">
        <span>Questions</span>
        <span>Reading assistant</span>
      </div>
      <div className="mx-auto mt-10 max-w-[42rem]">
        <h2 id="article-helper" className="font-serif text-3xl leading-tight md:text-5xl">
          Ask about this article
        </h2>
        <p className="mt-5 font-serif text-xl">
          Answers are written automatically from this article and the salon's own service information.
        </p>
        <div className="mt-8">
          <HelperConversation
            endpoint="/api/journal-helper"
            about={{ slug }}
            suggestions={SUGGESTIONS}
            enquiry={(question) => journalEnquiry(title, question)}
          />
        </div>
      </div>
    </section>
  );
}
