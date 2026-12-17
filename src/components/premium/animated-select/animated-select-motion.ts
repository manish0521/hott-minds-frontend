import type { TargetAndTransition, Transition } from "motion/react";
import { EASE_IN, EASE_OUT } from "@/lib/ease";

/*
 * Storyboard
 * - Open: the menu drops 4px out of the pill and settles from 97% (180ms
 *   ease-out), growing from the trigger's edge; the chevron turns over.
 * - Move: a soft highlight glides between rows as the pointer or arrow keys
 *   move (160ms ease-out). The chosen row keeps a checkmark on the right.
 * - Choose: the check pops in, the menu closes back toward the pill (120ms),
 *   and the trigger's label rolls to the new value.
 * - Reduced motion: no travel or scale, just quick fades.
 */

type Reduce = boolean | null;

export function menuMotion(reduce: Reduce, side: "top" | "bottom") {
  const travel = side === "bottom" ? -4 : 4;
  const closed: TargetAndTransition = reduce
    ? { opacity: 0 }
    : { opacity: 0, y: travel, scale: 0.97 };
  return {
    initial: closed,
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: reduce ? 0.1 : 0.18, ease: EASE_OUT },
    },
    exit: {
      ...closed,
      transition: { duration: reduce ? 0.08 : 0.12, ease: EASE_IN },
    },
  };
}

export const highlightTransition = (reduce: Reduce): Transition =>
  reduce ? { duration: 0 } : { duration: 0.16, ease: EASE_OUT };

export const labelSwap = (reduce: Reduce) => ({
  initial: reduce ? { opacity: 0 } : { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.18, ease: EASE_OUT } },
  exit: reduce
    ? { opacity: 0, transition: { duration: 0.08 } }
    : { opacity: 0, y: -6, transition: { duration: 0.12, ease: EASE_IN } },
});
