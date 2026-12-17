"use client";

import { motion } from "motion/react";
import { SPRING_BOUNCE } from "@/lib/ease";
import { useHydratedReducedMotion } from "@/lib/hooks/use-hydrated-reduced-motion";

/** City blocks as [x, y, width, height]. */
const BLOCKS = [
  [24, 22, 70, 44],
  [108, 22, 52, 44],
  [174, 22, 90, 30],
  [278, 22, 98, 54],
  [24, 82, 52, 60],
  [90, 82, 70, 34],
  [278, 92, 60, 40],
  [352, 92, 24, 40],
  [24, 158, 112, 42],
  [214, 150, 50, 50],
  [278, 148, 98, 52],
] as const;

const PIN = { x: 196, y: 108 };

/**
 * A small illustrated city map: blocks, a park, a river, and a pin that
 * drops onto the office with a soft pulse.
 */
export function ContactMapIllustration({ className }: { className?: string }) {
  const reduce = useHydratedReducedMotion();

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 400 220"
    >
      <rect className="fill-muted" height={220} width={400} />

      {/* River and park. */}
      <path
        className="stroke-sky-500/25"
        d="M-10 136 C 60 120, 120 150, 180 140 S 300 112, 410 132"
        strokeLinecap="round"
        strokeWidth={14}
      />
      <rect className="fill-lime-500/20" height={34} rx={10} width={88} x={174} y={64} />
      {[188, 206, 224, 242].map((cx, index) => (
        <circle className="fill-lime-500/35" cx={cx} cy={index % 2 ? 76 : 86} key={cx} r={5} />
      ))}

      {/* Buildings. */}
      {BLOCKS.map(([x, y, width, height]) => (
        <rect
          className="fill-background stroke-border"
          height={height}
          key={`${x}-${y}`}
          rx={8}
          width={width}
          x={x}
          y={y}
        />
      ))}

      {/* Route to the office. */}
      <motion.path
        animate={{ pathLength: 1 }}
        className="stroke-foreground/40"
        d={`M60 210 L60 150 L170 150 L${PIN.x} ${PIN.y + 4}`}
        initial={{ pathLength: reduce ? 1 : 0 }}
        strokeDasharray="4 6"
        strokeLinecap="round"
        strokeWidth={2}
        transition={{
          duration: reduce ? 0 : 1.2,
          delay: 0.3,
          ease: "easeInOut",
        }}
      />

      {/* Pulse under the pin. */}
      {reduce ? null : (
        <motion.circle
          animate={{ r: [6, 26], opacity: [0.35, 0] }}
          className="fill-foreground"
          cx={PIN.x}
          cy={PIN.y + 4}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeOut",
            delay: 1.4,
          }}
        />
      )}

      {/* Pin drops in. */}
      <motion.g
        animate={{ y: 0, opacity: 1 }}
        initial={reduce ? false : { y: -40, opacity: 0 }}
        transition={reduce ? { duration: 0 } : { ...SPRING_BOUNCE, delay: 1 }}
      >
        <path
          className="fill-foreground"
          d={`M${PIN.x} ${PIN.y + 4} C ${PIN.x - 4} ${PIN.y - 6}, ${PIN.x - 14} ${PIN.y - 12}, ${PIN.x - 14} ${PIN.y - 24} A 14 14 0 1 1 ${PIN.x + 14} ${PIN.y - 24} C ${PIN.x + 14} ${PIN.y - 12}, ${PIN.x + 4} ${PIN.y - 6}, ${PIN.x} ${PIN.y + 4} Z`}
        />
        <circle className="fill-background" cx={PIN.x} cy={PIN.y - 24} r={5} />
      </motion.g>
    </svg>
  );
}
