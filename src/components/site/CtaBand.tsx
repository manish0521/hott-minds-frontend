import { Clock, MessageSquareText, Phone } from "lucide-react";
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
    <section className="dark bg-background text-foreground border-border halftone border-y">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-22">
        <div className="lg:col-span-7">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="font-display mt-3 text-4xl leading-[0.92] text-balance uppercase sm:text-6xl">
            {title}
          </h2>
          <p className="text-muted-foreground mt-5 max-w-xl text-base leading-7 sm:text-lg sm:leading-8">
            {body}
          </p>
        </div>
        <div className="bg-card/90 border-border rounded-2xl border p-5 sm:p-6 lg:col-span-5">
          <div className="text-muted-foreground mb-4 flex items-center gap-2 text-xs font-medium tracking-wider uppercase">
            <Clock aria-hidden className="text-highlight size-3.5 shrink-0" />
            <span>Direct line · {COMPANY.owners.combined} reply within 24 hrs</span>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <ButtonLink href={getSmsLink(message)} size="lg" className="w-full justify-center">
              <MessageSquareText aria-hidden className="size-4" />
              Text {COMPANY.contacts.phone.display}
            </ButtonLink>
            <ButtonLink
              href={COMPANY.contacts.phone.tel}
              size="lg"
              variant="outline"
              className="w-full justify-center"
            >
              <Phone aria-hidden className="size-4" />
              Call {COMPANY.contacts.phone.display}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
