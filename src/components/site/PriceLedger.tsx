import { cn } from "@/lib/utils";

export interface LedgerRow {
  label: string;
  price: string;
  note?: string;
}

/** Price list set like a printed rate card: name, dotted leader, price. */
export default function PriceLedger({
  rows,
  title,
  badge,
  footer,
  framed = false,
  className,
}: {
  rows: LedgerRow[];
  title?: string;
  badge?: string;
  footer?: React.ReactNode;
  framed?: boolean;
  className?: string;
}) {
  const list = (
    <dl className={cn(!framed && "border-y", !framed && className)}>
      {rows.map((row) => (
        <div
          key={row.label}
          className="border-border flex items-baseline gap-4 border-b py-3.5 first:pt-0 last:border-b-0 last:pb-0 sm:py-4"
        >
          <dt className="min-w-0">
            <span className="font-display block text-xl leading-tight uppercase sm:text-2xl">
              {row.label}
            </span>
            {row.note ? (
              <span className="text-muted-foreground mt-0.5 block text-xs sm:text-sm">
                {row.note}
              </span>
            ) : null}
          </dt>
          <span
            aria-hidden
            className="border-border-strong mb-1.5 min-w-4 flex-1 border-b-2 border-dotted"
          />
          <dd className="font-display text-highlight shrink-0 text-2xl tabular-nums sm:text-3xl">
            {row.price}
          </dd>
        </div>
      ))}
    </dl>
  );

  if (!framed) return list;

  return (
    <div className={cn("bg-card border-border rounded-2xl border p-6 sm:p-8", className)}>
      {title || badge ? (
        <div className="border-border mb-5 flex flex-wrap items-center justify-between gap-2 border-b pb-4">
          {title ? (
            <span className="text-muted-foreground text-xs font-semibold tracking-[0.18em] uppercase">
              {title}
            </span>
          ) : null}
          {badge ? (
            <span className="bg-muted text-foreground rounded-full px-2.5 py-0.5 text-xs font-medium">
              {badge}
            </span>
          ) : null}
        </div>
      ) : null}
      {list}
      {footer ? <div className="border-border mt-5 border-t pt-4">{footer}</div> : null}
    </div>
  );
}
