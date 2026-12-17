"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { type KeyboardEvent, type ReactNode, useRef } from "react";
import { Button, type ButtonProps } from "@/components/motion/button";
import { cn } from "@/lib/utils";
import { useAnimatedSelect } from "./animated-select-context";
import { createTypeahead } from "./animated-select-keyboard";
import { labelSwap } from "./animated-select-motion";

export type AnimatedSelectTriggerProps = Omit<
  ButtonProps,
  "variant" | "type" | "value" | "onClick" | "children"
> & {
  /** Defaults to an AnimatedSelectValue with no placeholder. */
  children?: ReactNode;
  /** Show the turning chevron after the value. Default true. */
  chevron?: boolean;
};

/** The pill that opens the menu. Arrow keys or typing open it too. */
export function AnimatedSelectTrigger({
  children,
  chevron = true,
  className,
  onKeyDown,
  "aria-label": ariaLabel,
  "aria-labelledby": labelledBy,
  ...props
}: AnimatedSelectTriggerProps) {
  const select = useAnimatedSelect("AnimatedSelectTrigger");
  const reduce = useReducedMotion();
  const typeahead = useRef(createTypeahead());
  // A name on its own would hide the value. Read both, as a native select
  // does: an outside label then the button's own text, or "Label, value".
  const chosen = select.entry(select.value)?.textValue;
  const naming = labelledBy
    ? { "aria-labelledby": `${labelledBy} ${select.triggerId}` }
    : ariaLabel
      ? { "aria-label": chosen ? `${ariaLabel}, ${chosen}` : ariaLabel }
      : {};

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || select.open) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      select.setOpen(true);
      return;
    }
    // Typing on a closed select opens it on the first match, as native ones do.
    if (event.key.length === 1 && event.key !== " " && !event.metaKey && !event.ctrlKey) {
      const match = typeahead.current(
        event.key,
        select.enabledValues(),
        (value) => select.entry(value)?.textValue ?? "",
        select.value
      );
      select.setOpen(true, { active: match });
    }
  };

  return (
    <Button
      ref={select.triggerRef}
      id={select.triggerId}
      type="button"
      variant="outline"
      disabled={select.disabled}
      aria-haspopup="listbox"
      aria-expanded={select.open}
      aria-controls={select.open ? select.listId : undefined}
      aria-invalid={select.invalid || undefined}
      aria-required={select.required || undefined}
      whileTap={undefined}
      {...props}
      {...naming}
      onClick={() => select.setOpen(!select.open, { refocus: false })}
      onKeyDown={handleKeyDown}
      className={cn(
        "hover:border-foreground/25 h-10 w-56 justify-between gap-2 px-4 text-sm font-normal hover:bg-transparent",
        select.invalid && "border-destructive hover:border-destructive",
        className
      )}
    >
      <span className="relative flex min-w-0 flex-1 items-center overflow-hidden text-left">
        {children ?? <AnimatedSelectValue />}
      </span>
      {chevron ? (
        <motion.span
          aria-hidden="true"
          animate={{ rotate: select.open ? 180 : 0 }}
          transition={reduce ? { duration: 0 } : { duration: 0.2 }}
          className="text-muted-foreground shrink-0"
        >
          <ChevronDown className="size-4" />
        </motion.span>
      ) : null}
    </Button>
  );
}

export type AnimatedSelectValueProps = {
  /** Shown while no item is chosen. */
  placeholder?: ReactNode;
  /** Show the chosen item's icon before its label. Default true. */
  showIcon?: boolean;
  className?: string;
};

/** The chosen item's icon and label, rolling when the value changes. */
export function AnimatedSelectValue({
  placeholder,
  showIcon = true,
  className,
}: AnimatedSelectValueProps) {
  const select = useAnimatedSelect("AnimatedSelectValue");
  const reduce = useReducedMotion();
  const entry = select.entry(select.value);
  const Icon = showIcon ? entry?.icon : undefined;

  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={entry ? select.value : "placeholder"}
        {...labelSwap(reduce)}
        className={cn(
          "flex min-w-0 items-center gap-2",
          !entry && "text-muted-foreground",
          className
        )}
      >
        {Icon ? <Icon className="text-muted-foreground size-4 shrink-0" /> : null}
        <span className="truncate">{entry ? entry.label : placeholder}</span>
      </motion.span>
    </AnimatePresence>
  );
}
