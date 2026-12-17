"use client";

import { Input } from "@/components/motion/input";
import { cn } from "@/lib/utils";
import type { useContactForm } from "./use-contact-form";

type ContactForm = ReturnType<typeof useContactForm>;

export type ContactFieldsProps = {
  form: ContactForm;
  /** Prefix for field ids. */
  id: string;
  messageLabel?: string;
  messagePlaceholder?: string;
  maxMessage?: number;
  /** Let the message field grow to fill a taller column. */
  fill?: boolean;
};

/** Name, email, and message fields with inline errors and a counter. */
export function ContactFields({
  form,
  id,
  messageLabel = "Message",
  messagePlaceholder = "Give us the useful context…",
  maxMessage = 1000,
  fill = false,
}: ContactFieldsProps) {
  const { values, errors, setField } = form;

  return (
    <div className={cn("space-y-4", fill && "flex flex-1 flex-col")}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          autoComplete="name"
          className="w-full"
          error={errors.name}
          id={`${id}-name`}
          label="Name"
          onChange={(value) => setField("name", value)}
          placeholder="Your name"
          value={values.name}
        />
        <Input
          autoComplete="email"
          className="w-full"
          error={errors.email}
          id={`${id}-email`}
          label="Email"
          onChange={(value) => setField("email", value)}
          placeholder="you@example.com"
          type="email"
          value={values.email}
        />
        <Input
          autoComplete="tel"
          className="w-full sm:col-span-2"
          error={errors.phone}
          id={`${id}-phone`}
          inputMode="tel"
          label="Phone"
          onChange={(value) => setField("phone", value)}
          placeholder="(773) 555-0123"
          type="tel"
          value={values.phone}
        />
      </div>
      <div className={cn(fill && "flex flex-1 flex-col")}>
        <div className="flex items-baseline justify-between gap-3 px-1">
          <label className="text-sm font-medium" htmlFor={`${id}-message`}>
            {messageLabel}
          </label>
          <span className="text-muted-foreground text-xs tabular-nums">
            {values.message.length}/{maxMessage}
          </span>
        </div>
        <textarea
          aria-describedby={errors.message ? `${id}-message-error` : undefined}
          aria-invalid={Boolean(errors.message) || undefined}
          className={cn(
            "bg-background placeholder:text-muted-foreground/60 mt-1.5 block w-full resize-none rounded-2xl border px-4 py-3 text-sm leading-6 transition-colors outline-none",
            fill && "min-h-32 flex-1",
            errors.message ? "border-destructive" : "border-border focus:border-muted-foreground/40"
          )}
          id={`${id}-message`}
          maxLength={maxMessage}
          onChange={(event) => setField("message", event.target.value)}
          placeholder={messagePlaceholder}
          rows={5}
          value={values.message}
        />
        {errors.message ? (
          <p
            className="text-destructive mt-1.5 px-1 text-xs"
            id={`${id}-message-error`}
            role="alert"
          >
            {errors.message}
          </p>
        ) : null}
      </div>
    </div>
  );
}
