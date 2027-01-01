import { FORMER_NAME, HOURS, MAPS_URL, PHONE_HREF, SALON_ADDRESS, SITE_URL, SOCIAL } from "./salon";

/** Use the same business facts as the visible visit sections; do not infer ratings or prices. */
export function salonStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    "@id": `${SITE_URL}/#salon`,
    name: "Vasken Salon",
    alternateName: FORMER_NAME,
    url: `${SITE_URL}/`,
    hasMap: MAPS_URL,
    founder: { "@type": "Person", name: "Vasken Demirjian", jobTitle: "Master colorist", url: pageUrl("/vasken") },
    telephone: PHONE_HREF.replace(/^tel:/, ""),
    address: { "@type": "PostalAddress", ...SALON_ADDRESS },
    // Where the salon is and the county its clients come from; tells search engines this is a New York business.
    areaServed: [
      { "@type": "City", name: "White Plains", containedInPlace: { "@type": "State", name: "New York" } },
      { "@type": "AdministrativeArea", name: "Westchester County, New York" },
    ],
    sameAs: Object.values(SOCIAL),
    openingHoursSpecification: Object.values(HOURS).flatMap((day) =>
      "closed" in day ? [] : [{
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${day.label}`,
        opens: `${String(day.open).padStart(2, "0")}:00`,
        closes: `${String(day.close).padStart(2, "0")}:00`,
      }],
    ),
  };
}

/** Absolute public address of a page, for self-referencing share tags. */
export function pageUrl(path: string) {
  return `${SITE_URL}${path}`;
}

/** Shown for addresses that do not exist, so they never borrow another page's search details. */
export const NOT_FOUND_META = [
  { title: "Page not found | Vasken Salon" },
  { name: "description", content: "This Vasken Salon page could not be found." },
  { name: "robots", content: "noindex" },
];

/** Questions and answers exactly as the page shows them. */
export function faqStructuredData(items: readonly { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** A service page points at the homepage salon entity instead of repeating it. */
export function serviceStructuredData(serviceType: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType,
    url: pageUrl(path),
    areaServed: { "@type": "City", name: "White Plains, New York" },
    provider: { "@id": `${SITE_URL}/#salon` },
  };
}

/** Describes a Journal article to search engines, published by the salon entity on the homepage. */
export function articleStructuredData(article: {
  title: string;
  slug: string;
  description: string;
  image: string | null;
  publishedAt: string | null;
}) {
  const url = pageUrl(`/blog/${encodeURIComponent(article.slug)}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    url,
    mainEntityOfPage: url,
    inLanguage: "en-US",
    ...(article.image ? { image: article.image } : {}),
    ...(article.publishedAt ? { datePublished: article.publishedAt } : {}),
    author: { "@type": "Organization", name: "Vasken Salon", url: `${SITE_URL}/` },
    publisher: { "@id": `${SITE_URL}/#salon` },
  };
}
