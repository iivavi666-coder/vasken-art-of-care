import { cn } from "@/lib/utils";

/** The original Vasken lockup — bold VASKEN with a fine SALON beneath — set with crafted spacing. */
export function Logo({ className, size = "md" }: { className?: string; size?: "md" | "lg" }) {
  return (
    <span className={cn("inline-flex flex-col items-center leading-none", className)}>
      <span className={cn("font-display font-semibold tracking-[0.04em]", size === "lg" ? "text-6xl md:text-8xl" : "text-[1.35rem] md:text-[1.6rem]")}>
        VASKEN
      </span>
      <span className="mt-[0.18em] flex w-full items-center gap-[0.5em]">
        <span className="h-px flex-1 bg-primary" />
        <span className={cn("font-display font-light tracking-[0.42em] pl-[0.42em]", size === "lg" ? "text-xl md:text-3xl" : "text-[0.6rem] md:text-[0.68rem]")}>
          SALON
        </span>
        <span className="h-px flex-1 bg-primary" />
      </span>
    </span>
  );
}
