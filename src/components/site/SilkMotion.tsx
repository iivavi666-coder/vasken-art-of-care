import silk from "@/assets/silk-elegant.jpg";
export function SilkMotion() {
  return <div aria-hidden="true" className="silk-motion pointer-events-none absolute inset-0 overflow-hidden"><img src={silk} alt="" loading="lazy" className="h-full w-full object-cover" /></div>;
}