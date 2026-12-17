"use client";

import {
  type ComponentType,
  createContext,
  type ReactNode,
  type RefObject,
  useContext,
} from "react";

/** What an item tells the root, so the trigger can show it while closed. */
export type AnimatedSelectEntry = {
  /** Text used for search and typeahead. */
  textValue: string;
  /** What the trigger shows once this item is chosen. */
  label: ReactNode;
  icon?: ComponentType<{ className?: string }>;
  disabled: boolean;
};

export type AnimatedSelectContextValue = {
  value: string | undefined;
  open: boolean;
  /**
   * Opens or closes. Opening can start the highlight on a given item; closing
   * moves focus back to the trigger unless told not to.
   */
  setOpen: (open: boolean, options?: { refocus?: boolean; active?: string }) => void;
  choose: (value: string) => void;
  disabled: boolean;
  invalid: boolean;
  required: boolean;
  triggerId: string;
  listId: string;
  optionId: (value: string) => string;
  triggerRef: RefObject<HTMLButtonElement | null>;
  query: string;
  setQuery: (query: string) => void;
  activeValue: string | undefined;
  setActiveValue: (value: string | undefined) => void;
  /** Stores what an item shows. Called on every render of the item. */
  register: (value: string, entry: AnimatedSelectEntry) => void;
  /** Counts a mounted item; pair each with one `unregister`. */
  retain: (value: string) => void;
  unregister: (value: string) => void;
  entry: (value: string | undefined) => AnimatedSelectEntry | undefined;
  /** Every enabled item's value, in the order the items render. */
  enabledValues: () => string[];
  /** Whether an item's text passes the current search. */
  matches: (textValue: string) => boolean;
  /** How many items pass the current search. */
  matchCount: number;
};

export const AnimatedSelectContext = createContext<AnimatedSelectContextValue | null>(null);

export function useAnimatedSelect(part: string) {
  const context = useContext(AnimatedSelectContext);
  if (!context) throw new Error(`${part} must be inside <AnimatedSelect>.`);
  return context;
}

/**
 * True while the content is closed and its children render only to tell the
 * root their labels. Items and decorations render nothing in that pass.
 */
export const CollectingContext = createContext(false);

/** Set by a group so its heading can hide when the search leaves it empty. */
export const GroupContext = createContext<{
  report: (value: string, visible: boolean) => void;
} | null>(null);

/** Shared by every row in one open menu, so the highlight glides between them. */
export const HighlightContext = createContext("");
