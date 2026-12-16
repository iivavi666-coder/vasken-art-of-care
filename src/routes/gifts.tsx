import { pageUrl } from "@/lib/salon-seo";
import { createFileRoute } from "@tanstack/react-router";
import gift from "@/assets/gift-refined.webp.asset.json";
import { GIFT_URL, PHONE_HREF, PHONE_DISPLAY } from "@/lib/salon";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/gifts")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Salon Gift Cards — Give Vasken | Vasken Salon, White Plains" },
      {
        name: "description",
        content:
          "Give the gift of Vasken Salon. Purchase an eGift card through our official Meevo gift service.",
      },
      { property: "og:title", content: "Vasken Salon Gift Cards — Give Vasken" },
      {
        property: "og:description",
        content: 
          "Send a Vasken Salon eGift card toward color, cuts or treatments in White Plains, purchased through the salon's official gift service.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl("/gifts") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: pageUrl("/gifts") }],
  }),
  component: () => (
    <>
      <section className="fresh-surface relative flex min-h-[88svh] items-end overflow-hidden">
        <img
          src={gift.url}
          alt="A Vasken gift card with a red ribbon and white calla lily"
          width={1536}
          height={1024}
          className="absolute inset-0 h-full w-full object-cover object-[65%_center] md:object-center"
        />
        <div className="relative mx-auto w-full max-w-[1600px] bg-paper/95 px-6 py-10 md:bg-transparent md:px-10 md:pb-20 md:pt-0">
          <p className="eyebrow tick-label text-primary">Give Vasken · For someone you love</p>
          <h1 className="display-lg mt-6">Vasken Salon gift cards.</h1>
          <p className="mt-8 max-w-xl font-serif text-2xl">
            For the women you love. A moment entirely hers.
          </p>
          <Button asChild size="lg" className="mt-10 h-auto max-w-full whitespace-normal rounded-none px-5 py-5 text-center eyebrow">
            <a href={GIFT_URL} target="_blank" rel="noreferrer">
              Purchase an eGift card ↗
            </a>
          </Button>
        </div>
      </section>
      <section className="bg-paper text-ink">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-6 py-20 md:grid-cols-2 md:px-10">
          <h2 className="display-md">
            A beautiful occasion.
            <br />
            An exceptional gift.
          </h2>
          <div className="font-serif text-xl">
            <p>
              Gift cards are available in any dollar amount and are kept on file to eliminate the
              hassle of a card gone missing.
            </p>
            <p className="mt-6">
              For personal assistance, call{" "}
              <a href={PHONE_HREF} className="underline">
                {PHONE_DISPLAY}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  ),
});
