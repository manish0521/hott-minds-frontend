"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { ButtonLink } from "@/components/motion/button";
import { SPRING_PANEL } from "@/lib/ease";
import { cn } from "@/lib/utils";
import { usePageStage } from "./use-page-stage";

/* ─────────────────────────────────────────────────────────
 * EDITORIAL PAGE STORYBOARD
 *
 *    0ms   masthead and home link are available
 *   70ms   issue marker and copy enter
 *  180ms   oversized numerals rise independently
 *  340ms   footer note and secondary action resolve
 * ───────────────────────────────────────────────────────── */
const TIMING = {
  copy: 70,
  numerals: 180,
  footer: 340,
} as const;

const STAGES = Object.values(TIMING);
const DIGITS = [
  { id: "hundreds", value: "4" },
  { id: "tens", value: "0" },
  { id: "ones", value: "4" },
] as const;

export type NotFoundAction = {
  label: string;
  href: string;
};

export type NotFoundEditorialProps = {
  /** Small label above the heading. */
  kicker: string;
  /** Page heading (h1). */
  title: string;
  /** Short line under the heading. */
  body?: string;
  /** Buttons; the first is the primary action. */
  actions: readonly NotFoundAction[];
  /** Small label in the corner of the numeral panel. */
  panelNote?: string;
  className?: string;
};

export function NotFoundEditorial({
  kicker,
  title,
  body,
  actions,
  panelNote = "Missing page",
  className,
}: NotFoundEditorialProps) {
  const { stage, reduce } = usePageStage(STAGES);

  return (
    <section
      className={cn(
        "bg-background text-foreground flex min-h-[680px] w-full flex-col overflow-hidden",
        className
      )}
    >
      <div className="grid flex-1 grid-rows-[auto_1fr] lg:grid-cols-[0.38fr_0.62fr] lg:grid-rows-1">
        <motion.div
          initial={reduce ? false : { opacity: 0, x: -16 }}
          animate={{
            opacity: stage >= 1 ? 1 : 0,
            x: stage >= 1 ? 0 : -16,
          }}
          transition={reduce ? { duration: 0 } : SPRING_PANEL}
          className="border-border/60 flex flex-col justify-between border-b p-6 sm:p-10 lg:border-r lg:border-b-0 lg:p-12"
        >
          <div>
            <p className="text-highlight text-xs font-semibold tracking-[0.2em] uppercase">
              {kicker}
            </p>
            <h1 className="font-display mt-6 max-w-sm text-5xl leading-[0.92] text-balance uppercase md:text-6xl">
              {title}
            </h1>
            {body ? (
              <p className="text-muted-foreground mt-5 max-w-sm text-base leading-7 text-pretty">
                {body}
              </p>
            ) : null}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {actions.map((action, index) => (
              <ButtonLink
                key={action.href}
                href={action.href}
                size="lg"
                variant={index === 0 ? "primary" : "outline"}
              >
                {action.label}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </ButtonLink>
            ))}
          </div>
        </motion.div>

        <div className="bg-primary text-primary-foreground [container-type:inline-size] relative flex min-h-[380px] items-end overflow-hidden px-3 pt-10 sm:min-h-[470px] sm:px-6 lg:min-h-0">
          <div
            aria-hidden="true"
            className="absolute inset-0 [background-image:linear-gradient(to_right,color-mix(in_oklch,var(--primary-foreground)_22%,transparent)_1px,transparent_1px)] [background-size:25%_100%] opacity-30"
          />
          <div className="relative flex w-full items-end justify-between overflow-hidden">
            {DIGITS.map((digit, index) => (
              <motion.span
                key={digit.id}
                initial={reduce ? false : { opacity: 0, y: "26%" }}
                animate={{
                  opacity: stage >= 2 ? 1 : 0,
                  y: stage >= 2 ? 0 : "26%",
                }}
                transition={reduce ? { duration: 0 } : { ...SPRING_PANEL, delay: index * 0.06 }}
                className="font-display text-[34cqi] leading-[0.85]"
              >
                {digit.value}
              </motion.span>
            ))}
          </div>
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: stage >= 3 ? 1 : 0 }}
            transition={{ duration: reduce ? 0 : 0.3 }}
            className="text-primary-foreground/60 absolute top-5 right-5 max-w-36 text-right font-mono text-xs leading-5 tracking-[0.16em] uppercase sm:top-8 sm:right-8"
          >
            {panelNote}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
