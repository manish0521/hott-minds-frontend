"use client";

import { ArrowUpRight, MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import { ButtonLink } from "@/components/motion/button";
import { useHydratedReducedMotion } from "@/lib/hooks/use-hydrated-reduced-motion";
import { cn } from "@/lib/utils";
import type { FaqItem } from "./faq-data";
import { FaqDisclosureList } from "./faq-disclosure-list";
import { FAQ_LOAD_CONTAINER, FAQ_LOAD_ITEM } from "./faq-motion";

export type FaqSupport = {
  /** Small label in the card. */
  label: string;
  /** Card heading. */
  title: string;
  /** Short line under the heading. */
  body: string;
  /** Button in the card. */
  action: { label: string; href: string };
};

export type FaqSplitProps = {
  /** Small label above the title. */
  eyebrow: string;
  /** Heading in the sticky left column. */
  title: string;
  /** Supporting text under the heading. */
  description?: string;
  /** Numbered questions; the first opens by default. */
  items: readonly FaqItem[];
  /** Help card under the heading. Omit to hide it. */
  support?: FaqSupport;
  /** Id for the section, used for in-page links. */
  id?: string;
  className?: string;
};

export function FaqSplit({
  eyebrow,
  title,
  description,
  items,
  support,
  id,
  className,
}: FaqSplitProps) {
  const reduce = useHydratedReducedMotion();

  return (
    <section
      id={id}
      className={cn("bg-background text-foreground w-full py-20 lg:py-24", className)}
    >
      <motion.div
        initial={reduce ? false : "hidden"}
        animate={reduce ? "show" : undefined}
        whileInView="show"
        viewport={{ once: true, amount: 0.12 }}
        variants={FAQ_LOAD_CONTAINER}
        className="mx-auto grid w-full max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8"
      >
        <motion.div
          variants={FAQ_LOAD_ITEM}
          className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start"
        >
          <p className="text-highlight text-xs font-semibold tracking-[0.2em] uppercase">
            {eyebrow}
          </p>
          <h2 className="font-display mt-4 max-w-md text-5xl leading-[0.92] text-balance uppercase sm:text-6xl">
            {title}
          </h2>
          {description ? (
            <p className="text-muted-foreground mt-5 max-w-md text-base leading-7 text-pretty">
              {description}
            </p>
          ) : null}

          {support ? (
            <div className="border-border bg-card mt-10 max-w-md rounded-2xl border p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="border-border bg-background text-muted-foreground grid size-10 shrink-0 place-items-center rounded-full border">
                  <MessageCircle className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-muted-foreground text-xs font-medium tracking-[0.14em] uppercase">
                    {support.label}
                  </p>
                  <p className="mt-1 text-xl font-medium">{support.title}</p>
                </div>
              </div>
              <p className="text-muted-foreground mt-4 max-w-sm text-sm leading-6 text-pretty">
                {support.body}
              </p>
              <ButtonLink
                href={support.action.href}
                variant="outline"
                size="sm"
                className="bg-background mt-5 h-9 rounded-full px-4"
              >
                {support.action.label}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          ) : null}
        </motion.div>

        <motion.div variants={FAQ_LOAD_ITEM} className="lg:col-span-7">
          <FaqDisclosureList items={items} defaultValue={items[0]?.id} numbered loadDelay={0.18} />
        </motion.div>
      </motion.div>
    </section>
  );
}
