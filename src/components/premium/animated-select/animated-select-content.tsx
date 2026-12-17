"use client";

import { Search } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import {
  type KeyboardEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { Input } from "@/components/motion/input";
import { useDismiss } from "@/lib/hooks/use-dismiss";
import { cn } from "@/lib/utils";
import { CollectingContext, HighlightContext, useAnimatedSelect } from "./animated-select-context";
import { createTypeahead, enabledValues, KEY_MOVES, step } from "./animated-select-keyboard";
import { menuMotion } from "./animated-select-motion";
import { useAnchoredPosition } from "./use-anchored-position";

export type AnimatedSelectContentProps = {
  children: ReactNode;
  /** Adds a search field above the items, for long lists. */
  searchable?: boolean;
  /** Placeholder and accessible label for the search field. Defaults to "Search". */
  searchPlaceholder?: string;
  /** Shown when a search matches nothing. */
  emptyText?: ReactNode;
  /** Space between the trigger and the menu, in px. */
  sideOffset?: number;
  /** The menu is at least this wide, and never narrower than the trigger. */
  minWidth?: number;
  /** Line the menu up with the trigger's start edge, centre, or end edge. Default start. */
  align?: "start" | "center" | "end";
  /** Side of the trigger the menu prefers; it flips when the other has more room. Default bottom. */
  side?: "top" | "bottom";
  /** Tallest the menu gets in px, shrunk to fit the viewport. Defaults to 320. */
  maxHeight?: number;
  /** Where the menu mounts. Defaults to the nearest `[data-portal-container]`, else the body. */
  container?: HTMLElement | null;
  className?: string;
};

/**
 * The menu. While closed it renders its items invisibly so the trigger knows
 * their labels; while open it portals out of any scrolling container.
 */
export function AnimatedSelectContent({
  children,
  searchable = false,
  searchPlaceholder = "Search",
  emptyText = "Nothing matches",
  sideOffset = 6,
  minWidth = 208,
  align = "start",
  side = "bottom",
  maxHeight = 320,
  container,
  className,
}: AnimatedSelectContentProps) {
  const select = useAnimatedSelect("AnimatedSelectContent");
  const position = useAnchoredPosition(select.triggerRef, select.open, {
    gap: sideOffset,
    minWidth,
    maxHeight,
    align,
    side,
  });
  // Portals need the document, so they wait until after hydration.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <>
      {select.open ? null : (
        <CollectingContext.Provider value={true}>{children}</CollectingContext.Provider>
      )}
      {!mounted
        ? null
        : createPortal(
            <AnimatePresence>
              {select.open && position ? (
                <Menu
                  key="menu"
                  position={position}
                  searchable={searchable}
                  searchPlaceholder={searchPlaceholder}
                  emptyText={emptyText}
                  className={className}
                >
                  {children}
                </Menu>
              ) : null}
            </AnimatePresence>,
            container ??
              select.triggerRef.current?.closest<HTMLElement>("[data-portal-container]") ??
              document.body
          )}
    </>
  );
}

type MenuProps = {
  children: ReactNode;
  position: NonNullable<ReturnType<typeof useAnchoredPosition>>;
  searchable: boolean;
  searchPlaceholder: string;
  emptyText: ReactNode;
  className?: string;
};

function Menu({
  children,
  position,
  searchable,
  searchPlaceholder,
  emptyText,
  className,
}: MenuProps) {
  const select = useAnimatedSelect("AnimatedSelectContent");
  const reduce = useReducedMotion();
  const highlightId = useId();
  const menuRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const typeahead = useRef(createTypeahead());
  const { activeValue, setActiveValue, value, setOpen, choose } = select;
  const activeId = activeValue ? select.optionId(activeValue) : undefined;

  // Keep the highlight on something listed: on open the chosen item (else the
  // first that can be picked), and the first match as a search narrows.
  const { query } = select;
  useEffect(() => {
    const values = enabledValues(listRef.current);
    if (activeValue !== undefined && values.includes(activeValue)) return;
    const start = query.trim() ? undefined : value;
    // An empty string is a real value (an "Unassigned" item, say).
    setActiveValue(start !== undefined && values.includes(start) ? start : values[0]);
  }, [query, activeValue, value, setActiveValue]);

  useEffect(() => {
    (searchable ? searchRef.current : listRef.current)?.focus({
      preventScroll: true,
    });
  }, [searchable]);

  useEffect(() => {
    if (!activeId) return;
    document.getElementById(activeId)?.scrollIntoView({ block: "nearest" });
  }, [activeId]);

  const inside = useCallback((target: Element) => Boolean(menuRef.current?.contains(target)), []);
  useDismiss(true, () => setOpen(false, { refocus: false }), select.triggerRef, {
    escape: false,
    ignore: inside,
  });

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.nativeEvent.isComposing) return;
    const move = KEY_MOVES[event.key];
    if (move) {
      event.preventDefault();
      setActiveValue(step(enabledValues(listRef.current), activeValue, move));
    } else if (event.key === "Enter" || (!searchable && event.key === " ")) {
      event.preventDefault();
      if (activeValue !== undefined) choose(activeValue);
    } else if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
    } else if (event.key === "Tab") {
      event.preventDefault();
      setOpen(false);
    } else if (!searchable && event.key.length === 1) {
      const match = typeahead.current(
        event.key,
        enabledValues(listRef.current),
        (option) => select.entry(option)?.textValue ?? "",
        activeValue
      );
      if (match) setActiveValue(match);
    }
  };

  return (
    <motion.div
      ref={menuRef}
      {...menuMotion(reduce, position.side)}
      style={{
        left: position.left,
        width: position.width,
        top: position.top,
        bottom: position.bottom,
        maxHeight: position.maxHeight,
        transformOrigin: position.side === "bottom" ? "top" : "bottom",
      }}
      className={cn(
        "border-border bg-background text-foreground fixed z-[120] flex flex-col overflow-hidden rounded-2xl border",
        className
      )}
    >
      {searchable ? (
        <div className="border-border shrink-0 border-b p-1.5">
          <Input
            ref={searchRef}
            type="text"
            role="combobox"
            aria-label={searchPlaceholder}
            aria-controls={select.listId}
            aria-expanded
            aria-autocomplete="list"
            aria-activedescendant={activeId}
            autoComplete="off"
            spellCheck={false}
            placeholder={searchPlaceholder}
            value={select.query}
            onChange={select.setQuery}
            onKeyDown={onKeyDown}
            leftIcon={<Search aria-hidden="true" className="size-4" />}
            classNames={{ field: "h-9 border-0 bg-transparent" }}
          />
        </div>
      ) : null}
      <div
        ref={listRef}
        id={select.listId}
        role="listbox"
        aria-labelledby={select.triggerId}
        aria-activedescendant={searchable ? undefined : activeId}
        aria-required={select.required || undefined}
        tabIndex={searchable ? undefined : -1}
        onKeyDown={searchable ? undefined : onKeyDown}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-1 outline-none"
      >
        <HighlightContext.Provider value={highlightId}>
          <LayoutGroup id={highlightId}>{children}</LayoutGroup>
        </HighlightContext.Provider>
        {select.matchCount === 0 ? (
          <p className="text-muted-foreground px-3 py-6 text-center text-sm">{emptyText}</p>
        ) : null}
      </div>
    </motion.div>
  );
}
