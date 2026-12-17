import { cn } from "@/lib/utils";

export interface Step {
  title: string;
  body: string;
}

/** Numbered steps with outlined numerals, separated by hairlines instead of boxes. */
export default function ProcessSteps({ steps, className }: { steps: Step[]; className?: string }) {
  return (
    <ol className={cn("grid border-t sm:grid-cols-2 lg:grid-cols-4", className)}>
      {steps.map((step, index) => (
        <li
          key={step.title}
          className="border-b py-8 sm:pr-8 lg:border-b-0 lg:border-l lg:px-6 lg:first:border-l-0 lg:first:pl-0"
        >
          <span
            aria-hidden
            className="font-display block text-6xl leading-none text-transparent [-webkit-text-stroke:1.5px_var(--foreground)]"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-6 text-lg font-semibold">{step.title}</h3>
          <p className="text-muted-foreground mt-2 text-sm leading-6">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}
