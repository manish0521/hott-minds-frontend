import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

export function MatrixComparisonValue({
  value,
  emphasized = false,
}: {
  value: boolean | string | undefined;
  emphasized?: boolean;
}) {
  if (typeof value === "string") return <span className="text-foreground text-sm">{value}</span>;
  if (value === undefined)
    return <span className="text-muted-foreground text-xs">Not specified</span>;
  return (
    <span
      className={cn(
        "text-foreground inline-flex size-7 items-center justify-center rounded-full",
        emphasized && value ? "bg-accent/25" : "bg-muted"
      )}
    >
      {value ? (
        <Check className="size-3.5" aria-hidden="true" />
      ) : (
        <Minus className="text-muted-foreground size-3.5" aria-hidden="true" />
      )}
      <span className="sr-only">{value ? "Included" : "Not included"}</span>
    </span>
  );
}
