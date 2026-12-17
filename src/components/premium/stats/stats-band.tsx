"use client";

import { motion } from "motion/react";
import { NumberTicker } from "@/components/motion/number-ticker";
import { EASE_OUT } from "@/lib/ease";
import { useHydratedReducedMotion } from "@/lib/hooks/use-hydrated-reduced-motion";
import { cn } from "@/lib/utils";

export type Stat = {
  /** Value the counter rolls up to; decimals shown match the number given. */
  value: number;
  /** Text after the number, such as "%" or "k+". */
  suffix?: string;
  /** Text before the number, such as "$". */
  prefix?: string;
  /** Stat name shown under the number. */
  label: string;
  /** Muted line under the label. Hidden when empty. */
  sub?: string;
};

export type StatsBandProps = {
  /** Small label above the heading. Hidden when empty. */
  eyebrow?: string;
  /** Section heading. Hidden when empty. */
  title?: string;
  /** Supporting text beside the heading. Hidden when empty. */
  description?: string;
  /** Stats in the band; only the first four are shown. */
  stats: Stat[];
  className?: string;
};

export function StatsBand({ eyebrow, title, description, stats, className }: StatsBandProps) {
  const reduceMotion = useHydratedReducedMotion();
  const visibleStats = stats.slice(0, 4);

  return (
    <section className={cn("bg-background text-foreground w-full py-20 lg:py-24", className)}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 18, filter: "blur(8px)" }}
          animate={reduceMotion ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.65, ease: EASE_OUT }}
          className="grid gap-6 md:grid-cols-[1.3fr_0.7fr] md:items-end"
        >
          <div>
            {eyebrow ? (
              <p className="text-highlight text-xs font-semibold tracking-[0.2em] uppercase">
                {eyebrow}
              </p>
            ) : null}
            {title ? (
              <h2 className="font-display mt-4 max-w-2xl text-5xl leading-[0.92] text-balance uppercase sm:text-6xl">
                {title}
              </h2>
            ) : null}
          </div>
          {description ? (
            <p className="text-muted-foreground max-w-md leading-7 text-pretty md:justify-self-end">
              {description}
            </p>
          ) : null}
        </motion.header>

        <motion.div
          initial={reduceMotion ? false : { scaleX: 0 }}
          animate={reduceMotion ? { scaleX: 1 } : undefined}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={
            reduceMotion ? { duration: 0 } : { duration: 0.85, ease: EASE_OUT, delay: 0.08 }
          }
          aria-hidden
          className="bg-border mt-12 h-px origin-left"
        />

        <div className="border-border grid grid-cols-2 border-b lg:grid-cols-4">
          {visibleStats.map((stat, index) => (
            <BandStat
              key={stat.label}
              stat={stat}
              index={index}
              reduceMotion={Boolean(reduceMotion)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function BandStat({
  stat,
  index,
  reduceMotion,
}: {
  stat: Stat;
  index: number;
  reduceMotion: boolean;
}) {
  const decimalPlaces = stat.value.toString().split(".")[1]?.length ?? 0;
  const scale = 10 ** decimalPlaces;

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      animate={reduceMotion ? { opacity: 1, y: 0 } : undefined}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : {
              duration: 0.6,
              ease: EASE_OUT,
              delay: 0.14 + index * 0.07,
            }
      }
      className={cn(
        // Two columns on phones and tablets, one row of four on desktop.
        "border-border relative min-h-44 py-7 sm:min-h-60 sm:px-6 sm:py-10",
        index % 2 === 0 ? "pr-3" : "pl-4",
        index > 1 && "border-t lg:border-t-0",
        index % 2 === 1 && "border-l",
        index > 0 && "lg:border-l"
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <span className="text-muted-foreground font-mono text-xs tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="bg-border h-px w-8" aria-hidden />
      </div>

      <p className="font-display mt-6 text-6xl tabular-nums sm:mt-9 sm:text-7xl">
        <NumberTicker
          value={stat.value * scale}
          prefix={stat.prefix}
          suffix={stat.suffix}
          format={decimalPlaces ? (value) => (value / scale).toFixed(decimalPlaces) : undefined}
          blur
        />
      </p>
      <h3 className="mt-6 text-lg font-medium sm:mt-8 sm:text-xl">{stat.label}</h3>
      {stat.sub ? <p className="text-muted-foreground mt-1 text-sm">{stat.sub}</p> : null}
    </motion.article>
  );
}
