import { Link } from "@tanstack/react-router";
import { useId, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { z } from "zod";
import { BookButton } from "@/components/site/BookButton";
import { ServicePageLink } from "@/components/site/ServicePageLink";
import { Textarea } from "@/components/ui/textarea";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/salon";
import {
  FINDER_GOALS,
  FINDER_HAIR,
  FINDER_NOTE_MAX,
  FINDER_UPKEEP,
  finderEnquiry,
  finderRequestSchema,
  type FinderPick,
  type FinderRequest,
} from "@/lib/service-finder";
import { ALL_SERVICES, pageForService } from "@/lib/service-pages";

const FALLBACK = "We could not suggest services just now. Please try again, or call the salon.";
const resultSchema = z.object({ picks: z.array(z.object({ service: z.string(), reason: z.string() })) });
const errorSchema = z.object({ error: z.string() });

type Result = { asked: FinderRequest; picks: FinderPick[] };

/** Three short choices that lead to fitting services on the salon's menu, each with its reason. */
export function ServiceFinder() {
  const noteId = useId();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);

  async function suggest(form: FormData) {
    const parsed = finderRequestSchema.safeParse(Object.fromEntries(form));
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? FALLBACK);
      return;
    }
    setError(null);
    setBusy(true);
    try {
      const response = await fetch("/api/service-finder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const body: unknown = await response.json().catch(() => null);
      const reply = resultSchema.safeParse(body);
      if (response.ok && reply.success) {
        setResult({ asked: parsed.data, picks: reply.data.picks });
      } else {
        setError(errorSchema.safeParse(body).data?.error ?? FALLBACK);
      }
    } catch {
      setError(FALLBACK);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section aria-labelledby="service-finder" data-no-reveal className="fresh-surface border-t border-hairline">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-6 py-24 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <p className="eyebrow tick-label text-primary">Where to begin</p>
          <h2 id="service-finder" className="display-md mt-6 text-primary">
            Which service suits you?
          </h2>
          <p className="prose-luxe mt-6">
            Tell us what you would like and see which services on our menu fit. Suggestions are
            written automatically from the salon's own service information; your colorist or stylist
            makes the final recommendation with you.
          </p>
        </div>
        <div className="min-w-0 md:col-span-7">
          <form
            aria-busy={busy}
            onSubmit={(event) => {
              event.preventDefault();
              if (!busy) void suggest(new FormData(event.currentTarget));
            }}
          >
            <Choices name="goal" legend="What would you like?" options={FINDER_GOALS} />
            <Choices name="hair" legend="Your hair now" options={FINDER_HAIR} initial="Not sure" />
            <Choices name="upkeep" legend="Time for upkeep" options={FINDER_UPKEEP} initial="Not sure yet" />
            <label htmlFor={noteId} className="eyebrow mt-10 block">
              Anything else? (optional)
            </label>
            <Textarea
              id={noteId}
              name="note"
              maxLength={FINDER_NOTE_MAX}
              rows={2}
              placeholder="For example: I want it to grow out softly."
              className="mt-3 rounded-none border-ink/30 placeholder:text-ink/60"
            />
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <button
                type="submit"
                disabled={busy}
                className="eyebrow min-h-11 rounded-full bg-primary px-7 py-3 text-primary-foreground disabled:opacity-50"
              >
                {busy ? "Looking at the menu…" : "Suggest services"}
              </button>
              <p className="text-sm text-ink/70">
                Please do not include contact, payment or medical details here.
              </p>
            </div>
            {error && (
              <p role="alert" className="mt-6 text-primary">
                {error}
              </p>
            )}
          </form>
          <div role="status">{result && !busy && <Suggestions {...result} />}</div>
        </div>
      </div>
    </section>
  );
}

function Choices({ name, legend, options, initial }: { name: string; legend: string; options: readonly string[]; initial?: string }) {
  const id = useId();
  return (
    <fieldset className="mt-10 first:mt-0">
      <legend className="eyebrow">{legend}</legend>
      <div className="mt-4 flex flex-wrap gap-3">
        {options.map((option, i) => (
          <div key={option} className="relative">
            <input
              type="radio"
              id={`${id}-${i}`}
              name={name}
              value={option}
              defaultChecked={option === initial}
              className="absolute inset-0 size-full cursor-pointer opacity-0"
            />
            <label htmlFor={`${id}-${i}`} className="choice-chip">
              {option}
            </label>
          </div>
        ))}
      </div>
    </fieldset>
  );
}

function Suggestions({ asked, picks }: Result) {
  return (
    <div className="mt-12 border-t border-hairline pt-8">
      <h3 className="eyebrow text-primary">For: {asked.goal}</h3>
      {picks.length === 0 ? (
        <p className="prose-luxe mt-4">
          This one is best answered by our team. Send it to the salon below, or call{" "}
          <a href={PHONE_HREF} className="underline underline-offset-4">
            {PHONE_DISPLAY}
          </a>
          .
        </p>
      ) : (
        <ol className="mt-4">
          {picks.map((pick, i) => {
            const slug = pageForService(pick.service);
            const price = ALL_SERVICES.find((service) => service.name === pick.service)?.startingPrice;
            return (
              <li key={pick.service} className="border-b border-hairline py-6">
                <p className="font-serif text-2xl md:text-[1.75rem]">
                  {pick.service}
                  <sup className="eyebrow ml-2 text-cream-dim">{String(i + 1).padStart(2, "0")}</sup>
                </p>
                <p className="prose-luxe mt-2">{pick.reason}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3">
                  {price !== undefined && <span className="font-serif text-xl">Starting at ${price}</span>}
                  {slug && (
                    <ServicePageLink slug={slug} className="link-luxe text-primary">
                      About this service
                    </ServicePageLink>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      )}
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
        <BookButton />
        <Link to="/contact" search={{ message: finderEnquiry(asked, picks) }} className="link-luxe text-primary">
          Send this to the salon
          <ArrowUpRight className="size-4 shrink-0" />
        </Link>
      </div>
    </div>
  );
}
