export const BOOKING_URL =
  "https://na0.meevo.com/CustomerPortal/onlinebooking/booking/guestinfo?tenantId=103139&locationId=106065";
/** Still used by older listings and articles; stated so search engines and assistants join the two names. */
export const FORMER_NAME = "Vasken Demirjian Salon";
export const ESTABLISHED_YEAR = 2008;
export const PHONE_DISPLAY = "(914) 285-0800";
export const PHONE_HREF = "tel:+19142850800";
export const CONTACT_EMAIL = "info@vaskendemirjian.com";
export const CONTACT_FORM_URL = `https://formsubmit.co/${CONTACT_EMAIL}`;
export const SALON_ADDRESS = {
  streetAddress: "12 City Place",
  addressLocality: "White Plains",
  addressRegion: "NY",
  postalCode: "10601",
  addressCountry: "US",
} as const;
export const ADDRESS_LINE_1 = SALON_ADDRESS.streetAddress;
export const ADDRESS_LINE_2 = `${SALON_ADDRESS.addressLocality}, ${SALON_ADDRESS.addressRegion} ${SALON_ADDRESS.postalCode}`;
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Vasken%20Salon%2012%20City%20Place%2C%20White%20Plains%2C%20NY%2010601";
export const MAPS_EMBED =
  "https://www.google.com/maps?q=Vasken+Salon,+12+City+Place,+White+Plains,+NY+10601&output=embed";

export const SOCIAL = {
  instagram: "https://www.instagram.com/vaskensalon/",
  facebook: "https://www.facebook.com/VaskenSalon",
  youtube: "https://www.youtube.com/@VaskenTheExplorer",
  yelp: "https://www.yelp.com/biz/vasken-salon-white-plains",
};

/** Display order for the social links shown in the footer and on the contact page. */
export const SOCIAL_LINKS = [
  { label: "Instagram", url: SOCIAL.instagram },
  { label: "Facebook", url: SOCIAL.facebook },
  { label: "YouTube", url: SOCIAL.youtube },
  { label: "Yelp", url: SOCIAL.yelp },
] as const;

/** Opening hours, keyed by JS day index (0 = Sunday). Hours are 24h numbers. */
export type DayHours =
  { label: string; open: number; close: number } | { label: string; closed: true };

export const HOURS: Record<number, DayHours> = {
  0: { label: "Sunday", open: 10, close: 16 },
  1: { label: "Monday", closed: true },
  2: { label: "Tuesday", open: 9, close: 17 },
  3: { label: "Wednesday", open: 9, close: 20 },
  4: { label: "Thursday", open: 9, close: 20 },
  5: { label: "Friday", open: 9, close: 18 },
  6: { label: "Saturday", open: 9, close: 18 },
};

/** Grouped rows for display, Monday first. */
export const HOURS_DISPLAY = [
  { days: "Monday", hours: "Closed" },
  { days: "Tuesday", hours: "9 am — 5 pm" },
  { days: "Wednesday — Thursday", hours: "9 am — 8 pm" },
  { days: "Friday — Saturday", hours: "9 am — 6 pm" },
  { days: "Sunday", hours: "10 am — 4 pm" },
];

function fmt(h: number) {
  const suffix = h >= 12 ? "pm" : "am";
  const hr = h % 12 === 0 ? 12 : h % 12;
  return `${hr} ${suffix}`;
}

/** Salon status at a given moment in salon-local time (pass a Date already in New York time). */
export function salonStatus(now: Date): { open: boolean; text: string } {
  const day = HOURS[now.getDay()] as DayHours;
  const hour = now.getHours() + now.getMinutes() / 60;
  if ("closed" in day) return { open: false, text: "Closed today" };
  if (hour >= day.open && hour < day.close)
    return { open: true, text: `Open until ${fmt(day.close)}` };
  if (hour < day.open) return { open: false, text: `Opens at ${fmt(day.open)}` };
  return { open: false, text: "Closed now" };
}

/** Current time in White Plains, NY, as a Date whose local fields are New York time. */
export function newYorkNow(): Date {
  return new Date(new Date().toLocaleString("en-US", { timeZone: "America/New_York" }));
}

export const PARKING = [
  "Valet parking available",
  "City Center garage",
  "Street parking on Martine Avenue",
];

export const PARTNERS = ["L'Oréal Professionnel", "Kérastase", "Oribe", "K18"];

export const AWARDS = [
  { title: "Salon of the Year", by: "Salon Today Magazine" },
  { title: "Best Salon, North America", by: "NAHA / Professional Beauty Association" },
  { title: "Color Specialist Degree — First American", by: "L'Oréal, London" },
  { title: "Vision of Color Award", by: "L'Oréal" },
  { title: "Rising Star in Retail", by: "Fashion Group International, 2012" },
];

/** Editorial recognition, not an award or a new professional credential. */
export const VASKEN_PRESS = {
  publication: "Cosmetics & Toiletries",
  date: "October 2025",
  author: "Birnur Aral, Ph.D.",
  article: "Testing Tactics: Decoding Repair and Conditioning Claims to Deliver Real Results in Hair",
  title: "Expert perspective on healthy hair",
  description:
    "Quoted as the owner and color specialist at Vasken Salon, Vasken Demirjian shares his professional perspective on healthy hair, elasticity, cuticle condition and recognizing damage.",
  quote: "Healthy hair is shiny, bouncy, abundant and radiant.",
} as const;

export type Artist = {
  slug: string;
  name: string;
  role: string;
  specialty: string;
  days: { days: string; hours: string }[];
};

export const ARTISTS: Artist[] = [
  {
    slug: "alinda",
    name: "Alinda",
    role: "Colorist",
    specialty: "Highlights, balayage and single-process color",
    days: [
      { days: "Thursday", hours: "9 am — 8 pm" },
      { days: "Friday — Saturday", hours: "9 am — 6 pm" },
    ],
  },
  {
    slug: "arta",
    name: "Arta",
    role: "Colorist",
    specialty: "Highlights and single-process color",
    days: [
      { days: "Tuesday", hours: "9 am — 5 pm" },
      { days: "Wednesday — Thursday", hours: "9 am — 8 pm" },
      { days: "Friday — Saturday", hours: "9 am — 6 pm" },
      { days: "Sunday", hours: "10 am — 4 pm" },
    ],
  },
  {
    slug: "aysen",
    name: "Aysen",
    role: "Master Stylist & Editorialist",
    specialty: "Precision cuts, blowouts and styling",
    days: [
      { days: "Tuesday", hours: "9 am — 5 pm" },
      { days: "Wednesday — Thursday", hours: "9 am — 8 pm" },
      { days: "Friday — Saturday", hours: "9 am — 6 pm" },
      { days: "Sunday", hours: "10 am — 4 pm" },
    ],
  },
  {
    slug: "lisa",
    name: "Lisa",
    role: "Master Stylist",
    specialty: "Cuts, blowouts, styling and keratin",
    days: [
      { days: "Wednesday — Thursday", hours: "9 am — 8 pm" },
      { days: "Friday", hours: "9 am — 3 pm" },
      { days: "Saturday", hours: "9 am — 6 pm" },
    ],
  },
  {
    slug: "mauro",
    name: "Mauro",
    role: "Colorist & Master Stylist",
    specialty: "Hair color, cuts, blowouts and styling",
    days: [
      { days: "Tuesday", hours: "9 am — 5 pm" },
      { days: "Friday", hours: "9 am — 5 pm" },
      { days: "Saturday", hours: "9 am — 6 pm" },
    ],
  },
  {
    slug: "unal",
    name: "Unal",
    role: "Colorist & Master Stylist",
    specialty: "Hair color, cuts, blowouts and styling",
    days: [],
  },
];

export type Service = { name: string; note: string; startingPrice?: number };

/** Published starting prices: official treatments page, verified November 11, 2026. */
export const TREATMENT_SERVICES: Service[] = [
  { name: "Keratin Treatment", note: "Smoothing care for manageable hair.", startingPrice: 350 },
  { name: "Express Keratin Treatment", note: "A shorter smoothing treatment.", startingPrice: 150 },
  {
    name: "Chronologiste Treatment",
    note: "Revitalizing care for hair and scalp.",
    startingPrice: 75,
  },
  {
    name: "Kérastase Discipline Treatment",
    note: "Care for smoothness and control.",
    startingPrice: 150,
  },
  {
    name: "Fusio-Dose Treatment",
    note: "Published price; please confirm with the front desk.",
    startingPrice: 3,
  },
  { name: "Kérastase Delux Treatment", note: "Personalized nourishing care.", startingPrice: 45 },
  { name: "Kérastase Masque", note: "Deeply nourishing conditioning.", startingPrice: 30 },
  { name: "Scalp Treatment", note: "Targeted care for the scalp.", startingPrice: 85 },
];

export const COLOR_SERVICES: Service[] = [
  { name: "Full Balayage", note: "Hand-painted light for seamless dimension and luminous depth." },
  {
    name: "Half Balayage",
    note: "Lightness painted into strategic sections for an effortless, lived-in glow.",
  },
  {
    name: "Full Highlights",
    note: "Light-reflecting color woven throughout for ultimate brilliance.",
  },
  {
    name: "Half Highlights",
    note: "Brightness and contrast placed where the light falls naturally.",
  },
  {
    name: "Face Frame Highlights",
    note: "A frame of light that brightens and accentuates your features.",
  },
  { name: "Lowlights", note: "Deeper tones blended in for a richer, multi-faceted color story." },
  { name: "Single Process", note: "Consistent all-over color that renews vibrancy and shine." },
  {
    name: "Inoa",
    note: "Ammonia-free color that leaves hair deeply hydrated and beautifully hued.",
  },
  { name: "Color Balance", note: "Tones harmonized from root to tip for an even, vibrant finish." },
  {
    name: "Color Correction",
    note: "Unwanted tones and past mishaps restored to the shade you intended.",
  },
  { name: "Effisol Color Remover", note: "A gentle clean slate before your next transformation." },
  {
    name: "Hairline Color",
    note: "A precise regrowth touch-up along the edges for a flawless finish.",
  },
  {
    name: "Men's Color",
    note: "Grays blended or natural tone enhanced — distinguished, low-maintenance.",
  },
  { name: "Mini Color", note: "A quick refresh or subtle pop of color between full services." },
];

export const HAIR_SERVICES: Service[] = [
  {
    name: "Women's Precision Cut",
    note: "Tailored to the architecture of your face and the way you live.",
  },
  { name: "Men's Cut", note: "A sharp, considered cut that keeps you looking your best." },
  { name: "Children's Cut", note: "Styled with care — smiles without the fuss." },
  { name: "Bang Trim", note: "Frame the face anew, no full cut required." },
  {
    name: "Blowout",
    note: "Smooth, sleek, full of movement — straight from the pages of a magazine.",
  },
  {
    name: "Brazilian Blowout",
    note: "Frizz dissolved into smooth, manageable, mirror-like shine.",
  },
  {
    name: "Kérastase Rituals",
    note: "Nourishing, transformative treatments that reveal ultimate shine.",
  },
  {
    name: "Deep Conditioning",
    note: "Restorative care tailored to bring life back to tired strands.",
  },
  { name: "Extensions", note: "Customized length and volume for natural, luscious results." },
  {
    name: "Extension Removal",
    note: "Careful removal that protects the health of your natural hair.",
  },
  { name: "Perm", note: "Texture and body — luscious curls or gentle waves." },
  { name: "Bridal Hair", note: "Elegant, long-lasting hair designed for an unforgettable day." },
  { name: "Special Occasion", note: "Bespoke styling for the evenings that matter." },
  { name: "Updo", note: "Classic, chic or romantic — every twist and pin considered." },
];

export const REVIEWS = [
  {
    quote:
      "I am a long-time, loyal customer of Vasken Salon. My home base is now in RI having re-located from Westchester in 2014. I make the trip down regularly as I am unwilling to put my head in any other hands. This is a splendid place with exceptional, skillful people.",
    name: "Elizabeth Hecht",
    rating: 5,
  },
  {
    quote:
      "Pleasant experience. Very satisfied with both cut and color. A bit too much of a wait between color and cut. Hairstylist commented that appointments were booked too far apart (??).",
    name: "Lori Brescia",
    rating: 5,
  },
  {
    quote:
      "Look no further- Vasken Salon is your one stop shop for color, cut, style, eyebrows, products and more. Vasken has lived and continues to study color all over the world, bringing new and cutting edge techniques and ideas back to his stylists and straight to the clients of Vasken Salon. The salon is located in City Center in White Plains NY, a prime location...",
    name: "Valerie Constantino",
    rating: 5,
  },
];

/** Preserve the salon selection; replace Lori on the homepage with the owner's supplied review. */
export const HOME_REVIEWS = [
  ...REVIEWS.filter((review) => review.name !== "Lori Brescia"),
  {
    quote:
      "Vasken- Thank you for getting my hair color so beautifully perfect. It’s only been 2 days and I’ve already had 3 compliments on the color!! Just needed to tell you that you are a true artist who makes me feel so good!",
    name: "Wendy",
    rating: 5,
  },
];

export const INSTAGRAM_FILMS = [
  { id: "C53heKTChc3", kind: "reel", title: "The Colorist" },
  { id: "DQSNzxXjaJG", kind: "p", title: "Inside the Salon" },
  { id: "DYP7n28NdQ8", kind: "p", title: "Client Transformation" },
] as const;

export const GIFT_URL = "https://na0.meevo.com/EgiftApp/order?tenantId=103139";
export const SITE_URL = "https://www.vaskensalon.com";
export const POLICY_RULES = {
  cancellationHours: 24,
  cancellationPercent: 50,
  adjustmentDays: 14,
  tipsCashOnly: true,
};
export const POLICIES = [
  {
    title: "Cancellation policy",
    paragraphs: [
      "At the time of booking, we ask all new clients to provide credit card information. No shows or cancellations within 24 hours will result in a charge equaling 50% of your service total.",
      "Our cancellation policy allows us time to inform our standby guests of any availability, and helps us to better accommodate our staff and clients alike.",
    ],
  },
  {
    title: "Payment methods, gift cards, & gratuity",
    paragraphs: [
      "We accept all major credit cards, including VISA, MasterCard, Discover, and American Express, as well as personal checks.",
      "Gift cards are available in any dollar amount and are kept on file to eliminate the hassle of a card gone missing.",
      "Gratuity may not be added to card or check transactions and is cash only.",
    ],
  },
  {
    title: "Satisfaction guaranteed",
    paragraphs: [
      "If you are dissatisfied with your service and needing any changes, please call us within 2 weeks of your service date to inquire about adjustments.",
    ],
  },
];
export const CONSULTATION = {
  title: "Welcome to Our Salon!",
  paragraphs: [
    "At Vasken Salon, your experience and satisfaction are our top priorities. To ensure that we understand your unique hair needs and goals, we kindly ask all new clients to complete our consultation form before their first appointment.",
    "This form allows our expert stylists to get to know you better, including your hair history, current condition, and desired outcome.",
  ],
};
export const PRODUCT_LINES = [
  {
    slug: "loreal",
    name: "L’Oréal Professionnel",
    subtitle: "Science meets artistry",
    description:
      "Experience the new L'Oréal Serie Expert product line, created by pros for pros. L'Oréal scientists and hair artists worked hand in hand to create a product line protected by 43 patents and prioritizing 100% recycled plastics in its packaging. The new Serie Expert has been reengineered both inside and out to deliver peak performance.",
  },
  {
    slug: "kerastase",
    name: "Kérastase",
    subtitle: "The art of the ritual",
    description:
      "Kérastase continues to create bespoke products and treatments that satisfy the desire for exceptional hair. Kérastase was also the first line to endow the hairdresser with a more intimate role in hair care prescription, supported by the scientists of L'Oréal Advanced Research. Iconic products continue to benefit from the unique Kérastase blend of expertise and innovation with a deeply sensorial, personalized experience.",
  },
  {
    slug: "oribe",
    name: "Oribe",
    subtitle: "For the hair obsessed",
    description:
      "These are the products of the hair obsessed. Oribe blends craftsmanship, performance, and decades of styling experience from the top of the editorial and salon worlds to create a new category in hair care. This line is dermatologist tested and award-winning. Oribe products are cruelty-free, color and keratin safe, and have UV protection for hair.",
  },
  {
    slug: "k18",
    name: "K18",
    subtitle: "The future of healthy hair",
    description:
      "Powered by biotechnology, K18 is designed to repair hair from the inside out. This clinically proven formula restores strength, softness, and elasticity in just minutes—reversing damage from color, heat, and chemical services. Clean, lightweight, and highly effective, it’s the future of healthy hair.",
  },
] as const;

/** The lightening services shown on the Highlights page, always read from the color menu. */
const HIGHLIGHT_SERVICE_NAMES = [
  "Full Highlights",
  "Half Highlights",
  "Face Frame Highlights",
  "Full Balayage",
  "Half Balayage",
  "Lowlights",
];
export const HIGHLIGHT_SERVICES = HIGHLIGHT_SERVICE_NAMES.flatMap((name) =>
  COLOR_SERVICES.filter((service) => service.name === name),
);
/** Artists whose published specialty names highlights or balayage. */
export const HIGHLIGHT_ARTISTS = ARTISTS.filter((artist) =>
  /highlights|balayage/i.test(artist.specialty),
);
/** Answers use only published salon facts; pricing stays with the front desk. */
export const HIGHLIGHT_FAQ = [
  {
    question: "Where can I get highlights in White Plains, NY?",
    answer: `Vasken Salon is at ${ADDRESS_LINE_1}, ${ADDRESS_LINE_2}, in City Center. Valet parking, the City Center garage and street parking on Martine Avenue are all close by.`,
  },
  {
    question: "What is the difference between highlights and balayage?",
    answer:
      "Highlights are woven through the hair for brightness and contrast, placed where the light falls naturally. Balayage is painted by hand for seamless, lived-in dimension. Face frame highlights brighten only the hair around your face. Your colorist recommends the right one during your consultation.",
  },
  {
    question: "Do I need a consultation before highlights?",
    answer:
      "Yes. Every color service at Vasken Salon begins with a complimentary consultation about your hair history, its current condition and the result you want, before a single shade is mixed.",
  },
  {
    question: "How much do highlights cost at Vasken Salon?",
    answer: `For current highlight and balayage pricing, please call our front desk at ${PHONE_DISPLAY}. Gratuities are accepted in cash only.`,
  },
  {
    question: "How do I keep blonde highlights from turning brassy?",
    answer:
      "Lightening reveals the hair's underlying warm pigment, and that warmth is what reads as brassy. In his icy blonde film on this page, Vasken shows how he counters it with an ash base and the right product to achieve the right result.",
  },
  {
    question: "Who does highlights at Vasken Salon?",
    answer:
      "Vasken Demirjian, a master colorist and the first American awarded L'Oréal's Color Specialist Degree, leads a team of colorists who place highlights and balayage every day. The salon works with L'Oréal Professionnel, Kérastase, Oribe and K18.",
  },
];

/** Answers for the salon page, built from the shared facts above so hours, parking and artists never drift. */
export const VISIT_FAQ = [
  {
    question: "Where is Vasken Salon?",
    answer: `Vasken Salon is a hair salon at ${ADDRESS_LINE_1}, ${ADDRESS_LINE_2}, in City Center, in Westchester County. It was formerly known as ${FORMER_NAME}.`,
  },
  {
    question: "What is Vasken Salon known for?",
    answer:
      "Hair color. Founder Vasken Demirjian is a master colorist and the first American awarded L'Oréal's Color Specialist Degree. The team also offers precision cuts, blowouts, bridal hair, keratin, Kérastase treatments and extensions.",
  },
  {
    question: "Which artist should I book?",
    answer: `Start with the service you want. ${ARTISTS.map((artist) => `${artist.name}: ${artist.specialty.charAt(0).toLowerCase()}${artist.specialty.slice(1)}`).join("; ")}. If you are unsure, the front desk can help at ${PHONE_DISPLAY}.`,
  },
  {
    question: "Is the color consultation free?",
    answer:
      "Yes. Every color service begins with a complimentary consultation about your hair history, its current condition and the result you want.",
  },
  {
    question: "When is Vasken Salon open?",
    answer: `${HOURS_DISPLAY.map((row) => `${row.days}: ${row.hours}`).join("; ")}.`,
  },
  {
    question: "Where can I park?",
    answer: `${PARKING.join("; ")}.`,
  },
];
