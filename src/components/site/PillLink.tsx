import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type PillLinkProps = ComponentProps<typeof Link> & {
  variant?: "primary" | "outline";
  size?: "md" | "lg";
};

const VARIANT = {
  primary: "bg-primary text-primary-foreground hover:bg-blaze-hot",
  outline: "border border-border-strong bg-transparent text-foreground hover:bg-muted/60",
} as const;

const SIZE = {
  md: "h-10 px-5 text-sm",
  lg: "h-12 px-6 text-base",
} as const;

/** Internal link styled like the beUI button, with client-side navigation. */
export default function PillLink({
  variant = "primary",
  size = "lg",
  className,
  ...props
}: PillLinkProps) {
  return (
    <Link
      className={cn(
        "press inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors select-none",
        VARIANT[variant],
        SIZE[size],
        className
      )}
      {...props}
    />
  );
}
