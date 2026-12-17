import { cn } from "@/lib/utils";

export interface Step {
  title: string;
  body: string;
}

/** Numbered editorial step cards with outlined numerals. */
export default function ProcessSteps({ steps, className }: { steps: Step[]; className?: string }) {
  return (
    <ol className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-4", className)}>
      {steps.map((step, index) => (
        <li
          key={step.title}
          className="bg-card border-border flex flex-col justify-between rounded-2xl border p-6"
        >
          <div className="flex items-center justify-between gap-4">
            <span
              aria-hidden
              className="font-display block text-5xl leading-none text-transparent [-webkit-text-stroke:1.5px_var(--foreground)]"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <span aria-hidden className="bg-border h-px w-10" />
          </div>
          <div className="mt-8">
            <h3 className="font-display text-2xl leading-tight uppercase">{step.title}</h3>
            <p className="text-muted-foreground mt-2 text-sm leading-6">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
