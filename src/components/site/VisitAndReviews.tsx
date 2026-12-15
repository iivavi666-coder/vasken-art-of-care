import { MapPin, Navigation, Phone, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ADDRESS_LINE_1,
  ADDRESS_LINE_2,
  HOURS_DISPLAY,
  MAPS_EMBED,
  MAPS_URL,
  PARKING,
  PHONE_DISPLAY,
  PHONE_HREF,
  REVIEWS,
} from "@/lib/salon";
import { BookButton } from "./BookButton";

export function VisitAndReviews({
  reviews = REVIEWS,
}: {
  reviews?: { quote: string; name: string; rating?: number }[];
}) {
  return (
    <>
      <section id="visit" className="fresh-surface scroll-mt-24">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10">
          <p className="eyebrow tick-label text-primary">White Plains, New York</p>
          <h2 className="display-lg mt-5">Find Vasken Salon.</h2>
          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <p className="flex gap-3 font-serif text-2xl">
                <MapPin className="mt-1 size-5 shrink-0 text-primary" />
                <span>
                  {ADDRESS_LINE_1}
                  <br />
                  {ADDRESS_LINE_2}
                </span>
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild size="lg" className="h-auto min-h-12 rounded-none">
                  <a href={MAPS_URL} target="_blank" rel="noreferrer">
                    <Navigation />
                    Get directions
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-auto min-h-12 rounded-none"
                >
                  <a href={PHONE_HREF}>
                    <Phone />
                    {PHONE_DISPLAY}
                  </a>
                </Button>
              </div>
              <h3 className="eyebrow mt-10 text-primary">Opening hours</h3>
              <ul className="mt-4 border-t border-border">
                {HOURS_DISPLAY.map((h) => (
                  <li
                    key={h.days}
                    className="flex flex-wrap justify-between gap-2 border-b border-border py-3"
                  >
                    <span>{h.days}</span>
                    <span>{h.hours}</span>
                  </li>
                ))}
              </ul>
              <h3 className="eyebrow mt-8 text-primary">Parking</h3>
              <ul className="mt-3 space-y-1">
                {PARKING.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <div className="mt-8">
                <BookButton />
              </div>
            </div>
            <div className="min-w-0">
              <div className="map-cover relative overflow-hidden border border-border">
                <iframe
                  src={MAPS_EMBED}
                  title="Map to Vasken Salon, 12 City Place, White Plains"
                  loading="lazy"
                  className="map-tint block h-[32rem] w-full border-0"
                  referrerPolicy="no-referrer"
                />
              </div>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="link-luxe mt-4 text-primary"
              >
                Open in Google Maps <Navigation className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
      <section id="reviews" className="fresh-surface scroll-mt-24">
        <div className="mx-auto max-w-[1600px] border-t border-border px-6 py-24 md:px-10">
          <p className="eyebrow tick-label text-primary">In their own words</p>
          <h2 className="display-lg mt-5">Client reviews.</h2>
          <div className="mt-12 grid gap-10 lg:grid-cols-2 xl:grid-cols-3">
            {reviews.map((r) => (
              <blockquote key={r.name} className="border-t-2 border-primary pt-7">
                {r.rating !== undefined && (
                  <div
                    className="mb-6 flex gap-1 text-primary"
                    aria-label={`${r.rating} out of 5 stars`}
                  >
                    {Array.from({ length: r.rating }, (_, i) => (
                      <Star key={i} className="size-4 fill-current" />
                    ))}
                  </div>
                )}
                <p className="font-serif text-xl leading-relaxed">{r.quote}</p>
                <footer className="mt-7">
                  {r.rating !== undefined && (
                    <p className="eyebrow text-primary">{r.rating} / 5 Stars</p>
                  )}
                  <p className="mt-2 font-serif text-xl">{r.name}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
