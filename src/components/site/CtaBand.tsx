import { MessageSquareText, Phone } from "lucide-react";
import { ButtonLink } from "@/components/motion/button";
import Eyebrow from "@/components/site/Eyebrow";
import { COMPANY, getSmsLink } from "@/constants/company";

interface CtaBandProps {
  eyebrow: string;
  title: string;
  body: string;
  /** Pre-filled text message */
  message: string;
}

/** Closing ink band with the two ways to order: text or call. */
export default function CtaBand({ eyebrow, title, body, message }: CtaBandProps) {
  return (
    <section className="dark bg-background text-foreground halftone">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:items-end lg:px-8 lg:py-24">
        <div className="lg:col-span-8">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="font-display mt-4 text-5xl leading-[0.9] text-balance uppercase sm:text-7xl">
            {title}
          </h2>
          <p className="text-muted-foreground mt-6 max-w-xl text-lg leading-8">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
          <ButtonLink href={getSmsLink(message)} size="lg" className="font-semibold">
            <MessageSquareText aria-hidden className="size-4" />
            Text {COMPANY.contacts.phone.display}
          </ButtonLink>
          <ButtonLink href={COMPANY.contacts.phone.tel} size="lg" variant="outline">
            <Phone aria-hidden className="size-4" />
            Call us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
