"use client";

import { Check, Copy } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/motion/button";
import { SPRING_SWAP } from "@/lib/ease";

/** Copies an address to the clipboard and confirms with a check. */
export function ContactCopyEmail({ email }: { email: string }) {
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <Button
      aria-label={copied ? "Email copied" : `Copy ${email}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => setCopied(false), 1600);
        } catch {
          // Clipboard can be blocked; the address stays visible to copy.
        }
      }}
      size="icon"
      type="button"
      variant="ghost"
    >
      <span className="relative grid size-4 place-items-center">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            animate={{ scale: 1, opacity: 1 }}
            className="absolute inset-0 grid place-items-center"
            exit={{ scale: 0.4, opacity: 0 }}
            initial={{ scale: reduce ? 1 : 0.4, opacity: 0 }}
            key={copied ? "done" : "copy"}
            transition={reduce ? { duration: 0 } : SPRING_SWAP}
          >
            {copied ? (
              <Check aria-hidden className="size-4" />
            ) : (
              <Copy aria-hidden className="size-4" />
            )}
          </motion.span>
        </AnimatePresence>
      </span>
    </Button>
  );
}
