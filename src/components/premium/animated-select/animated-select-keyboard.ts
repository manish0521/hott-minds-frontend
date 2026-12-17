const ENABLED = '[role="option"]:not([aria-disabled="true"])';
const PAGE = 8;
const TYPEAHEAD_RESET_MS = 600;

export function enabledValues(list: HTMLElement | null) {
  if (!list) return [];
  return [...list.querySelectorAll<HTMLElement>(ENABLED)].map(
    (option) => option.dataset.value ?? ""
  );
}

export type MoveTarget = "next" | "prev" | "first" | "last" | "pageDown" | "pageUp";

export const KEY_MOVES: Record<string, MoveTarget> = {
  ArrowDown: "next",
  ArrowUp: "prev",
  Home: "first",
  End: "last",
  PageDown: "pageDown",
  PageUp: "pageUp",
};

export function step(values: string[], active: string | undefined, target: MoveTarget) {
  if (!values.length) return undefined;
  const at = active === undefined ? -1 : values.indexOf(active);
  const last = values.length - 1;
  const index = {
    next: at < 0 ? 0 : Math.min(at + 1, last),
    prev: at < 0 ? last : Math.max(at - 1, 0),
    first: 0,
    last,
    pageDown: Math.min(Math.max(at, 0) + PAGE, last),
    pageUp: Math.max(at - PAGE, 0),
  }[target];
  return values[index];
}

/**
 * Type-to-select: letters typed within a short window build a prefix, and the
 * first option after the active one that starts with it wins. Repeating one
 * letter cycles through the options that start with it.
 */
export function createTypeahead() {
  let buffer = "";
  let at = 0;
  return (
    key: string,
    values: string[],
    textOf: (value: string) => string,
    active: string | undefined
  ) => {
    const now = performance.now();
    buffer = now - at > TYPEAHEAD_RESET_MS ? key : buffer + key;
    at = now;
    const repeated = [...buffer].every((char) => char === buffer[0]);
    const prefix = (repeated ? buffer[0] : buffer).toLowerCase();
    const start = active === undefined ? 0 : values.indexOf(active) + 1;
    const ordered = [...values.slice(start), ...values.slice(0, start)];
    return ordered.find((value) => textOf(value).toLowerCase().startsWith(prefix));
  };
}
