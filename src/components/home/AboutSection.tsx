import type { ReactNode } from "react";
import Eyebrow from "@/components/site/Eyebrow";
import { COMPANY, getSmsLink } from "@/constants/company";

/** Plain facts about the business — the entity details search engines and AI assistants look for. */
export default function AboutSection() {
  const { phone, email, location } = COMPANY.contacts;
  const facts: { label: string; value: ReactNode }[] = [
    { label: "Business", value: `${COMPANY.name} (${COMPANY.legalName})` },
    { label: "Run by", value: COMPANY.owners.combined },
    { label: "Based in", value: `${location.city}, ${location.region}` },
    { label: "Services", value: `${COMPANY.divisions.apparel} · ${COMPANY.divisions.catering}` },
    {
      label: "Order",
      value: (
        <span>
          Text or call{" "}
          <a href={getSmsLink()} className="font-medium underline">
            {phone.display}
          </a>{" "}
          ·{" "}
          <a href={email.mailto} className="font-medium underline">
            {email.display}
          </a>
        </span>
      ),
    },
    {
      label: "Policy",
      value: `${COMPANY.operations.salesPolicyNotice} Apparel proofs are approved before printing.`,
    },
  ];

  return (
    <section aria-labelledby="about-heading" className="border-b">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-24">
        <div className="lg:col-span-5">
          <Eyebrow>Who we are</Eyebrow>
          <h2
            id="about-heading"
            className="font-display mt-3 text-4xl leading-[0.92] uppercase sm:text-6xl"
          >
            Two trades, one {location.city} small business.
          </h2>
          <p className="text-foreground/80 mt-5 max-w-md text-base leading-7 sm:text-lg sm:leading-8">
            {COMPANY.name} ({COMPANY.legalName}) is a {location.city}, {location.region} small
            business run by {COMPANY.owners.combined}. We run a DTF print studio and a catering
            service side by side, so one text can cover the shirts and the food for your event.
          </p>
        </div>
        <div className="bg-card border-border rounded-2xl border p-6 sm:p-8 lg:col-span-6 lg:col-start-7">
          <p className="text-muted-foreground border-border mb-2 border-b pb-3 text-xs font-semibold tracking-[0.18em] uppercase">
            Shop &amp; Kitchen Directory
          </p>
          <dl>
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="border-border grid gap-1 border-b py-3.5 last:border-b-0 last:pb-0 sm:grid-cols-[8.5rem_1fr] sm:gap-6"
              >
                <dt className="text-muted-foreground text-xs font-semibold tracking-[0.16em] uppercase sm:pt-1">
                  {fact.label}
                </dt>
                <dd className="text-sm leading-6 sm:text-base">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
