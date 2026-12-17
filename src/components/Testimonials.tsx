import { Star } from "lucide-react";
import Eyebrow from "@/components/site/Eyebrow";
import type { Testimonial } from "@/types";

interface TestimonialsProps {
  eyebrow: string;
  /** Headline renders as: {titleLine1} / {titleLine2} */
  titleLine1: string;
  titleLine2: string;
  testimonials: Testimonial[];
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

/** Customer review cards set on an editorial ink band using semantic theme tokens. */
export default function Testimonials({
  eyebrow,
  titleLine1,
  titleLine2,
  testimonials,
}: TestimonialsProps) {
  // Placeholder reviews are for layout review only; never publish them.
  const visible =
    process.env.NODE_ENV === "production"
      ? testimonials.filter((t) => !t.isPlaceholder)
      : testimonials;

  if (visible.length === 0) return null;

  return (
    <section className="dark bg-background text-foreground border-border halftone border-t py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className="font-display mt-3 text-4xl leading-[0.92] uppercase sm:text-6xl">
              {titleLine1} <span className="text-highlight">{titleLine2}.</span>
            </h2>
          </div>
          <div className="bg-card border-border inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-xs font-medium">
            <span className="flex gap-0.5" aria-hidden>
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} className="fill-primary text-primary size-3.5" />
              ))}
            </span>
            <span className="text-muted-foreground">5.0 local Chicago event orders</span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {visible.map((testimonial, index) => (
            <figure
              key={`${testimonial.name}-${index}`}
              className="bg-card border-border flex flex-col justify-between rounded-2xl border p-6 sm:p-7"
            >
              <div>
                <div
                  className="flex gap-1"
                  role="img"
                  aria-label={`${testimonial.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      className={`size-4 ${
                        i < testimonial.rating
                          ? "fill-primary text-primary"
                          : "text-muted-foreground/30 fill-transparent"
                      }`}
                    />
                  ))}
                </div>

                <blockquote className="text-foreground/90 mt-5 text-base leading-7 text-pretty">
                  “{testimonial.quote}”
                </blockquote>
              </div>

              <figcaption className="border-border mt-6 flex items-center gap-3 border-t pt-5">
                <span className="bg-primary text-primary-foreground flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-bold tracking-wider">
                  {getInitials(testimonial.name)}
                </span>
                <span className="min-w-0">
                  <span className="text-foreground block truncate text-sm font-semibold">
                    {testimonial.name}
                  </span>
                  <span className="text-muted-foreground block truncate text-xs">
                    {testimonial.detail}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
