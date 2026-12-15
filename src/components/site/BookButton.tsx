import { ArrowUpRight } from "lucide-react";
import { BOOKING_URL } from "@/lib/salon";
import { cn } from "@/lib/utils";

export function BookButton({ className, label = "Book an appointment", tone = "solid" }: { className?: string; label?: string; tone?: "solid" | "outline" | "cream" }) {
  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "group inline-flex items-center gap-4 rounded-full px-7 py-4 eyebrow transition-colors duration-500",
        tone === "solid" && "bg-primary text-primary-foreground hover:bg-cream hover:text-ink",
        tone === "outline" && "border border-primary text-primary hover:bg-primary hover:text-primary-foreground",
        tone === "cream" && "bg-cream text-ink hover:bg-ink hover:text-cream",
        className,
      )}
    >
      {label}
      <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}
