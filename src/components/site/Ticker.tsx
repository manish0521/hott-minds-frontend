import { Flame } from "lucide-react";
import { cn } from "@/lib/utils";

type TickerVariant = "ink" | "blaze";

const VARIANT_CLASS: Record<TickerVariant, string> = {
  ink: "dark bg-background text-foreground border-y",
  blaze: "bg-primary text-ink border-y border-ink/15",
};

const ICON_CLASS: Record<TickerVariant, string> = {
  ink: "text-primary",
  blaze: "text-ink/75",
};

/** Scrolling strip of short facts. Pauses on hover; scrolls at a third of the speed for reduced motion. */
export default function Ticker({
  items,
  variant = "ink",
  className,
}: {
  items: readonly string[];
  variant?: TickerVariant;
  className?: string;
}) {
  // Duplicate items twice per half so wide monitors never expose a trailing gap.
  const expanded = [...items, ...items];

  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {expanded.map((item, idx) => (
        <li key={`${item}-${idx}`} className="flex items-center gap-5 px-5 whitespace-nowrap">
          <span>{item}</span>
          <Flame aria-hidden className={cn("size-4 shrink-0", ICON_CLASS[variant])} />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={cn(
        "font-display overflow-hidden py-3 text-base tracking-wider uppercase sm:text-lg",
        VARIANT_CLASS[variant],
        className
      )}
    >
      <div className="animate-marquee">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
