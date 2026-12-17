"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/motion/button";
import { EASE_OUT } from "@/lib/ease";
import { useHydratedReducedMotion } from "@/lib/hooks/use-hydrated-reduced-motion";
import { cn } from "@/lib/utils";

export type FooterWordmarkLink = {
  /** Visible link text. */
  label: string;
  /** URL the link points to. */
  href: string;
  /** Opens in a new tab when true. */
  external?: boolean;
};
export type FooterWordmarkColumn = {
  /** Heading shown above the column's links. */
  title: string;
  /** Links listed in the column. */
  links: FooterWordmarkLink[];
};
export type FooterWordmarkProps = {
  /** Brand name shown by the logo and as the giant bottom wordmark. */
  brand: string;
  /** First line of the heading. */
  headline: string;
  /** Muted second line shown under the headline. */
  secondaryLine?: string;
  /** Button shown under the heading. Set to null to hide it. */
  action?: FooterWordmarkLink | null;
  /** Titled link columns shown beside the heading. */
  columns: FooterWordmarkColumn[];
  /** Logo mark shown before the brand name. */
  logo?: ReactNode;
  /** Copyright line shown under the brand. */
  copyright: string;
  /** Short location or sign-off line shown under the copyright. */
  location?: string;
  /** Extra content under the copyright, such as a policy line. */
  children?: ReactNode;
  /** Classes for the giant wordmark (font and colour). */
  wordmarkClassName?: string;
  className?: string;
};

function FooterLink({ link, className }: { link: FooterWordmarkLink; className: string }) {
  if (link.external || !link.href.startsWith("/")) {
    return (
      <a
        href={link.href}
        {...(link.external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
        className={className}
      >
        {link.label}
      </a>
    );
  }
  return (
    <Link href={link.href} className={className}>
      {link.label}
    </Link>
  );
}
export function FooterWordmark({
  brand,
  headline,
  secondaryLine,
  action = null,
  columns,
  logo,
  copyright,
  location,
  children,
  wordmarkClassName,
  className,
}: FooterWordmarkProps) {
  const reduce = useHydratedReducedMotion();
  return (
    <footer
      className={cn("bg-primary/10 text-foreground isolate w-full overflow-hidden", className)}
    >
      <div className="border-border bg-background relative z-10 rounded-b-3xl border-b">
        <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-12 px-4 pt-12 pb-10 sm:px-6 sm:pt-16 lg:grid-cols-12 lg:gap-y-14 lg:px-8">
          <div className="lg:col-span-5">
            <h2 className="font-display max-w-md text-4xl leading-[0.95] text-balance uppercase sm:text-5xl">
              {headline}
              <span className="text-highlight block">{secondaryLine}</span>
            </h2>
            {action ? (
              <ButtonLink
                href={action.href}
                {...(action.external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                className="mt-6 h-10 gap-2 px-5"
              >
                {action.label}
                <ArrowUpRight aria-hidden className="size-4" />
              </ButtonLink>
            ) : null}
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3 lg:col-span-7">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h3 className="text-muted-foreground border-border mb-3 border-b pb-2 text-xs font-semibold tracking-[0.16em] uppercase">
                  {column.title}
                </h3>
                <ul className="space-y-0.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <FooterLink
                        link={link}
                        className="text-foreground/90 hover:text-primary focus-visible:outline-ring inline-flex min-h-9 items-center rounded-full text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
                      />
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          <div className="border-border/60 flex flex-col justify-between gap-4 border-t pt-6 sm:flex-row sm:items-end lg:col-span-12">
            <div>
              <div className="mb-2 flex items-center gap-2.5">
                {logo ? <span aria-hidden>{logo}</span> : null}
                <span className="font-display text-lg tracking-wide uppercase">{brand}</span>
              </div>
              <p className="text-muted-foreground text-xs leading-5">{copyright}</p>
              {location ? (
                <p className="text-muted-foreground text-xs leading-5">{location}</p>
              ) : null}
            </div>
            <div className="sm:text-right">{children}</div>
          </div>
        </div>
      </div>
      <div aria-hidden className="w-full overflow-hidden pt-5 sm:pt-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={reduce ? { opacity: 1, y: 0 } : undefined}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={reduce ? { duration: 0 } : { duration: 0.8, ease: EASE_OUT }}
        >
          <svg
            aria-hidden="true"
            // Tall enough for Anton's caps (~0.87em) plus overshoot, with a little room under the baseline.
            viewBox={`0 18 ${Math.max(160, brand.length * 78)} 128`}
            className={cn(
              "text-background dark:text-foreground/80 block h-auto w-full overflow-visible",
              wordmarkClassName
            )}
          >
            <text
              x="0"
              y="136"
              textLength={Math.max(160, brand.length * 78)}
              lengthAdjust="spacingAndGlyphs"
              fill="currentColor"
              className="font-display text-9xl"
            >
              {brand}
            </text>
          </svg>
        </motion.div>
      </div>
    </footer>
  );
}
