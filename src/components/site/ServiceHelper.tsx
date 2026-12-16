import { Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/salon";
import { HELPER_QUESTION_MAX, HELPER_TURNS_MAX, enquiryMessage } from "@/lib/service-helper";

type Exchange = { id: number; question: string; answer: string; failed?: boolean };

const FALLBACK = "The helper could not answer just now. Please send your question to the salon instead.";

/** Answers visitor questions from the salon's published information and hands each one on to the enquiry form. */
export function ServiceHelper({ page, topic, suggestions }: { page: string; topic: string; suggestions: string[] }) {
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
    // Earlier answered questions give follow-ups their context; failed ones are left out.
    const history = exchanges
      .filter((e) => !e.failed && e.answer)
      .flatMap((e) => [
        { role: "user" as const, content: e.question },
        { role: "assistant" as const, content: e.answer.slice(0, 2000) },
      ])
      .slice(-(HELPER_TURNS_MAX - 2));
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
      const response = await fetch("/api/service-helper", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ page, messages: [...history, { role: "user", content: asked }] }),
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
        const message = answer.trim() ? FALLBACK : failure instanceof Error && failure.message ? failure.message : FALLBACK;
        patch({ answer: answer.trim() ? `${answer}\n\n${message}` : message, failed: true });
        setStatus(message);
      }
    } finally {
      stop.current = null;
      setBusy(false);
    }
  }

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
          <div className="flex flex-wrap gap-3">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                disabled={busy}
                onClick={() => void ask(suggestion)}
                className="min-h-11 rounded-full border border-primary/40 px-5 py-2 text-left text-sm text-primary transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50"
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
                  <Link
                    to="/contact"
                    search={{ message: enquiryMessage(page, exchange.question) }}
                    className="link-luxe mt-5 inline-flex items-center gap-2 text-primary"
                  >
                    Send this question to the salon
                    <ArrowUpRight className="size-4 shrink-0" />
                  </Link>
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
            <label htmlFor="service-helper-question" className="eyebrow">
              Your question
            </label>
            <Textarea
              id="service-helper-question"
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
              className="mt-3 rounded-none"
            />
            <div className="mt-5 flex flex-wrap items-center gap-5">
              {busy ? (
                <button
                  type="button"
                  onClick={() => stop.current?.abort()}
                  className="eyebrow min-h-11 rounded-full border border-primary px-7 py-3 text-primary"
                >
                  Stop
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!question.trim()}
                  className="eyebrow min-h-11 rounded-full bg-primary px-7 py-3 text-primary-foreground disabled:opacity-50"
                >
                  Ask
                </button>
              )}
              <p className="text-sm text-muted-foreground">
                Please do not include contact, payment or medical details here.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
