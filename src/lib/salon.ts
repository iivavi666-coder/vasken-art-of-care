export const BOOKING_URL =
  "https://na0.meevo.com/CustomerPortal/onlinebooking/booking/guestinfo?tenantId=103139&locationId=106065";
export const EGIFT_URL = "https://na0.meevo.com/EgiftApp/order?tenantId=103139";
export const CONSULTATION_URL = "https://www.vaskensalon.com/new-client-consultation-hair/";
export const PHONE_DISPLAY = "(914) 285-0800";
export const PHONE_HREF = "tel:+19142850800";
export const ADDRESS_LINE_1 = "12 City Place";
export const ADDRESS_LINE_2 = "White Plains, NY 10601";
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Vasken%20Salon%2012%20City%20Place%2C%20White%20Plains%2C%20NY%2010601";
export const MAPS_EMBED =
  "https://www.google.com/maps?q=Vasken+Salon,+12+City+Place,+White+Plains,+NY+10601&output=embed";

export const SOCIAL = {
  instagram: "https://www.instagram.com/vaskensalon/",
  facebook: "https://www.facebook.com/VaskenSalon",
  yelp: "https://www.yelp.com/biz/vasken-demirjian-salon-white-plains",
};

/** Opening hours, keyed by JS day index (0 = Sunday). Hours are 24h numbers. */
export type DayHours = { label: string; open: number; close: number } | { label: string; closed: true };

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
  if (hour >= day.open && hour < day.close) return { open: true, text: `Open until ${fmt(day.close)}` };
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

export type ProductLine = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
};

export const PRODUCT_LINES: ProductLine[] = [
  {
    slug: "loreal",
    name: "L'Oréal Professionnel",
    category: "Serie Expert",
    tagline: "Created by pros, for pros.",
    description: "L'Oréal scientists and hair artists worked hand in hand to reengineer Serie Expert inside and out. The professional range draws on 43 patents and prioritizes 100% recycled plastics in its packaging.",
  },
  {
    slug: "kerastase",
    name: "Kérastase",
    category: "Bespoke hair rituals",
    tagline: "Exceptional hair, personally prescribed.",
    description: "Kérastase pairs advanced research with the hairdresser's intimate role in hair-care prescription. Its iconic products and treatments combine expertise, innovation and a deeply sensorial, personalized experience.",
  },
  {
    slug: "oribe",
    name: "Oribe",
    category: "Editorial hair care",
    tagline: "For the hair obsessed.",
    description: "Oribe blends craftsmanship, performance and decades of editorial and salon experience. The award-winning range is dermatologist tested, cruelty-free, color and keratin safe, and provides UV protection for hair.",
  },
  {
    slug: "k18",
    name: "K18",
    category: "Biomimetic hairscience",
    tagline: "Repair from the inside out.",
    description: "Powered by biotechnology, K18 is designed to restore strength, softness and elasticity in minutes. Its clinically proven, lightweight formula helps reverse damage from color, heat and chemical services.",
  },
];

export const PRICING_GUIDE = [
  { category: "Personalized Color", includes: "Balayage, highlights, single process, corrections and more", price: "Call for pricing" },
  { category: "Cut & Style", includes: "Precision cuts, blowouts and special-occasion styling", price: "Call for pricing" },
  { category: "Treatments", includes: "Kérastase rituals, keratin, Brazilian Blowout and conditioning", price: "Call for pricing" },
  { category: "Bridal & Occasion", includes: "Bespoke bridal hair, updos and event styling", price: "Call for pricing" },
] as const;

export const AWARDS = [
  { title: "Salon of the Year", by: "Salon Today Magazine" },
  { title: "Best Salon, North America", by: "NAHA / Professional Beauty Association" },
  { title: "Colour Specialist Degree — First American", by: "L'Oréal, London" },
  { title: "Vision of Color Award", by: "L'Oréal" },
  { title: "Rising Star in Retail", by: "Fashion Group International, 2012" },
];

export type Artist = {
  slug: string;
  name: string;
  role: string;
  specialty: string;
  portfolio: string;
  services: string[];
  days: { days: string; hours: string }[];
};

export const ARTISTS: Artist[] = [
  {
    slug: "alinda",
    name: "Alinda",
    role: "Colorist",
    specialty: "Highlights, balayage and single-process color",
    portfolio: "Alinda’s color practice spans hand-painted balayage, dimensional highlights and single-process color — from subtle brightness to a complete new tone.",
    services: ["Balayage", "Highlights", "Single-process color"],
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
    portfolio: "Arta specializes in highlights and single-process color, creating polished, luminous results designed around each client’s natural base.",
    services: ["Highlights", "Single-process color", "Color refinement"],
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
    portfolio: "A master stylist and editorialist, Aysen brings a fashion-led eye to precision cutting, blowouts and styling — including collaborative transformations with Vasken.",
    services: ["Precision cuts", "Blowouts", "Editorial styling"],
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
    portfolio: "Lisa’s chair is devoted to the complete styling experience: considered cuts, polished blowouts, occasion styling and smoothing keratin services.",
    services: ["Cuts", "Blowouts & styling", "Keratin"],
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
    portfolio: "Mauro works across both color and master styling, offering clients a continuous vision from tone and cut through to the final blowout.",
    services: ["Hair color", "Precision cuts", "Blowouts & styling"],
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
    portfolio: "Unal combines hair color and master styling in one practice, with cuts, blowouts and finishing considered alongside the color itself.",
    services: ["Hair color", "Cuts", "Blowouts & styling"],
    days: [],
  },
];

export type Service = { name: string; note: string };

export const COLOR_SERVICES: Service[] = [
  { name: "Full Balayage", note: "Hand-painted light for seamless dimension and luminous depth." },
  { name: "Half Balayage", note: "Lightness painted into strategic sections for an effortless, lived-in glow." },
  { name: "Full Highlights", note: "Light-reflecting color woven throughout for ultimate brilliance." },
  { name: "Half Highlights", note: "Brightness and contrast placed where the light falls naturally." },
  { name: "Face Frame Highlights", note: "A frame of light that brightens and accentuates your features." },
  { name: "Lowlights", note: "Deeper tones blended in for a richer, multi-faceted color story." },
  { name: "Single Process", note: "Consistent all-over color that renews vibrancy and shine." },
  { name: "Inoa", note: "Ammonia-free color that leaves hair deeply hydrated and beautifully hued." },
  { name: "Color Balance", note: "Tones harmonized from root to tip for an even, vibrant finish." },
  { name: "Color Correction", note: "Unwanted tones and past mishaps restored to the shade you intended." },
  { name: "Effisol Color Remover", note: "A gentle clean slate before your next transformation." },
  { name: "Hairline Color", note: "A precise regrowth touch-up along the edges for a flawless finish." },
  { name: "Men's Color", note: "Grays blended or natural tone enhanced — distinguished, low-maintenance." },
  { name: "Mini Color", note: "A quick refresh or subtle pop of color between full services." },
];

export const HAIR_SERVICES: Service[] = [
  { name: "Women's Precision Cut", note: "Tailored to the architecture of your face and the way you live." },
  { name: "Men's Cut", note: "A sharp, considered cut that keeps you looking your best." },
  { name: "Children's Cut", note: "Styled with care — smiles without the fuss." },
  { name: "Bang Trim", note: "Frame the face anew, no full cut required." },
  { name: "Blowout", note: "Smooth, sleek, full of movement — straight from the pages of a magazine." },
  { name: "Brazilian Blowout", note: "Frizz dissolved into smooth, manageable, mirror-like shine." },
  { name: "Express Keratin", note: "Smooth, glossy hair in a fraction of the time, with lasting results." },
  { name: "Kérastase Rituals", note: "Nourishing, transformative treatments that reveal ultimate shine." },
  { name: "Deep Conditioning", note: "Restorative care tailored to bring life back to tired strands." },
  { name: "Extensions", note: "Customized length and volume for natural, luscious results." },
  { name: "Extension Removal", note: "Careful removal that protects the health of your natural hair." },
  { name: "Perm", note: "Texture and body — luscious curls or gentle waves." },
  { name: "Bridal Hair", note: "Elegant, long-lasting hair designed for an unforgettable day." },
  { name: "Special Occasion", note: "Bespoke styling for the evenings that matter." },
  { name: "Updo", note: "Classic, chic or romantic — every twist and pin considered." },
];

export const REVIEWS = [
  {
    quote:
      "My home base is now in Rhode Island, having relocated from Westchester. I make the trip down regularly as I am unwilling to put my head in any other hands.",
    name: "Elizabeth Hecht",
  },
  {
    quote:
      "Vasken has lived and continues to study color all over the world, bringing new and cutting-edge techniques and ideas back to his stylists and straight to the clients.",
    name: "Valerie Constantino",
  },
  {
    quote:
      "Vasken did my hair and he did an incredible job. He is very skilled, kind, and pays attention to every detail. I absolutely love my hair.",
    name: "Google review, 2026",
  },
];

export const GUEST_REVIEWS = [
  {
    quote: "I am a long-time, loyal customer of Vasken Salon. My home base is now in RI having re-located from Westchester in 2014. I make the trip down regularly as I am unwilling to put my head in any other hands. This is a splendid place with exceptional, skillful people.",
    rating: "5 / 5 Stars",
    name: "Elizabeth Hecht",
  },
  {
    quote: "Pleasant experience. Very satisfied with both cut and color. A bit too much of a wait between color and cut. Hairstylist commented that appointments were booked too far apart (??).",
    rating: "5 / 5 Stars",
    name: "Lori Brescia",
  },
  {
    quote: "Look no further- Vasken Salon is your one stop shop for color, cut, style, eyebrows, products and more. Vasken has lived and continues to study color all over the world, bringing new and cutting edge techniques and ideas back to his stylists and straight to the clients of Vasken Salon. The salon is located in City Center in White Plains NY, a prime location...",
    rating: "5 / 5 Stars",
    name: "valerie constantino",
  },
];

export const INSTAGRAM_FILMS = [
  { id: "C53heKTChc3", kind: "reel", title: "The Colorist" },
  { id: "DQSNzxXjaJG", kind: "p", title: "Inside the Salon" },
  { id: "DYP7n28NdQ8", kind: "p", title: "Client Transformation" },
] as const;
