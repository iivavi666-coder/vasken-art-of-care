import { ARTISTS, COLOR_SERVICES, HAIR_SERVICES, PHONE_DISPLAY, TREATMENT_SERVICES, type Service } from "./salon";

/**
 * One search page per kind of service, each at its own top-level address.
 * Copy states only facts the salon already publishes; menus are read from the salon's service lists.
 */
export type ServicePage = {
  slug: string;
  /** Shown as a hashtag-style link, e.g. #Balayage. */
  tag: string;
  h1: string;
  title: string;
  description: string;
  serviceType: string;
  heading: string;
  paragraphs: string[];
  /** Common questions, answered only from facts the salon already publishes. */
  faq: { question: string; answer: string }[];
  faqTitle: string;
  /** A neighboring service page a visitor may have meant instead. */
  related: { service: string; label: string };
  menuTitle: string;
  services: string[];
  /** Matches the published specialty of the artists who offer it. */
  artists?: RegExp;
  /** Color pages lead with Vasken and the complimentary color consultation. */
  color?: boolean;
};

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "balayage",
    tag: "Balayage",
    h1: "Balayage in White Plains, NY.",
    title: "Balayage in White Plains, NY | Vasken Salon",
    description:
      "Full and half balayage in White Plains, Westchester, NY. Compare hand-painted color options with Vasken's team during a complimentary color consultation.",
    serviceType: "Balayage",
    heading: "Painted by hand, made to grow out.",
    paragraphs: [
      "Balayage is color painted freehand, so the light lands softly and the line between your natural shade and the brightness disappears. The result is seamless dimension with an effortless, lived-in glow.",
      "Your colorist decides where each stroke goes during a complimentary consultation, looking at your natural base, your skin tone and how you wear your hair. Because only healthy hair is beautiful, the condition of your hair leads every decision.",
      "Looking for balayage in Westchester? Vasken Salon is at 12 City Place in White Plains, New York. Master colorist Vasken Demirjian and the team plan your color around your hair history, its current condition and the brightness you want—not a one-size-fits-all shade.",
      "Full Balayage adds hand-painted light for seamless dimension and luminous depth. Half Balayage places lightness in strategic sections for a softer, lived-in glow. If you are searching for partial balayage, ask about the salon's Half Balayage service and which areas you want to brighten.",
      "Bring reference photos for blonde, honey, ash or brunette balayage to your consultation. Your colorist can discuss the tone, placement and upkeep that suit your starting color and hair condition. For a smaller change around the face, the menu also includes Face Frame Highlights; Lowlights add deeper tones for dimension.",
    ],
    menuTitle: "Balayage & soft dimension.",
    services: ["Full Balayage", "Half Balayage", "Face Frame Highlights", "Lowlights"],
    artists: /balayage/i,
    color: true,
    faqTitle: "Balayage, answered.",
    related: { service: "hair-color", label: "Prefer all-over color?" },
    faq: [
      {
        question: "Where can I get balayage in White Plains or Westchester?",
        answer: "Vasken Salon offers Full Balayage and Half Balayage at 12 City Place in City Center, White Plains, NY, in Westchester County. Colorist Alinda's specialties include balayage, and master colorist Vasken Demirjian leads the color team.",
      },
      {
        question: "Should I choose full or half balayage?",
        answer: "Full Balayage is hand-painted light for seamless dimension throughout. Half Balayage places lightness in strategic sections for a softer, lived-in glow. Your colorist recommends one during your complimentary consultation, after looking at your hair history and condition.",
      },
      {
        question: "How much does balayage cost at Vasken Salon?",
        answer: `For current balayage pricing, please call our front desk at ${PHONE_DISPLAY}. The color consultation itself is complimentary.`,
      },
    ],
  },
  {
    slug: "hair-color",
    tag: "HairColor",
    h1: "Hair color in White Plains, NY.",
    title: "Hair Color & Gray Coverage in White Plains, NY | Vasken Salon",
    description:
      "Single process color, ammonia-free Inoa, men's color and root touch-ups at Vasken Salon, 12 City Place, White Plains. Complimentary color consultation.",
    serviceType: "Hair coloring",
    heading: "Color is where the salon began.",
    paragraphs: [
      "From consistent all-over color that renews vibrancy and shine to a quick refresh along the hairline between visits, every shade is mixed for one person: you.",
      "The salon works with L'Oréal Professionnel, including ammonia-free Inoa color that leaves hair deeply hydrated. Every color service opens with a complimentary consultation about your lifestyle, your preferences and the health of your hair.",
    ],
    menuTitle: "All-over color & touch-ups.",
    services: ["Single Process", "Inoa", "Hairline Color", "Mini Color", "Men's Color"],
    artists: /color/i,
    color: true,
    faqTitle: "Hair color, answered.",
    related: { service: "color-correction", label: "Correcting a past color?" },
    faq: [
      {
        question: "Where can I get my hair colored in White Plains?",
        answer: "Vasken Salon is at 12 City Place in City Center, White Plains, NY. Color is where the salon began: master colorist Vasken Demirjian, the first American awarded L'Oréal's Color Specialist Degree, leads a team that includes colorists Alinda, Arta, Mauro and Unal.",
      },
      {
        question: "Does Vasken Salon offer ammonia-free hair color?",
        answer: "Yes. The salon offers Inoa, an ammonia-free color from L'Oréal Professionnel that leaves hair deeply hydrated. Your colorist can tell you whether it suits the shade you want during your complimentary consultation.",
      },
      {
        question: "Which service covers gray or regrowth?",
        answer: "Single Process gives consistent all-over color, Hairline Color is a precise regrowth touch-up along the edges, and Men's Color blends grays or enhances the natural tone. Your colorist helps you choose at the consultation.",
      },
    ],
  },
  {
    slug: "color-correction",
    tag: "ColorCorrection",
    h1: "Color correction in White Plains, NY.",
    title: "Hair Color Correction in White Plains, NY | Vasken Salon",
    description:
      "Color correction, color balance and gentle color removal by master colorist Vasken Demirjian's team in White Plains. Begin with a complimentary consultation.",
    serviceType: "Hair color correction",
    heading: "The shade you intended, restored.",
    paragraphs: [
      "Unwanted tones, uneven color from root to tip, or a past color that did not turn out as planned: correction is the most exacting work a colorist does, and it starts with understanding what is already in the hair.",
      "That is why every correction begins with a complimentary consultation. Your colorist reviews your color history and the condition of your hair, then plans how to bring it back to the shade you intended.",
    ],
    menuTitle: "Correction, balance & removal.",
    services: ["Color Correction", "Color Balance", "Effisol Color Remover"],
    artists: /color/i,
    color: true,
    faqTitle: "Color correction, answered.",
    related: { service: "hair-treatments", label: "Caring for colored hair?" },
    faq: [
      {
        question: "Who can fix a hair color that went wrong in White Plains?",
        answer: "Vasken Salon at 12 City Place offers Color Correction for unwanted tones and past color that did not turn out as planned. The color team is led by master colorist Vasken Demirjian, the first American awarded L'Oréal's Color Specialist Degree.",
      },
      {
        question: "What is the difference between color correction and color balance?",
        answer: "Color Correction brings unwanted tones and past mishaps back to the shade you intended. Color Balance harmonizes tones from root to tip for an even finish. Effisol Color Remover is a gentle clean slate before your next color.",
      },
      {
        question: "What should I tell my colorist before a correction?",
        answer: "Share what you remember about your past color, and bring a photo of the shade you want. Your colorist reviews your color history and the condition of your hair at a complimentary consultation, then plans the correction.",
      },
    ],
  },
  {
    slug: "haircuts",
    tag: "Haircuts",
    h1: "Haircuts in White Plains, NY.",
    title: "Haircuts for Women, Men & Children in White Plains, NY | Vasken Salon",
    description:
      "Women's precision cuts, men's cuts, children's cuts and bang trims by the master stylists of Vasken Salon at 12 City Place, White Plains, New York.",
    serviceType: "Haircut",
    heading: "Cut to the architecture of your face.",
    paragraphs: [
      "A precision cut is drawn to your features and to the way you live, so it keeps its shape between visits. Every cut begins with listening.",
      "The salon's master stylists cut for women, men and children, and a bang trim reframes the face when a full cut is not needed.",
    ],
    menuTitle: "Precision cuts.",
    services: ["Women's Precision Cut", "Men's Cut", "Children's Cut", "Bang Trim"],
    artists: /cuts/i,
    faqTitle: "Haircuts, answered.",
    related: { service: "blowouts", label: "Looking for a blowout or occasion styling?" },
    faq: [
      {
        question: "Where can I get a precision haircut in White Plains?",
        answer: "Vasken Salon offers precision cuts at 12 City Place in City Center, White Plains, NY. Aysen, Lisa, Mauro and Unal all list cuts among their specialties.",
      },
      {
        question: "Does Vasken Salon cut men's and children's hair?",
        answer: "Yes. The menu includes a Women's Precision Cut, Men's Cut and Children's Cut.",
      },
      {
        question: "Can I book only a bang trim?",
        answer: "Yes. Bang Trim is its own service, for when you want to reframe the face without a full cut.",
      },
    ],
  },
  {
    slug: "blowouts",
    tag: "Blowouts",
    h1: "Blowouts & bridal hair in White Plains, NY.",
    title: "Blowouts, Updos & Bridal Hair in White Plains, NY | Vasken Salon",
    description:
      "Blowouts, updos, bridal hair and special occasion styling by the master stylists of Vasken Salon in City Center, White Plains, New York.",
    serviceType: "Hair styling",
    heading: "Movement, polish and the evenings that matter.",
    paragraphs: [
      "A blowout at Vasken Salon is smooth, sleek and full of movement. For weddings and occasions, the stylists design hair that is elegant and long-lasting, with every twist and pin considered.",
      "The salon is in City Center at 12 City Place, with valet parking and the City Center garage close by.",
    ],
    menuTitle: "Blowouts & occasion styling.",
    services: ["Blowout", "Updo", "Bridal Hair", "Special Occasion"],
    artists: /blowouts|styling/i,
    faqTitle: "Blowouts, answered.",
    related: { service: "keratin-treatment", label: "Looking for a smoothing treatment?" },
    faq: [
      {
        question: "Where can I get a blowout in White Plains?",
        answer: "Vasken Salon offers blowouts at 12 City Place in City Center, White Plains, NY, with valet parking and the City Center garage close by. Aysen, Lisa, Mauro and Unal all list blowouts among their specialties.",
      },
      {
        question: "Does Vasken Salon do bridal and special occasion hair?",
        answer: "Yes. The menu includes Bridal Hair, Special Occasion styling and Updos. Call the front desk to talk through your date and the look you have in mind.",
      },
      {
        question: "Is a blowout the same as a Brazilian Blowout?",
        answer: "No. A Blowout is a styling service for a smooth finish full of movement. A Brazilian Blowout is a smoothing treatment that dissolves frizz. The salon offers both.",
      },
    ],
  },
  {
    slug: "keratin-treatment",
    tag: "KeratinTreatment",
    h1: "Keratin treatments in White Plains, NY.",
    title: "Keratin Treatment & Brazilian Blowout in White Plains, NY | Vasken Salon",
    description:
      "Keratin treatments, express keratin, Brazilian blowouts and Kérastase Discipline smoothing at Vasken Salon, 12 City Place, White Plains, New York.",
    serviceType: "Keratin hair treatment",
    heading: "Smooth, manageable, mirror-like shine.",
    paragraphs: [
      "Keratin and Brazilian blowout treatments dissolve frizz and leave hair smooth and manageable. An express keratin is a shorter smoothing treatment, and Kérastase Discipline cares for smoothness and control.",
      "For texture in the other direction, the salon also offers perms, from luscious curls to gentle waves.",
    ],
    menuTitle: "Smoothing & texture.",
    services: [
      "Keratin Treatment",
      "Express Keratin Treatment",
      "Brazilian Blowout",
      "Kérastase Discipline Treatment",
      "Perm",
    ],
    artists: /keratin/i,
    faq: [
      {
        question: "Where can I book a keratin treatment in White Plains?",
        answer: "Vasken Salon offers keratin treatments at 12 City Place in City Center, White Plains, NY. Lisa is the salon's keratin specialist. Book through the salon's online booking page or call the front desk to discuss your hair.",
      },
      {
        question: "Do you offer Brazilian Blowout and express keratin?",
        answer: "Yes. The menu includes Keratin Treatment, Express Keratin Treatment and Brazilian Blowout. Express keratin is a shorter smoothing treatment. Ask the salon which option suits your hair's condition and the finish you want.",
      },
      {
        question: "Is a smoothing treatment the same as a blowout?",
        answer: "The salon lists them separately: a Blowout is a styling service for smoothness and movement, while keratin and Brazilian Blowout are smoothing treatments for manageable hair. Choose the treatment menu for smoothing care, or the Blowouts page for styling and occasion hair.",
      },
    ],
    faqTitle: "Keratin & smoothing, answered.",
    related: { service: "blowouts", label: "Looking for a blowout or occasion styling?" },
  },
  {
    slug: "hair-treatments",
    tag: "HairTreatments",
    h1: "Hair & scalp treatments in White Plains, NY.",
    title: "Kérastase Hair & Scalp Treatments in White Plains, NY | Vasken Salon",
    description:
      "Kérastase rituals, Fusio-Dose, Chronologiste, deep conditioning and scalp treatments at Vasken Salon, 12 City Place, White Plains, New York.",
    serviceType: "Hair and scalp treatment",
    heading: "Only healthy hair is beautiful.",
    paragraphs: [
      "That is Vasken's motto, and it is why treatment is part of the salon's craft rather than an afterthought. Kérastase rituals nourish and restore, and targeted care looks after the scalp.",
      "Your stylist recommends the right ritual for the condition of your hair, on its own or alongside your color or cut.",
    ],
    menuTitle: "Treatment & ritual.",
    services: [
      "Kérastase Rituals",
      "Chronologiste Treatment",
      "Fusio-Dose Treatment",
      "Kérastase Delux Treatment",
      "Kérastase Masque",
      "Deep Conditioning",
      "Scalp Treatment",
    ],
    faqTitle: "Treatments, answered.",
    related: { service: "keratin-treatment", label: "Looking for a smoothing treatment?" },
    faq: [
      {
        question: "Which Kérastase treatments does Vasken Salon offer?",
        answer: "The menu includes Kérastase Rituals, the Chronologiste, Fusio-Dose and Kérastase Delux treatments and the Kérastase Masque at 12 City Place, White Plains, NY. Your stylist recommends the one that suits the condition of your hair.",
      },
      {
        question: "Is there a treatment for the scalp?",
        answer: "Yes. Scalp Treatment is targeted care for the scalp, and the Chronologiste Treatment is revitalizing care for both hair and scalp. For a medical scalp concern, please speak with a doctor.",
      },
      {
        question: "Can I add a treatment to my color or cut?",
        answer: "Yes. Treatments can be booked on their own or alongside your color or cut.",
      },
    ],
  },
  {
    slug: "hair-extensions",
    tag: "HairExtensions",
    h1: "Hair extensions in White Plains, NY.",
    title: "Hair Extensions in White Plains, NY | Vasken Salon",
    description:
      "Customized hair extensions for natural length and volume, and careful extension removal, at Vasken Salon, 12 City Place, White Plains, New York.",
    serviceType: "Hair extensions",
    heading: "Length and volume that look like your own.",
    paragraphs: [
      "Extensions at Vasken Salon are customized for natural, luscious results, and removal is done with care to protect the health of your natural hair.",
      "Call the front desk to talk through what you have in mind before you book.",
    ],
    menuTitle: "Extensions.",
    services: ["Extensions", "Extension Removal"],
    faqTitle: "Extensions, answered.",
    related: { service: "blowouts", label: "Planning hair for an occasion?" },
    faq: [
      {
        question: "Where can I get hair extensions in White Plains?",
        answer: "Vasken Salon offers customized extensions for length and volume at 12 City Place in City Center, White Plains, NY.",
      },
      {
        question: "Does Vasken Salon remove extensions?",
        answer: "Yes. Extension Removal is its own service, done with care to protect the health of your natural hair.",
      },
      {
        question: "What should I do before booking extensions?",
        answer: `Call the front desk at ${PHONE_DISPLAY} to talk through the length and volume you have in mind before you book.`,
      },
    ],
  },
];

/**
 * Popular US search phrases (Semrush estimate of 5,000+ searches a month) shown as extra hashtag links.
 * Each one leads to the page that already covers that service, brand or topic; none adds a new claim.
 */
export type SearchTag = { tag: string; phrase: string } & (
  | { service: string }
  | { to: "/" | "/highlights" | "/artists" | "/products" }
  | { article: string }
);

export const SEARCH_TAGS: SearchTag[] = [
  { tag: "HairSalon", phrase: "hair salon", to: "/" },
  { tag: "HairStylist", phrase: "hair stylist", to: "/artists" },
  { tag: "BlondeHighlights", phrase: "blonde highlights", to: "/highlights" },
  { tag: "Lowlights", phrase: "lowlights", service: "balayage" },
  { tag: "RootTouchUp", phrase: "root touch up", service: "hair-color" },
  { tag: "BobHaircut", phrase: "bob haircut", service: "haircuts" },
  { tag: "ShortHaircuts", phrase: "short haircuts for women", service: "haircuts" },
  { tag: "MensHaircut", phrase: "mens haircut", service: "haircuts" },
  { tag: "KidsHaircut", phrase: "kids haircut", service: "haircuts" },
  { tag: "Updo", phrase: "updo", service: "blowouts" },
  { tag: "WeddingHairstyles", phrase: "wedding hairstyles", service: "blowouts" },
  { tag: "BrazilianBlowout", phrase: "brazilian blowout", service: "keratin-treatment" },
  { tag: "Perm", phrase: "perm", service: "keratin-treatment" },
  { tag: "ScalpTreatment", phrase: "scalp treatment", service: "hair-treatments" },
  { tag: "Kerastase", phrase: "kerastase", service: "hair-treatments" },
  { tag: "Oribe", phrase: "oribe", to: "/products" },
  // Trend names for cuts, shades and styling: they lead to the page for that kind of service.
  { tag: "WolfCut", phrase: "wolf cut", service: "haircuts" },
  { tag: "PixieCut", phrase: "pixie cut", service: "haircuts" },
  { tag: "CurtainBangs", phrase: "curtain bangs", service: "haircuts" },
  { tag: "ButterflyHaircut", phrase: "butterfly haircut", service: "haircuts" },
  { tag: "ShagHaircut", phrase: "shag haircut", service: "haircuts" },
  { tag: "WispyBangs", phrase: "wispy bangs", service: "haircuts" },
  { tag: "FrenchBob", phrase: "french bob", service: "haircuts" },
  { tag: "LongLayers", phrase: "long layers", service: "haircuts" },
  { tag: "HairColorIdeas", phrase: "hair color ideas", service: "hair-color" },
  { tag: "CopperHair", phrase: "copper hair", article: "copper-hair-color-guide" },
  { tag: "StrawberryBlonde", phrase: "strawberry blonde hair", service: "hair-color" },
  { tag: "ChocolateBrownHair", phrase: "chocolate brown hair", article: "chocolate-brown-hair-color-guide" },
  { tag: "RedHair", phrase: "red hair", service: "hair-color" },
  { tag: "BlondeHair", phrase: "blonde hair", to: "/highlights" },
  { tag: "HoneyBlonde", phrase: "honey blonde hair", to: "/highlights" },
  { tag: "CaramelHighlights", phrase: "caramel highlights", to: "/highlights" },
  {
    tag: "MoneyPiece",
    phrase: "money piece hair",
    article: "money-piece-hair-face-framing-highlights",
  },
  { tag: "BlondeBalayage", phrase: "blonde balayage", service: "balayage" },
  { tag: "BeachWaves", phrase: "beach waves", service: "blowouts" },
  { tag: "PromHairstyles", phrase: "prom hairstyles", service: "blowouts" },
  {
    tag: "MasonPearsonBrush",
    phrase: "mason pearson brush",
    article: "mason-pearson-hairbrush-shine-scalp-care",
  },
];

export const ALL_SERVICES: Service[] = [...COLOR_SERVICES, ...HAIR_SERVICES, ...TREATMENT_SERVICES];

export function findServicePage(slug: string | undefined) {
  return SERVICE_PAGES.find((page) => page.slug === slug);
}
/** The page that covers a menu item; highlights have their own page beside the service pages. */
export function pageForService(name: string): string | undefined {
  if (/Highlights$/.test(name)) return "highlights";
  return SERVICE_PAGES.find((page) => page.services.includes(name))?.slug;
}

/** Menu items a text names, longest names first so "Brazilian Blowout" is not also read as "Blowout". */
export function servicesNamedIn(text: string): { name: string; slug: string }[] {
  let rest = text;
  const found: { name: string; slug: string; at: number }[] = [];
  const names = ALL_SERVICES.map((service) => service.name).sort((a, b) => b.length - a.length);
  for (const name of names) {
    const match = new RegExp(`(?<!\\p{L})${name.replace(/'/g, "['’]")}(?!\\p{L})`, "iu").exec(rest);
    const slug = pageForService(name);
    if (!match || !slug) continue;
    found.push({ name, slug, at: match.index });
    rest = rest.replaceAll(match[0], " ".repeat(match[0].length));
  }
  return found.sort((a, b) => a.at - b.at).map(({ name, slug }) => ({ name, slug }));
}
export function servicesFor(page: ServicePage): Service[] {
  return page.services.flatMap((name) => ALL_SERVICES.filter((service) => service.name === name));
}
export function artistsFor(page: ServicePage) {
  const match = page.artists;
  return match ? ARTISTS.filter((artist) => match.test(artist.specialty)) : [];
}
