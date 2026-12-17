"use client";

/*
 * Storyboard
 * - Open: the panel drops 4px out of the trigger's side and settles from 97%
 *   (180ms ease-out), growing from the point nearest the trigger. Same
 *   surface and motion as the AnimatedSelect menu.
 * - Close: it retraces toward the trigger (120ms ease-in).
 * - Reduced motion: quick fades only.
 *
 * For panels that hold content rather than a list to pick from: calendars,
 * emoji grids, event details, notification feeds.
 */

import { AnimatePresence, motion, type TargetAndTransition, useReducedMotion } from "motion/react";
import {
  cloneElement,
  createContext,
  isValidElement,
  type MutableRefObject,
  type ReactElement,
  type ReactNode,
  type Ref,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { EASE_IN, EASE_OUT } from "@/lib/ease";
import { cn } from "@/lib/utils";
import { usePortalLayout } from "./use-portal-layout";

type Side = "top" | "bottom" | "left" | "right";
type Align = "start" | "center" | "end";

type PopoverContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerId: string;
  contentId: string;
  anchorRef: MutableRefObject<HTMLElement | null>;
  registerTrigger: (node: HTMLElement | null) => void;
  contentRef: MutableRefObject<HTMLDivElement | null>;
};

const PopoverContext = createContext<PopoverContextValue | null>(null);

function usePopover(part: string) {
  const context = useContext(PopoverContext);
  if (!context) throw new Error(`${part} must be inside <AnimatedPopover>.`);
  return context;
}

export type AnimatedPopoverProps = {
  children: ReactNode;
  /** Whether the panel is open (controlled). */
  open?: boolean;
  /** Whether the panel starts open (uncontrolled). */
  defaultOpen?: boolean;
  /** Called with the new open state when the panel opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /** Classes for the wrapper around the trigger. */
  className?: string;
};

/**
 * Owns the open state. Closes on Escape or a press outside the trigger and
 * panel, and hands focus back to the trigger when it was inside the panel.
 */
export function AnimatedPopover({
  children,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  className,
}: AnimatedPopoverProps) {
  const baseId = useId();
  const [root, setRoot] = useState<HTMLDivElement | null>(null);
  const [trigger, setTrigger] = useState<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const open = controlledOpen ?? internalOpen;

  const setOpen = useCallback(
    (next: boolean) => {
      if (controlledOpen === undefined) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [controlledOpen, onOpenChange]
  );

  // A trigger registers itself through AnimatedPopoverTrigger. When something
  // else already wraps the element (a tooltip, say), the wrapper box stands
  // in so the panel always has an anchor.
  const anchorRef = useMemo<MutableRefObject<HTMLElement | null>>(
    () => ({ current: trigger ?? root }),
    [root, trigger]
  );

  const close = useCallback(() => {
    setOpen(false);
    const focused = document.activeElement;
    if (focused instanceof HTMLElement && contentRef.current?.contains(focused))
      (trigger ?? root)?.focus();
  }, [root, setOpen, trigger]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!root?.contains(target) && !contentRef.current?.contains(target)) close();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open, root, close]);

  const context = useMemo<PopoverContextValue>(
    () => ({
      open,
      setOpen,
      triggerId: `${baseId}-trigger`,
      contentId: `${baseId}-content`,
      anchorRef,
      registerTrigger: setTrigger,
      contentRef,
    }),
    [open, setOpen, baseId, anchorRef]
  );

  return (
    <PopoverContext.Provider value={context}>
      <div ref={setRoot} className={cn("relative inline-flex", className)}>
        {children}
      </div>
    </PopoverContext.Provider>
  );
}

function mergeRefs<T>(...refs: Array<Ref<T> | undefined>) {
  return (node: T | null) => {
    for (const ref of refs) {
      if (typeof ref === "function") ref(node);
      else if (ref) (ref as MutableRefObject<T | null>).current = node;
    }
  };
}

export type AnimatedPopoverTriggerProps = {
  /** One element; a press on it opens or closes the panel. */
  children: ReactElement;
};

/** Wraps one element and toggles the panel when it is pressed. */
export function AnimatedPopoverTrigger({ children }: AnimatedPopoverTriggerProps) {
  const popover = usePopover("AnimatedPopoverTrigger");
  const child = children as ReactElement<Record<string, unknown>>;
  const onClick = child?.props?.onClick as ((event: unknown) => void) | undefined;
  const childRef = (child?.props as { ref?: Ref<HTMLElement> } | undefined)?.ref;
  const ref = useMemo(
    () => mergeRefs(childRef, popover.registerTrigger),
    [childRef, popover.registerTrigger]
  );
  if (!isValidElement(children)) return children;

  return cloneElement(child, {
    id: popover.triggerId,
    ref,
    onClick: (event: unknown) => {
      onClick?.(event);
      popover.setOpen(!popover.open);
    },
    "aria-haspopup": "dialog",
    "aria-expanded": popover.open,
    "aria-controls": popover.open ? popover.contentId : undefined,
  });
}

export type AnimatedPopoverContentProps = {
  children: ReactNode;
  /** Side of the trigger the panel opens on. Top and bottom flip to fit. Default bottom. */
  side?: Side;
  /** Edge of the trigger the panel lines up with. Default end. */
  align?: Align;
  /** Space between the trigger and the panel, in px. Default 8. */
  sideOffset?: number;
  /** Runs once the panel is placed and visible, for moving focus inside it. */
  onOpenAutoFocus?: (content: HTMLDivElement) => void;
  className?: string;
};

/** The panel, portalled to the body and kept inside the viewport. */
export function AnimatedPopoverContent(props: AnimatedPopoverContentProps) {
  const popover = usePopover("AnimatedPopoverContent");
  // Portals need the document, so they wait until after hydration.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>{popover.open ? <Panel key="panel" {...props} /> : null}</AnimatePresence>,
    document.body
  );
}

const EDGE = 8;

function place(
  layout: NonNullable<ReturnType<typeof usePortalLayout>>,
  side: Side,
  align: Align,
  offset: number
) {
  const { trigger: t, content: c } = layout;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const clamp = (value: number, size: number, max: number) =>
    Math.min(Math.max(value, EDGE), Math.max(EDGE, max - size - EDGE));
  const along = (start: number, triggerSize: number, size: number) =>
    align === "start"
      ? start
      : align === "center"
        ? start + (triggerSize - size) / 2
        : start + triggerSize - size;

  if (side === "left" || side === "right") {
    const left = side === "right" ? t.left + t.width + offset : t.left - offset - c.width;
    const top = clamp(along(t.top, t.height, c.height), c.height, vh);
    return {
      side,
      left: clamp(left, c.width, vw),
      top,
      maxHeight: undefined,
      origin: `${side === "right" ? "left" : "right"} ${t.top + t.height / 2 - top}px`,
    };
  }

  const below = vh - t.top - t.height - offset - EDGE;
  const above = t.top - offset - EDGE;
  const resolved =
    c.height > (side === "top" ? above : below) &&
    (side === "top" ? below : above) > (side === "top" ? above : below)
      ? side === "top"
        ? "bottom"
        : "top"
      : side;
  const room = resolved === "top" ? above : below;
  const height = Math.min(c.height, room);
  const top = resolved === "bottom" ? t.top + t.height + offset : t.top - offset - height;
  const left = clamp(along(t.left, t.width, c.width), c.width, vw);
  return {
    side: resolved,
    left,
    top,
    maxHeight: c.height > room ? room : undefined,
    origin: `${t.left + t.width / 2 - left}px ${resolved === "bottom" ? "top" : "bottom"}`,
  };
}

function panelMotion(reduce: boolean | null, side: Side) {
  const travel = {
    top: { y: 4 },
    bottom: { y: -4 },
    left: { x: 4 },
    right: { x: -4 },
  }[side];
  const closed: TargetAndTransition = reduce
    ? { opacity: 0 }
    : { opacity: 0, scale: 0.97, ...travel };
  return {
    initial: closed,
    animate: {
      opacity: 1,
      x: 0,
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

function Panel({
  children,
  side = "bottom",
  align = "end",
  sideOffset = 8,
  onOpenAutoFocus,
  className,
}: AnimatedPopoverContentProps) {
  const popover = usePopover("AnimatedPopoverContent");
  const reduce = useReducedMotion();
  const layout = usePortalLayout(popover.anchorRef, popover.contentRef, true);
  const placed = layout ? place(layout, side, align, sideOffset) : null;
  const focused = useRef(false);

  useEffect(() => {
    if (!placed || focused.current || !popover.contentRef.current) return;
    focused.current = true;
    onOpenAutoFocus?.(popover.contentRef.current);
  }, [placed, onOpenAutoFocus, popover.contentRef]);

  return (
    <motion.div
      ref={popover.contentRef}
      id={popover.contentId}
      role="dialog"
      aria-labelledby={popover.triggerId}
      {...panelMotion(reduce, placed?.side ?? side)}
      style={{
        left: placed?.left ?? 0,
        top: placed?.top ?? 0,
        maxHeight: placed?.maxHeight,
        transformOrigin: placed?.origin,
        visibility: placed ? undefined : "hidden",
      }}
      className={cn(
        "border-border bg-background text-foreground fixed z-[120] overflow-auto rounded-2xl border",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
