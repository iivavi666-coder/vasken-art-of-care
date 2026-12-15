import alinda from "@/assets/artist-alinda.webp.asset.json";
import arta from "@/assets/artist-arta.webp.asset.json";
import aysen from "@/assets/artist-aysen.webp.asset.json";
import lisa from "@/assets/artist-lisa.webp.asset.json";
import mauro from "@/assets/artist-mauro.webp.asset.json";
import profile from "@/assets/hair-blonde-profile-web.webp.asset.json";
import front from "@/assets/hair-blonde-front-web.webp.asset.json";
import red from "@/assets/hair-red-web.webp.asset.json";
import long from "@/assets/hair-long-blonde-web.webp.asset.json";
import golden from "@/assets/hair-golden-web.webp.asset.json";
import layers from "@/assets/hair-brunette-layers-web.webp.asset.json";
import honey from "@/assets/hair-honey-blonde-web.webp.asset.json";
import waves from "@/assets/hair-brunette-waves-web.webp.asset.json";
import fiery from "@/assets/client-fiery-red.mp4.asset.json";
import fieryPoster from "@/assets/client-fiery-red-poster.jpg.asset.json";
import confidence from "@/assets/founder-confidence.mp4.asset.json";
import confidencePoster from "@/assets/founder-confidence-poster.jpg.asset.json";
import technique from "@/assets/founder-color-technique.mp4.asset.json";
import techniquePoster from "@/assets/founder-color-technique-poster.jpg.asset.json";
import hairFlow from "@/assets/hair-flow.mp4.asset.json";
import hairFlowPoster from "@/assets/hair-flow-poster.webp.asset.json";
import glossyWaves from "@/assets/glossy-waves.mp4.asset.json";
import glossyWavesPoster from "@/assets/glossy-waves-poster.webp.asset.json";
import careMotion from "@/assets/care-in-motion.mp4.asset.json";
import careMotionPoster from "@/assets/care-in-motion-poster.webp.asset.json";
import sculptural from "@/assets/sculptural-hair.mp4.asset.json";
import sculpturalPoster from "@/assets/sculptural-hair-poster.webp.asset.json";
import styling from "@/assets/styling-ritual.mp4.asset.json";
import stylingPoster from "@/assets/styling-ritual-poster.webp.asset.json";
import brunetteEditorial from "@/assets/editorial-brunette.webp.asset.json";
import hairDetailEditorial from "@/assets/editorial-hair-detail.webp.asset.json";
import blackHairEditorial from "@/assets/editorial-black-hair.webp.asset.json";
import wavesEditorial from "@/assets/editorial-waves.webp.asset.json";
import interiorHero from "@/assets/salon-lighter-hero.webp.asset.json";
import interiorIsland from "@/assets/salon-lighter-island.webp.asset.json";
import interiorReception from "@/assets/salon-lighter-reception.webp.asset.json";
import interiorPendant from "@/assets/salon-lighter-pendant.webp.asset.json";
import interiorStation from "@/assets/salon-lighter-station.webp.asset.json";
import interiorShampoo from "@/assets/salon-lighter-shampoo.webp.asset.json";

import journalDimensional from "@/assets/journal-dimensional-blonde-web.webp.asset.json";
import journalGolden from "@/assets/journal-golden-blonde-web.webp.asset.json";
import journalBlended from "@/assets/journal-blended-highlights-web.webp.asset.json";
import journalDetail from "@/assets/journal-blonde-detail-web.webp.asset.json";
import icyBlonde from "@/assets/journal-icy-blonde-vasken.mp4.asset.json";
import icyBlondePoster from "@/assets/journal-icy-blonde-before-after.jpg.asset.json";

/** AI-refined interior references, not unedited documentary photographs. */
export const SALON_INTERIOR = {
  hero: interiorHero.url,
  island: interiorIsland.url,
  reception: interiorReception.url,
  pendant: interiorPendant.url,
  station: interiorStation.url,
  shampoo: interiorShampoo.url,
};

/** Supplied editorial references, intentionally separate from confirmed salon work. */
export const EDITORIAL_FILMS = {
  flow: { src: hairFlow.url, poster: hairFlowPoster.url, title: "Fluid movement" },
  waves: { src: glossyWaves.url, poster: glossyWavesPoster.url, title: "The shape of shine" },
  care: { src: careMotion.url, poster: careMotionPoster.url, title: "Care in motion" },
  sculptural: { src: sculptural.url, poster: sculpturalPoster.url, title: "Sculptural movement" },
  styling: { src: styling.url, poster: stylingPoster.url, title: "The styling ritual" },
};
export const EDITORIAL_PHOTOS = [
  { src: brunetteEditorial.url, alt: "Editorial study of smooth brunette hair" },
  { src: hairDetailEditorial.url, alt: "Editorial close-up of flowing brunette hair" },
  { src: blackHairEditorial.url, alt: "Editorial study of sculptural black hair" },
  { src: wavesEditorial.url, alt: "Editorial close-up of glossy dark waves" },
] as const;
export const NEW_CLIENT_FILM = { src: fiery.url, poster: fieryPoster.url, title: "From blonde to fiery red" };
export const NEW_FOUNDER_FILMS = [
  { src: confidence.url, poster: confidencePoster.url, title: "Confidence, at the chair" },
  { src: technique.url, poster: techniquePoster.url, title: "Beyond the foil" },
];
export const ARTIST_PORTRAITS: Record<string, string | undefined> = {
  alinda: alinda.url,
  arta: arta.url,
  aysen: aysen.url,
  lisa: lisa.url,
  mauro: mauro.url,
};
export const SALON_WORK = [
  { src: layers.url, alt: "Brunette layers with warm highlights from Vasken Salon" },
  { src: honey.url, alt: "Honey blonde styling from Vasken Salon" },
  { src: waves.url, alt: "Rich brunette waves from Vasken Salon" },
  { src: profile.url, alt: "Dimensional blonde in side profile, photographed at Vasken Salon" },
  { src: front.url, alt: "Blonde styling photographed at Vasken Salon" },
  { src: long.url, alt: "Long blonde hair photographed from behind at Vasken Salon" },
  { src: golden.url, alt: "Golden blonde waves photographed at Vasken Salon" },
  { src: red.url, alt: "Red hair color from the salon's original collection" },
];

/** Real highlight work from the salon's Instagram; 1350x1800 originals. */
export const HIGHLIGHT_WORK = [
  { src: journalDimensional.url, alt: "Dimensional blonde highlights from Vasken Salon in White Plains" },
  { src: journalGolden.url, alt: "Golden blonde highlights and layers from Vasken Salon" },
  { src: journalBlended.url, alt: "Softly blended highlights and waves from Vasken Salon" },
  { src: journalDetail.url, alt: "Side view of golden blonde highlights styled at Vasken Salon" },
] as const;
export const ICY_BLONDE_FILM = {
  src: icyBlonde.url,
  poster: icyBlondePoster.url,
  title: "Icy blonde, by Vasken",
};

/** Openers for the service search pages: real salon work where it shows the service, the salon itself otherwise. */
export const SERVICE_PAGE_HERO: Record<string, { src: string; alt: string; neutral?: boolean } | undefined> = {
  balayage: { src: honey.url, alt: "Honey blonde styling from Vasken Salon", neutral: true },
  "hair-color": { src: red.url, alt: "Red hair color from the salon's original collection", neutral: true },
  "color-correction": { src: golden.url, alt: "Golden blonde waves photographed at Vasken Salon", neutral: true },
  haircuts: { src: layers.url, alt: "Brunette layers with warm highlights from Vasken Salon", neutral: true },
  blowouts: { src: long.url, alt: "Long blonde hair photographed from behind at Vasken Salon", neutral: true },
  "keratin-treatment": { src: interiorStation.url, alt: "A styling station at Vasken Salon" },
  "hair-treatments": { src: interiorShampoo.url, alt: "The softly lit shampoo lounge at Vasken Salon" },
  "hair-extensions": { src: interiorIsland.url, alt: "The styling island at Vasken Salon" },
};
export const SERVICE_PAGE_FILM: Record<string, typeof NEW_CLIENT_FILM | undefined> = {
  "hair-color": NEW_CLIENT_FILM,
};
