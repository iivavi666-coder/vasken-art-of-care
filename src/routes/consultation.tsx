import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import blondeBack from "@/assets/salon-client-blonde-back.jpeg.asset.json";
import blondeFront from "@/assets/salon-client-blonde-front.jpeg.asset.json";
import blondeProfile from "@/assets/salon-client-blonde-profile.jpeg.asset.json";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { BookButton } from "@/components/site/BookButton";
import { CONSULTATION_URL } from "@/lib/salon";

export const Route = createFileRoute("/consultation")({
  head: () => ({
    meta: [
      { title: "New Client Hair Consultation | Vasken Salon, White Plains" },
      { name: "description", content: "Begin at Vasken Salon with a personal hair consultation: your hair history, condition, goals and desired color or style, heard before your first appointment." },
      { property: "og:title", content: "Begin with a Conversation — Vasken Salon" },
      { property: "og:description", content: "A personal consultation for every new Vasken Salon guest." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ConsultationPage,
});

const TOPICS = [
  { number: "01", title: "Your hair story", text: "Your natural hair color, previous color services and your hair’s current condition." },
  { number: "02", title: "Your goal", text: "The services you are considering, your main goal for the visit and the styles or colors you have in mind." },
  { number: "03", title: "Your details", text: "Your name, phone, email and address so the salon can prepare for your visit and reach you about your consultation." },
];

const GALLERY = [
  { src: blondeBack.url, alt: "Long dimensional blonde hair created at Vasken Salon", caption: "Dimension · Tone · Movement" },
  { src: blondeFront.url, alt: "Soft blonde layers styled at Vasken Salon", caption: "Real salon work · Blonde" },
  { src: blondeProfile.url, alt: "Luminous blonde color in profile at Vasken Salon", caption: "Color designed for the individual" },
];

function ConsultationPage() {
  return (
    <>
      <PageHero eyebrow="New Client Consultation · Hair" title="Begin with a conversation." image={blondeBack.url} alt="Long blonde hair created at Vasken Salon">
        <p className="text-lg text-cream/85">Your experience and satisfaction begin with being understood — your hair history, its condition today and where you want to take it.</p>
      </PageHero>

      <section className="bg-night">
        <div className="mx-auto grid max-w-[1600px] gap-14 px-6 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <Reveal className="md:col-span-5">
            <p className="eyebrow text-primary">Welcome to Vasken Salon</p>
            <h2 className="display-md mt-6 text-cream">Before the first appointment, we listen.</h2>
          </Reveal>
          <Reveal delay={120} className="md:col-span-6 md:col-start-7">
            <p className="statement text-cream">We kindly ask all new clients to complete our consultation form before their first appointment.</p>
            <p className="prose-luxe mt-8 text-cream/80">This allows our expert stylists to get to know you better, including your hair history, current condition and desired outcome.</p>
            <a href={CONSULTATION_URL} target="_blank" rel="noreferrer" className="group mt-10 inline-flex items-center gap-4 bg-primary px-6 py-4 text-primary-foreground eyebrow transition-colors duration-500 hover:bg-cream hover:text-ink">
              Complete your consultation
              <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <p className="mt-4 text-sm text-cream-dim">The secure form opens on the salon’s official website. By entering your information, you permit the salon to reach out with future communications.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <Reveal><p className="eyebrow text-primary">What we’ll ask</p></Reveal>
          <div className="mt-10 grid gap-px bg-hairline md:grid-cols-3">
            {TOPICS.map((topic, index) => (
              <Reveal key={topic.number} delay={index * 100} className="bg-background p-8 md:p-10">
                <span className="eyebrow text-primary">{topic.number}</span>
                <h3 className="mt-6 font-serif text-3xl text-cream">{topic.title}</h3>
                <p className="mt-5 text-cream/75">{topic.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink">
        <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32">
          <Reveal>
            <p className="eyebrow text-primary">Real work · Real salon guests</p>
            <h2 className="display-lg mt-6 max-w-3xl text-cream">Your hair. Never a template.</h2>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {GALLERY.map((image, index) => (
              <Reveal key={image.src} variant="image" delay={index * 100}>
                <div className="overflow-hidden">
                  <img src={image.src} alt={image.alt} loading="lazy" className="img-grade aspect-[4/5] w-full object-cover transition-transform duration-1000 hover:scale-[1.025]" />
                </div>
                <p className="eyebrow mt-4 text-cream-dim">{image.caption}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-16 flex flex-wrap items-center gap-8">
            <BookButton label="Book your first appointment" />
            <Link to="/policies" className="link-luxe text-cream">Read salon policies</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
