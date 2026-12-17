"use client";

import { Minus, Plus } from "lucide-react";
import { motion } from "motion/react";
import { useId, useState } from "react";
import { Button } from "@/components/motion/button";
import { EASE_OUT_CSS, SPRING_LAYOUT } from "@/lib/ease";
import { useHydratedReducedMotion } from "@/lib/hooks/use-hydrated-reduced-motion";
import { cn } from "@/lib/utils";
import type { FaqItem } from "./faq-data";
import { FAQ_LOAD_ITEM, faqListContainer } from "./faq-motion";

export type FaqDisclosureListProps = {
  items: readonly FaqItem[];
  defaultValue?: string | null;
  numbered?: boolean;
  compact?: boolean;
  loadDelay?: number;
  className?: string;
};

export function FaqDisclosureList({
  items,
  defaultValue = null,
  numbered = false,
  compact = false,
  loadDelay = 0.12,
  className,
}: FaqDisclosureListProps) {
  const reduce = useHydratedReducedMotion();
  const baseId = useId();
  const [openId, setOpenId] = useState<string | null>(defaultValue);

  return (
    <motion.div
      initial={reduce ? false : "hidden"}
      animate={"show"}
      variants={faqListContainer(loadDelay)}
      className={cn("border-border border-t", className)}
    >
      {items.map((item, index) => (
        <FaqDisclosureRow
          key={item.id}
          item={item}
          index={index}
          open={openId === item.id}
          numbered={numbered}
          compact={compact}
          reduce={reduce}
          triggerId={`${baseId}-${item.id}-trigger`}
          contentId={`${baseId}-${item.id}-content`}
          onToggle={() => setOpenId(openId === item.id ? null : item.id)}
        />
      ))}
    </motion.div>
  );
}

function FaqDisclosureRow({
  item,
  index,
  open,
  numbered,
  compact,
  reduce,
  triggerId,
  contentId,
  onToggle,
}: {
  item: FaqItem;
  index: number;
  open: boolean;
  numbered: boolean;
  compact: boolean;
  reduce: boolean | null;
  triggerId: string;
  contentId: string;
  onToggle: () => void;
}) {
  return (
    <motion.div
      layout="position"
      variants={FAQ_LOAD_ITEM}
      transition={reduce ? { duration: 0 } : SPRING_LAYOUT}
      className="border-border has-[:focus-visible]:ring-foreground border-b has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-inset"
    >
      <h3 className="m-0">
        <Button
          variant="plain"
          id={triggerId}
          type="button"
          aria-expanded={open}
          aria-controls={contentId}
          onClick={onToggle}
          className={cn(
            "group flex min-h-16 w-full items-start gap-4 py-5 text-left focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none",
            !compact && "sm:min-h-20 sm:py-6"
          )}
        >
          {numbered ? (
            <span className="text-muted-foreground mt-1 w-8 shrink-0 text-xs font-medium tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>
          ) : null}
          <span className="min-w-0 flex-1 text-xl leading-7 font-medium">{item.question}</span>
          <span
            aria-hidden="true"
            className="bg-muted text-muted-foreground group-hover:bg-foreground/10 group-hover:text-foreground mt-0.5 grid size-8 shrink-0 place-items-center rounded-full transition-colors duration-200"
          >
            {open ? <Minus className="size-4" /> : <Plus className="size-4" />}
          </span>
        </Button>
      </h3>

      <section
        id={contentId}
        aria-labelledby={triggerId}
        aria-hidden={!open}
        style={{ transitionTimingFunction: EASE_OUT_CSS }}
        className={cn(
          "grid overflow-hidden transition-[grid-template-rows] duration-300 motion-reduce:transition-none",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            style={{ transitionTimingFunction: EASE_OUT_CSS }}
            className={cn(
              "text-muted-foreground max-w-2xl text-sm leading-6 text-pretty transition-[opacity,transform] duration-200 motion-reduce:transition-none",
              open ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0",
              numbered && "pl-12"
            )}
          >
            <div className={cn("pb-6", !compact && "sm:pb-7")}>{item.answer}</div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
