import { findServicePage } from "./service-pages";

/**
 * Addresses of single-service pages on the previous vaskensalon.com
 * (/services/<category>/<service>/), matched to the page that covers that service today.
 * Anything not listed falls back to the Services page.
 */
const OLD_SERVICE_PAGES: Record<string, string> = {
  "face-frame-highlights": "highlights",
  "full-highlights": "highlights",
  "half-highlights": "highlights",
  "full-balayage": "balayage",
  "half-balayage": "balayage",
  "single-process": "hair-color",
  "inoa-single-process": "hair-color",
  "mini-color": "hair-color",
  "color-correction": "color-correction",
  "effisol-color-remover": "color-correction",
  blowout: "blowouts",
  updo: "blowouts",
  "bridal-styling": "blowouts",
  "special-styling": "blowouts",
  "brazilian-blowout": "keratin-treatment",
  perm: "keratin-treatment",
  kerastase: "hair-treatments",
  "extension-removal": "hair-extensions",
  "express-keratin-blowout": "keratin-treatment",
  "female-hair-cut": "haircuts",
  "male-hair-cut": "haircuts",
  "childrens-hair-cut": "haircuts",
  "bang-trim": "haircuts",
  extensions: "hair-extensions",
  treatments: "hair-treatments",
  blowdry: "blowouts",
  "mens-color": "hair-color",
  "hair-line-color": "hair-color",
  "color-balance": "color-correction",
};

export type OldServiceTarget =
  | { to: "/services" }
  | { to: "/highlights" }
  | { to: "/$service"; params: { service: string } };

/** Where an old single-service address should permanently lead. */
export function oldServiceTarget(rest: string | undefined): OldServiceTarget {
  const slug = (rest ?? "").split("/").filter(Boolean)[0]?.toLowerCase();
  const page = slug ? OLD_SERVICE_PAGES[slug] : undefined;
  if (page === "highlights") return { to: "/highlights" };
  if (page && findServicePage(page)) return { to: "/$service", params: { service: page } };
  return { to: "/services" };
}
