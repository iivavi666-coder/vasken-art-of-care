import alinda from "@/assets/artist-alinda.webp.asset.json";
import arta from "@/assets/artist-arta.webp.asset.json";
import aysen from "@/assets/artist-aysen.webp.asset.json";
import lisa from "@/assets/artist-lisa.webp.asset.json";
import mauro from "@/assets/artist-mauro.webp.asset.json";
import profile from "@/assets/hair-blonde-profile.jpeg.asset.json";
import front from "@/assets/hair-blonde-front.jpeg.asset.json";
import red from "@/assets/hair-red.jpeg.asset.json";
import long from "@/assets/hair-long-blonde.jpeg.asset.json";
import golden from "@/assets/hair-golden.jpeg.asset.json";
export const ARTIST_PORTRAITS: Record<string, string | undefined> = {
  alinda: alinda.url,
  arta: arta.url,
  aysen: aysen.url,
  lisa: lisa.url,
  mauro: mauro.url,
};
export const SALON_WORK = [
  { src: profile.url, alt: "Dimensional blonde in side profile, photographed at Vasken Salon" },
  { src: front.url, alt: "Blonde styling photographed at Vasken Salon" },
  { src: long.url, alt: "Long blonde hair photographed from behind at Vasken Salon" },
  { src: golden.url, alt: "Golden blonde waves photographed at Vasken Salon" },
  { src: red.url, alt: "Red hair color from the salon's original collection" },
];
