"use client";

/*
 * Storyboard
 * - Open: the menu drops 4px out of the trigger and settles from 97% (180ms
 *   ease-out), growing from the trigger's edge; the chevron turns over.
 * - Move: a soft highlight glides between rows as the pointer or the keys
 *   move (160ms ease-out). The chosen row keeps a checkmark on the right.
 * - Choose: the check pops in, the menu closes back toward the trigger
 *   (120ms), and the trigger's label rolls to the new value.
 * - Reduced motion: no travel or scale, just quick fades.
 *
 *  Parts
 *    animated-select.tsx           root: value, open state, registry, form
 *    animated-select-trigger.tsx   trigger button and value
 *    animated-select-content.tsx   portalled menu, search, empty state
 *    animated-select-item.tsx      item, group, separator
 *    animated-select-keyboard.ts   arrow keys, paging, typeahead
 *    use-anchored-position.ts      placement, flip, viewport clamp
 */

import { type ReactNode, useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import {
  AnimatedSelectContext,
  type AnimatedSelectContextValue,
  type AnimatedSelectEntry,
} from "./animated-select-context";

export type AnimatedSelectProps = {
  children: ReactNode;
  /** Selected item value (controlled). */
  value?: string;
  /** Item value selected first (uncontrolled); a form reset restores it. */
  defaultValue?: string;
  /** Called with the item value when the user picks an item. */
  onValueChange?: (value: string) => void;
  /** Whether the menu is open (controlled). */
  open?: boolean;
  /** Whether the menu starts open (uncontrolled). */
  defaultOpen?: boolean;
  /** Called with the new open state when the menu opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /** Submits the value with a form under this name. */
  name?: string;
  /** The id of a form elsewhere on the page to submit with. */
  form?: string;
  /** Blocks an empty form submit and marks the trigger invalid. */
  required?: boolean;
  /** Disables the trigger and keeps the menu closed. */
  disabled?: boolean;
  /** Marks the field as failing validation. */
  invalid?: boolean;
  /** Decides whether an item matches the search. Defaults to "contains". */
  filter?: (textValue: string, query: string) => boolean;
};

const contains = (text: string, query: string) =>
  text.toLowerCase().includes(query.trim().toLowerCase());

/** Owns the value, the open state, and what each item shows. */
export function AnimatedSelect({
  children,
  value: controlledValue,
  defaultValue,
  onValueChange,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  name,
  form,
  required = false,
  disabled = false,
  invalid = false,
  filter = contains,
}: AnimatedSelectProps) {
  const baseId = useId();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const value = controlledValue ?? internalValue;
  const open = !disabled && (controlledOpen ?? internalOpen);
  const [query, setQuery] = useState("");
  const [activeValue, setActiveValue] = useState<string>();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const entries = useRef(new Map<string, AnimatedSelectEntry>());
  const [, setVersion] = useState(0);
  // Set when a required, empty select stops a form submit; picking clears it.
  const [missing, setMissing] = useState(false);

  const setOpen = useCallback(
    (next: boolean, { refocus = true, active }: { refocus?: boolean; active?: string } = {}) => {
      if (next) {
        setQuery("");
        setActiveValue(active);
      }
      if (controlledOpen === undefined) setInternalOpen(next);
      onOpenChange?.(next);
      if (!next && refocus) triggerRef.current?.focus({ preventScroll: true });
    },
    [controlledOpen, onOpenChange]
  );

  const choose = useCallback(
    (next: string) => {
      if (controlledValue === undefined) setInternalValue(next);
      setMissing(false);
      onValueChange?.(next);
      setOpen(false);
    },
    [controlledValue, onValueChange, setOpen]
  );

  // Text and state changes re-render the trigger; a new label element for the
  // same text is stored quietly, since every render makes one.
  const register = useCallback((key: string, entry: AnimatedSelectEntry) => {
    const previous = entries.current.get(key);
    entries.current.set(key, entry);
    if (
      !previous ||
      previous.textValue !== entry.textValue ||
      previous.disabled !== entry.disabled ||
      previous.icon !== entry.icon
    ) {
      setVersion((version) => version + 1);
    }
  }, []);

  // Counted, not flagged: while the menu plays its exit, its items are still
  // mounted beside the closed-state copies, and the first to leave must not
  // erase a label the other still provides.
  const holders = useRef(new Map<string, number>());
  const retain = useCallback((key: string) => {
    holders.current.set(key, (holders.current.get(key) ?? 0) + 1);
  }, []);
  const unregister = useCallback((key: string) => {
    const left = (holders.current.get(key) ?? 1) - 1;
    if (left > 0) {
      holders.current.set(key, left);
      return;
    }
    holders.current.delete(key);
    if (entries.current.delete(key)) setVersion((version) => version + 1);
  }, []);

  const matches = useCallback(
    (textValue: string) => !query.trim() || filter(textValue, query),
    [filter, query]
  );

  // A form reset puts an uncontrolled select back to its first value.
  useEffect(() => {
    const owner = inputRef.current?.form;
    if (!owner) return;
    const reset = () => {
      setInternalValue(defaultValue);
      setMissing(false);
    };
    owner.addEventListener("reset", reset);
    return () => owner.removeEventListener("reset", reset);
  }, [defaultValue]);

  let matchCount = 0;
  for (const entry of entries.current.values()) {
    if (matches(entry.textValue)) matchCount += 1;
  }

  const context: AnimatedSelectContextValue = useMemo(
    () => ({
      value,
      open,
      setOpen,
      choose,
      disabled,
      invalid: invalid || missing,
      required,
      triggerId: `${baseId}-trigger`,
      listId: `${baseId}-list`,
      optionId: (option: string) => `${baseId}-option-${option.replace(/\s+/g, "-")}`,
      triggerRef,
      query,
      setQuery,
      activeValue,
      setActiveValue,
      register,
      retain,
      unregister,
      entry: (option) => (option === undefined ? undefined : entries.current.get(option)),
      enabledValues: () =>
        [...entries.current].filter(([, item]) => !item.disabled).map(([key]) => key),
      matches,
      matchCount,
    }),
    [
      value,
      open,
      setOpen,
      choose,
      disabled,
      invalid,
      missing,
      required,
      baseId,
      query,
      activeValue,
      register,
      retain,
      unregister,
      matches,
      matchCount,
    ]
  );

  return (
    <AnimatedSelectContext.Provider value={context}>
      {children}
      {name || required ? (
        // Takes part in forms: submits the value and blocks an empty required
        // submit. The browser's bubble would point at this hidden field, so
        // the trigger shows the error and takes focus instead.
        <input
          ref={inputRef}
          aria-hidden="true"
          tabIndex={-1}
          name={name}
          form={form}
          required={required}
          disabled={disabled}
          value={value ?? ""}
          onChange={() => {}}
          onInvalid={(event) => {
            event.preventDefault();
            setMissing(true);
            triggerRef.current?.focus();
          }}
          // Code that focuses "the first input" in a field lands here, so
          // pass focus on to the trigger.
          onFocus={() => triggerRef.current?.focus()}
          className="pointer-events-none absolute size-px opacity-0"
        />
      ) : null}
    </AnimatedSelectContext.Provider>
  );
}
