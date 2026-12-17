import { Flame } from "lucide-react";
import { cn } from "@/lib/utils";

/** Scrolling strip of short facts. Pauses on hover; stops for reduced motion. */
export default function Ticker({
  items,
  className,
}: {
  items: readonly string[];
  className?: string;
}) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-6 px-6 whitespace-nowrap">
          <span>{item}</span>
          <Flame aria-hidden className="text-primary size-4" />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={cn(
        "dark bg-background text-foreground font-display overflow-hidden border-y py-3 text-lg tracking-wide uppercase",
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
