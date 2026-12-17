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
      <div className="mx-auto max-w-7xl px-4 pt-6 pb-14 sm:px-6 lg:px-8 lg:pb-20">
        <Breadcrumbs trail={trail} />
        <div className="mt-10 grid items-center gap-12 lg:grid-cols-12">
          <div className={image ? "lg:col-span-7" : "lg:col-span-10"}>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="font-display mt-5 text-[clamp(3rem,7vw,6.25rem)] leading-[0.88] text-balance uppercase">
              {title}
            </h1>
            <p className="text-foreground/80 mt-7 max-w-2xl text-lg leading-8 text-pretty">
              {answer}
            </p>
            {actions ? <div className="mt-8 flex flex-wrap gap-3">{actions}</div> : null}
            {facts ? (
              <dl className="mt-10 grid max-w-xl grid-cols-3 border-t">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-col-reverse border-r py-4 pr-3 last:border-r-0 [&:not(:first-child)]:pl-4"
                  >
                    <dt className="text-muted-foreground mt-1 text-xs">{fact.label}</dt>
                    <dd className="font-display text-2xl tabular-nums sm:text-3xl">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>
          {image ? (
            <figure className="mx-auto w-full max-w-md lg:col-span-5">
              {/* The offset block frames only the photo, so a caption below stays clear of it. */}
              <div className="relative">
                <div
                  aria-hidden
                  className="bg-primary absolute inset-0 translate-x-3 translate-y-3 rounded-[1.75rem]"
                />
                <div className="border-foreground relative aspect-square overflow-hidden rounded-[1.75rem] border-2 bg-white">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 28rem, 90vw"
                    className="object-cover"
                  />
                </div>
              </div>
              {image.caption ? (
                <figcaption className="text-muted-foreground mt-6 text-xs">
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
