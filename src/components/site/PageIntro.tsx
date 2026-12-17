import Image from "next/image";
import type { ReactNode } from "react";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import Eyebrow from "@/components/site/Eyebrow";
import type { Crumb } from "@/lib/structured-data";
import { cn } from "@/lib/utils";

export interface IntroFact {
  value: string;
  label: string;
}

interface PageIntroProps {
  trail: Crumb[];
  eyebrow: string;
  title: ReactNode;
  /** Direct answer to the page's main question (40–60 words) — the first thing crawlers and people read. */
  answer: string;
  actions?: ReactNode;
  facts?: IntroFact[];
  image?: { src: string; alt: string; caption?: string };
  className?: string;
}

/** Inner-page hero: breadcrumbs, H1, answer-first summary, actions, and a framed photo. */
export default function PageIntro({
  trail,
  eyebrow,
  title,
  answer,
  actions,
  facts,
  image,
  className,
}: PageIntroProps) {
  return (
    <section className={cn("border-b", className)}>
      <div className="mx-auto max-w-7xl px-4 pt-6 pb-12 sm:px-6 lg:px-8 lg:pb-16">
        <Breadcrumbs trail={trail} />
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div
            className={cn(
              "flex flex-col justify-between",
              image ? "lg:col-span-7" : "lg:col-span-10"
            )}
          >
            <div>
              <Eyebrow>{eyebrow}</Eyebrow>
              <h1 className="font-display mt-4 text-[clamp(2.75rem,5vw,4.75rem)] leading-[0.9] text-balance uppercase">
                {title}
              </h1>
              <p className="text-foreground/80 mt-6 max-w-2xl text-base leading-7 text-pretty sm:text-lg sm:leading-8">
                {answer}
              </p>
              {actions ? (
                <div className="mt-7 flex flex-wrap items-center gap-3">{actions}</div>
              ) : null}
            </div>
            {facts ? (
              <dl className="border-border mt-10 grid max-w-xl grid-cols-3 border-t pt-5">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="border-border flex flex-col-reverse border-r pr-3 last:border-r-0 [&:not(:first-child)]:pl-4"
                  >
                    <dt className="text-muted-foreground mt-1 text-xs">{fact.label}</dt>
                    <dd className="font-display text-2xl leading-none tabular-nums sm:text-3xl">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>
          {image ? (
            <figure className="bg-card border-border-strong mx-auto flex w-full max-w-md flex-col overflow-hidden rounded-2xl border p-2.5 lg:col-span-5 lg:max-w-none">
              <div className="bg-paper relative aspect-square w-full overflow-hidden rounded-xl lg:aspect-auto lg:min-h-80 lg:flex-1">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 28rem, 90vw"
                  className="object-cover"
                />
              </div>
              {image.caption ? (
                <figcaption className="text-muted-foreground px-2 pt-3 pb-1 text-xs leading-5">
                  {image.caption}
                </figcaption>
              ) : null}
            </figure>
          ) : null}
        </div>
      </div>
    </section>
  );
}
