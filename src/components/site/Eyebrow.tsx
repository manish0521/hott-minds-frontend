import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Small uppercase label above a heading, in readable brand orange. */
export default function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("text-highlight text-xs font-semibold tracking-[0.2em] uppercase", className)}>
      {children}
    </p>
  );
}
