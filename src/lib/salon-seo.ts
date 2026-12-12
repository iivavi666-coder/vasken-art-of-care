import { HOURS, PHONE_HREF, SALON_ADDRESS, SITE_URL } from "./salon";

/** Use the same business facts as the visible visit sections; do not infer ratings or prices. */
export function salonStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    "@id": `${SITE_URL}/#salon`,
    name: "Vasken Salon",
    url: `${SITE_URL}/`,
    telephone: PHONE_HREF.replace(/^tel:/, ""),
    address: { "@type": "PostalAddress", ...SALON_ADDRESS },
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