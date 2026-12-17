"use client";

import Link from "next/link";
import {
  AnimatePresence,
  motion,
  type Transition,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { type ReactNode, type RefObject, useState } from "react";
import { Button, ButtonLink } from "@/components/motion/button";
import { EASE_OUT, SPRING_PANEL } from "@/lib/ease";
import { useHydratedReducedMotion } from "@/lib/hooks/use-hydrated-reduced-motion";
import { cn } from "@/lib/utils";

export type SimpleNavItem = {
  /** Unique key used to mark the active link. */
  id: string;
  /** Text shown for the link. */
  label: string;
  /** Link target; http URLs open in a new tab. */
  href: string;
};

export type NavbarSimpleProps = {
  /** Brand name shown at the left of the bar. */
  brand: ReactNode;
  /** Link target for the brand. */
  brandHref?: string;
  /** Logo shown before the brand name. */
  brandMark?: ReactNode;
  /** Links shown in the bar. */
  items: SimpleNavItem[];
  /** Id of the active link; when set, clicks no longer change it. */
  activeId?: string;
  /** Text on the call-to-action button. */
  ctaLabel: string;
  /** Link target for the call-to-action button. */
  ctaHref: string;
  /** Optional scroll container. Omit to follow the page scroll. */
  scrollContainerRef?: RefObject<HTMLElement | null>;
  className?: string;
};

const MotionLink = motion.create(Link);

const MENU_TRANSITION: Transition = {
  duration: 0.2,
  ease: EASE_OUT,
};

export function NavbarSimple({
  brand,
  brandHref = "/",
  brandMark,
  items,
  activeId,
  ctaLabel,
  ctaHref,
  scrollContainerRef,
  className,
}: NavbarSimpleProps) {
  const reduce = useHydratedReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [internalActive, setInternalActive] = useState(activeId ?? items[0]?.id ?? "");
  const currentActive = activeId ?? internalActive;
  const { scrollY } = useScroll(scrollContainerRef ? { container: scrollContainerRef } : undefined);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 8);
  });

  const selectItem = (id: string) => {
    if (activeId === undefined) setInternalActive(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={cn(
        "pointer-events-none sticky top-0 z-50 w-full border-b transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || mobileOpen
          ? "border-border bg-background/88 supports-[backdrop-filter]:bg-background/78 backdrop-blur-xl"
          : "border-border/60 bg-background/70 backdrop-blur-sm",
        className
      )}
    >
      <nav
        aria-label="Primary"
        className="pointer-events-auto mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-5 px-4 sm:px-6 lg:px-8"
      >
        <div className="flex min-w-0 items-center gap-7">
          <Link
            href={brandHref}
            onClick={() => setMobileOpen(false)}
            className="text-foreground focus-visible:ring-ring flex min-w-0 shrink-0 items-center gap-2.5 rounded-md outline-none focus-visible:ring-2"
          >
            {brandMark}
            <span className="truncate">{brand}</span>
          </Link>

          <div className="hidden items-center md:flex">
            {items.map((item) => {
              const external = item.href.startsWith("http");
              const active = currentActive === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer noopener" : undefined}
                  aria-current={active ? "page" : undefined}
                  onClick={() => selectItem(item.id)}
                  className={cn(
                    "focus-visible:bg-muted relative flex min-h-10 items-center rounded-md px-3 text-sm font-medium transition-colors outline-none",
                    "after:bg-primary after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:origin-left after:transition-transform after:duration-300",
                    active
                      ? "text-foreground after:scale-x-100"
                      : "text-muted-foreground hover:text-foreground after:scale-x-0"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <ButtonLink
            href={ctaHref}
            variant="primary"
            size="sm"
            className="hidden h-9 rounded-full sm:inline-flex"
          >
            {ctaLabel}
          </ButtonLink>
          <Button
            variant="plain"
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="text-foreground focus-visible:ring-foreground/25 grid size-10 place-items-center outline-none focus-visible:ring-2 md:hidden"
          >
            <span className="relative block h-3.5 w-4.5">
              <motion.span
                initial={false}
                animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                transition={reduce ? { duration: 0 } : SPRING_PANEL}
                className="absolute top-0 left-0 h-px w-full bg-current"
              />
              <motion.span
                initial={false}
                animate={{
                  opacity: mobileOpen ? 0 : 1,
                  scaleX: mobileOpen ? 0.5 : 1,
                }}
                transition={reduce ? { duration: 0 } : MENU_TRANSITION}
                className="absolute top-1.5 left-0 h-px w-full bg-current"
              />
              <motion.span
                initial={false}
                animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                transition={reduce ? { duration: 0 } : SPRING_PANEL}
                className="absolute bottom-0 left-0 h-px w-full bg-current"
              />
            </span>
          </Button>
        </div>
      </nav>

      <AnimatePresence initial={false}>
        {mobileOpen ? (
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={reduce ? { duration: 0 } : MENU_TRANSITION}
            className="border-border/55 bg-background/96 pointer-events-auto absolute inset-x-0 top-full border-b px-4 py-3 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto grid max-w-7xl gap-1">
              {items.map((item, index) => {
                const active = currentActive === item.id;
                return (
                  <MotionLink
                    key={item.id}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => selectItem(item.id)}
                    initial={reduce ? false : { opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={
                      reduce
                        ? { duration: 0 }
                        : {
                            duration: 0.18,
                            delay: index * 0.025,
                            ease: EASE_OUT,
                          }
                    }
                    className={cn(
                      "focus-visible:bg-muted flex min-h-11 items-center rounded-lg px-3 text-sm font-medium transition-colors outline-none",
                      active
                        ? "bg-muted text-foreground"
                        : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </MotionLink>
                );
              })}
              <ButtonLink
                href={ctaHref}
                variant="primary"
                size="md"
                className="mt-2 h-9 w-full rounded-full sm:hidden"
              >
                {ctaLabel}
              </ButtonLink>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
