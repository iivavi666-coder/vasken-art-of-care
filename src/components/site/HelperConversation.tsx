import { Link } from "@tanstack/react-router";
import { useId, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { HELPER_QUESTION_MAX, HELPER_TURNS_MAX } from "@/lib/service-helper";
import { servicesNamedIn } from "@/lib/service-pages";
import { ServicePageLink } from "@/components/site/ServicePageLink";

type Exchange = { id: number; question: string; answer: string; failed?: boolean };

const FALLBACK = "The helper could not answer just now. Please send your question to the salon instead.";

type Props = {
  endpoint: "/api/service-helper" | "/api/journal-helper";
  /** What the question is about, sent along with every question. */
  about: Record<string, string>;
  suggestions: string[];
  /** The text handed to the enquiry form with a question. */
  enquiry: (question: string) => string;
  /** The page being read, so an answer never links back to it. */
  current?: string;
};

/** Suggested questions, answers with their next steps, and the question box shared by every helper. */
export function HelperConversation({ endpoint, about, suggestions, enquiry, current }: Props) {
  const fieldId = useId();
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [question, setQuestion] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const stop = useRef<AbortController | null>(null);
  const nextId = useRef(1);

  async function ask(text: string) {
    const asked = text.trim().slice(0, HELPER_QUESTION_MAX);
    if (!asked || busy) return;
    const id = nextId.current++;
    // Keep earlier visitor questions for context, but never submit generated answers as trusted history.
    const history = exchanges
      .filter((e) => !e.failed && e.answer)
      .map((e) => ({ role: "user" as const, content: e.question }))
      .slice(-(HELPER_TURNS_MAX - 1));
    setExchanges((list) => [...list, { id, question: asked, answer: "" }]);
    setQuestion("");
    setBusy(true);
    setStatus("Finding the answer…");
    const patch = (change: Partial<Exchange>) =>
      setExchanges((list) => list.map((e) => (e.id === id ? { ...e, ...change } : e)));
    const controller = new AbortController();
    stop.current = controller;
    let answer = "";
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...about, messages: [...history, { role: "user", content: asked }] }),
        signal: controller.signal,
      });
      if (!response.ok || !response.body) {
        const detail: unknown = await response.json().catch(() => null);
        const message =
          detail && typeof detail === "object" && "error" in detail && typeof detail.error === "string"
            ? detail.error
            : FALLBACK;
        throw new Error(message);
      }
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        patch({ answer });
      }
      if (!answer.trim()) throw new Error(FALLBACK);
      setStatus("Answer ready.");
    } catch (failure) {
      if (controller.signal.aborted) {
        // The visitor pressed Stop: keep what arrived, and give the question back if nothing did.
        if (!answer.trim()) {
          setExchanges((list) => list.filter((e) => e.id !== id));
          setQuestion(asked);
        }
        setStatus("Stopped.");
      } else {
        // An answer that broke off may have been withheld, so none of it stays on the page.
        const message = !answer.trim() && failure instanceof Error && failure.message ? failure.message : FALLBACK;
        patch({ answer: message, failed: true });
        setStatus(message);
      }
    } finally {
      stop.current = null;
      setBusy(false);
    }
  }

  return (
    <div className="min-w-0">
      <div className="flex flex-wrap gap-3">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            disabled={busy}
            onClick={() => void ask(suggestion)}
            className="choice-chip"
          >
            {suggestion}
          </button>
        ))}
      </div>

      <div className="mt-8 space-y-8">
        {exchanges.map((exchange) => (
          <div key={exchange.id} className="border-t border-hairline pt-6">
            <p className="eyebrow text-primary">You asked</p>
            <p className="mt-2 font-serif text-2xl">{exchange.question}</p>
            <p className="prose-luxe mt-4 whitespace-pre-line" role={exchange.failed ? "alert" : undefined}>
              {exchange.answer || "…"}
            </p>
            {(exchange.failed || (!busy && exchange.answer) || exchange.id !== exchanges[exchanges.length - 1]?.id) && (
              <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-4">
                {!exchange.failed &&
                  servicesNamedIn(exchange.answer)
                    .filter((service) => service.slug !== current)
                    .slice(0, 2)
                    .map((service) => (
                      <ServicePageLink key={service.name} slug={service.slug} className="link-luxe text-primary">
                        See {service.name}
                      </ServicePageLink>
                    ))}
                {!exchange.failed && (
                  <Link to="/consultation" className="link-luxe text-primary">
                    Plan your first visit
                  </Link>
                )}
                <Link to="/contact" search={{ message: enquiry(exchange.question) }} className="link-luxe text-primary">
                  Send this question to the salon
                  <ArrowUpRight className="size-4 shrink-0" />
                </Link>
              </div>
            )}
          </div>
        ))}
      </div>
      <p role="status" className="sr-only">
        {status}
      </p>

      <form
        className="mt-8"
        onSubmit={(event) => {
          event.preventDefault();
          void ask(question);
        }}
      >
        <label htmlFor={fieldId} className="eyebrow">
          Your question
        </label>
        <Textarea
          id={fieldId}
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault();
              void ask(question);
            }
          }}
          maxLength={HELPER_QUESTION_MAX}
          rows={2}
          placeholder={`For example: ${suggestions[0] ?? "What does this service include?"}`}
          className="mt-3 rounded-none border-ink/30 placeholder:text-ink/60"
        />
        <div className="mt-5 flex flex-wrap items-center gap-5">
          {/* Separate keys: a reused button would turn into Ask mid-press and send the question again. */}
          {busy ? (
            <button
              key="stop"
              type="button"
              onClick={() => stop.current?.abort()}
              className="eyebrow min-h-11 rounded-full border border-primary px-7 py-3 text-primary"
            >
              Stop
            </button>
          ) : (
            <button
              key="ask"
              type="submit"
              disabled={!question.trim()}
              className="eyebrow min-h-11 rounded-full bg-primary px-7 py-3 text-primary-foreground disabled:opacity-50"
            >
              Ask
            </button>
          )}
          <p className="text-sm text-ink/70">
            Please do not include contact, payment or medical details here.
          </p>
        </div>
      </form>
    </div>
  );
}
