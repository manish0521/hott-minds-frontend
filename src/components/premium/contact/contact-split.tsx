"use client";

import { ArrowUpRight, Check, MapPin } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Button, StatefulButton } from "@/components/motion/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/motion/tabs";
import { EASE_OUT, SPRING_BOUNCE } from "@/lib/ease";
import { useHydratedReducedMotion } from "@/lib/hooks/use-hydrated-reduced-motion";
import { cn } from "@/lib/utils";
import { ContactCopyEmail } from "./contact-copy-email";
import type { ContactChannel, ContactSubmitHandler } from "./contact-data";
import { ContactFields } from "./contact-fields";
import { ContactLocalTime } from "./contact-local-time";
import { ContactMapIllustration } from "./contact-map-illustration";
import { useContactForm } from "./use-contact-form";

export type ContactSplitProps = {
  /** Small pill label above the heading. */
  eyebrow: string;
  /** Section heading. */
  title: string;
  /** Heading level for the title. Use "h1" when the block opens the page. */
  headingLevel?: "h1" | "h2";
  /** Supporting line under the heading. */
  subtext: string;
  /** Office name, address, and IANA time zone for the live local time. */
  office: { city: string; address: string; timeZone: string };
  /** Contact rows listed under the map. */
  channels: readonly ContactChannel[];
  /** Topic tabs above the form; the first is selected on mount. */
  topics: readonly string[];
  /** Placeholder for the message field. */
  messagePlaceholder?: string;
  /** Small print beside the send button. */
  formNote?: string;
  /** Receives the message with the selected topic as `topic`. */
  onSubmit: ContactSubmitHandler;
  className?: string;
};

export function ContactSplit({
  eyebrow,
  title,
  headingLevel = "h2",
  subtext,
  office,
  channels,
  topics,
  messagePlaceholder = "Tell us what you need…",
  formNote = "",
  onSubmit,
  className,
}: ContactSplitProps) {
  const Heading = headingLevel;
  const reduce = useHydratedReducedMotion();
  const id = useId();
  const form = useContactForm(onSubmit);
  const [topic, setTopic] = useState(topics[0] ?? "General");

  return (
    <section className={cn("bg-background text-foreground w-full py-12 sm:py-16", className)}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-border bg-card grid w-full grid-cols-1 gap-2 rounded-3xl border p-2 lg:grid-cols-2">
          <div className="flex flex-col gap-6 p-5 sm:p-7">
            <div>
              <span className="bg-muted text-highlight inline-flex rounded-full px-3 py-1 text-xs font-semibold tracking-[0.16em] uppercase shadow-[inset_0_1px_3px_rgba(0,0,0,0.06)]">
                {eyebrow}
              </span>
              <Heading className="font-display mt-5 text-5xl leading-[0.92] text-balance uppercase sm:text-6xl">
                {title}
              </Heading>
              <p className="text-muted-foreground mt-4 text-base leading-7 text-pretty">
                {subtext}
              </p>
            </div>

            <div className="border-border overflow-hidden rounded-2xl border">
              <ContactMapIllustration className="h-44 w-full" />
              <div className="border-border flex items-center gap-3 border-t p-3">
                <span className="bg-muted grid size-9 shrink-0 place-items-center rounded-full">
                  <MapPin aria-hidden className="size-4" />
                </span>
                <div className="min-w-0 text-sm">
                  <p className="truncate font-medium">{office.city}</p>
                  <p className="text-muted-foreground text-xs leading-5">{office.address}</p>
                  <p className="text-muted-foreground truncate text-xs">
                    <ContactLocalTime timeZone={office.timeZone} />
                  </p>
                </div>
              </div>
            </div>

            <ul className="divide-border border-border divide-y rounded-2xl border">
              {channels.map((channel) => {
                const Icon = channel.icon;
                const isEmail = channel.href.startsWith("mailto:");
                return (
                  <li className="flex items-center gap-3 p-3" key={channel.id}>
                    {Icon ? (
                      <span className="bg-muted grid size-9 shrink-0 place-items-center rounded-full">
                        <Icon aria-hidden className="size-4" />
                      </span>
                    ) : null}
                    <a
                      className="group focus-visible:ring-ring focus-visible:ring-offset-background min-w-0 flex-1 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                      href={channel.href}
                    >
                      <span className="flex items-center gap-1 text-sm font-medium">
                        {channel.label}
                        <ArrowUpRight
                          aria-hidden
                          className="text-muted-foreground size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </span>
                      <span className="text-muted-foreground block truncate text-xs">
                        {channel.value}
                      </span>
                    </a>
                    {isEmail ? <ContactCopyEmail email={channel.value} /> : null}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="border-border rounded-2xl border p-5 sm:p-7">
            <AnimatePresence initial={false} mode="wait">
              {form.done ? (
                <motion.div
                  animate={{ opacity: 1, y: 0 }}
                  className="flex h-full min-h-96 flex-col items-center justify-center text-center"
                  exit={{ opacity: 0 }}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  key="sent"
                  transition={{ duration: 0.35, ease: EASE_OUT }}
                >
                  <motion.span
                    animate={{ scale: 1, rotate: 0 }}
                    className="bg-foreground text-background grid size-14 place-items-center rounded-full"
                    initial={reduce ? false : { scale: 0, rotate: -30 }}
                    transition={reduce ? { duration: 0 } : SPRING_BOUNCE}
                  >
                    <Check aria-hidden className="size-6" />
                  </motion.span>
                  <h3 className="mt-5 text-xl font-medium">
                    Thanks, {form.values.name.split(" ")[0]}
                  </h3>
                  <p className="text-muted-foreground mt-2 max-w-xs text-sm leading-6">
                    Your message is with the team. We’ll reply to{" "}
                    <span className="text-foreground">{form.values.email}</span>.
                  </p>
                  <Button className="mt-6" onClick={form.reset} variant="outline">
                    Send another
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  className="flex h-full flex-col"
                  exit={{ opacity: 0, y: reduce ? 0 : -8 }}
                  initial={false}
                  key="form"
                  noValidate
                  onSubmit={(event) => {
                    event.preventDefault();
                    void form.submit(topic);
                  }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                >
                  <p className="mb-2 px-1 text-sm font-medium">Topic</p>
                  <Tabs onValueChange={setTopic} value={topic}>
                    <div className="-mx-1 [scrollbar-width:none] overflow-x-auto px-1 [&::-webkit-scrollbar]:hidden">
                      <TabsList aria-label="Message topic">
                        {topics.map((item) => (
                          <TabsTrigger className="text-xs" key={item} value={item}>
                            {item}
                          </TabsTrigger>
                        ))}
                      </TabsList>
                    </div>
                  </Tabs>
                  <div className="mt-6 flex flex-1 flex-col">
                    <ContactFields
                      fill
                      form={form}
                      id={id}
                      messagePlaceholder={messagePlaceholder}
                    />
                  </div>
                  <div className="flex flex-col-reverse gap-3 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p
                      className={cn(
                        "text-xs",
                        form.submitError ? "text-destructive" : "text-muted-foreground"
                      )}
                      role={form.submitError ? "alert" : undefined}
                    >
                      {form.submitError || formNote}
                    </p>
                    <StatefulButton
                      className="h-10 px-5"
                      loadingText="Sending"
                      state={form.state === "error" ? "idle" : form.state}
                      successText="Sent"
                      type="submit"
                    >
                      Send message
                    </StatefulButton>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
