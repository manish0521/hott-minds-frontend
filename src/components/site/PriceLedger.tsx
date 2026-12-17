import { cn } from "@/lib/utils";

export interface LedgerRow {
  label: string;
  price: string;
  note?: string;
}

/** Price list set like a printed rate card: name, dotted leader, price. */
export default function PriceLedger({
  rows,
  className,
}: {
  rows: LedgerRow[];
  className?: string;
}) {
  return (
    <dl className={cn("border-y", className)}>
      {rows.map((row) => (
        <div key={row.label} className="flex items-baseline gap-4 border-b py-4 last:border-b-0">
          <dt className="min-w-0">
            <span className="font-display block text-xl uppercase sm:text-2xl">{row.label}</span>
            {row.note ? (
              <span className="text-muted-foreground mt-0.5 block text-sm">{row.note}</span>
            ) : null}
          </dt>
          <span
            aria-hidden
            className="border-border-strong mb-1.5 min-w-6 flex-1 border-b-2 border-dotted"
          />
          <dd className="font-display text-highlight text-2xl tabular-nums sm:text-3xl">
            {row.price}
          </dd>
        </div>
      ))}
    </dl>
  );
}
