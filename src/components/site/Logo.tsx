import { cn } from "@/lib/utils";

/**
 * The owner's wordmark from the business card: light, widely spaced letters over a short hairline.
 * It takes the surrounding text color, as the card does (red on ivory, white on red).
 */
export function Logo({ className, size = "md" }: { className?: string; size?: "md" | "lg" }) {
  return (
    <span className={cn("logo-mark inline-flex flex-col items-center leading-none", className)}>
      <span className={cn("pl-[0.5em] tracking-[0.5em]", size === "lg" ? "text-4xl md:text-7xl" : "text-[1.05rem] md:text-[1.25rem]")}>
        VASKEN
      </span>
      <span aria-hidden="true" className={cn("w-[1.3em] bg-current", size === "lg" ? "my-[0.42em] h-px text-4xl md:text-7xl" : "my-[0.42em] h-px text-[1.05rem] md:text-[1.25rem]")} />
      <span className={cn("pl-[0.72em] tracking-[0.72em]", size === "lg" ? "text-base md:text-[2rem]" : "text-[0.5rem] md:text-[0.58rem]")}>
        SALON
      </span>
    </span>
  );
}
