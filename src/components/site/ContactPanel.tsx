"use client";

import { Mail, MessageSquareText, Phone } from "lucide-react";
import { ContactSplit } from "@/components/premium/contact/contact-split";
import type { ContactSubmission } from "@/components/premium/contact/contact-data";
import { COMPANY, getSmsLink } from "@/constants/company";

const { phone, email, location } = COMPANY.contacts;

// Short tab labels so all three fit on a phone; the email subject spells each one out.
const TOPICS = ["Apparel", "Catering", "Both"] as const;
const TOPIC_SUBJECTS: Record<string, string> = {
  Apparel: "Custom apparel",
  Catering: "Catering & cakes",
  Both: "Apparel + catering",
};

const CHANNELS = [
  {
    id: "text",
    label: "Text to order",
    value: phone.display,
    href: getSmsLink(),
    icon: MessageSquareText,
  },
  { id: "call", label: "Call", value: phone.display, href: phone.tel, icon: Phone },
  { id: "email", label: "Email", value: email.display, href: email.mailto, icon: Mail },
];

/** Sends the form to /api/contact; a thrown Error's message is shown under the form. */
async function sendMessage(submission: ContactSubmission): Promise<void> {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: submission.name,
      email: submission.email,
      phone: submission.phone,
      subject: TOPIC_SUBJECTS[submission.topic ?? ""] ?? submission.topic ?? "",
      message: submission.message,
    }),
  });
  if (response.ok) return;

  const fallback = `We couldn't send your message. Please text or call ${phone.display}.`;
  const body: unknown = await response.json().catch(() => null);
  const message =
    body && typeof body === "object" && "error" in body && typeof body.error === "string"
      ? body.error
      : fallback;
  throw new Error(message);
}

export default function ContactPanel() {
  return (
    <ContactSplit
      eyebrow="Contact"
      title="Start your order."
      headingLevel="h1"
      subtext={`Custom shirts, party pans, or both — send the details and ${COMPANY.owners.combined} reply within 24 hours. Texting ${phone.display} is the fastest way to reach us.`}
      office={{
        city: `${location.city}, ${location.region}`,
        address: "Local pickup & delivery · Apparel ships nationwide",
        timeZone: "America/Chicago",
      }}
      channels={CHANNELS}
      topics={TOPICS}
      messagePlaceholder="What do you need, how many, and by when?"
      formNote="We reply within 24 hours."
      onSubmit={sendMessage}
      className="pt-10 sm:pt-14"
    />
  );
}
