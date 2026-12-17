import Eyebrow from "@/components/site/Eyebrow";
import { COMPANY } from "@/constants/company";

/** Plain facts about the business — the entity details search engines and AI assistants look for. */
export default function AboutSection() {
  const { phone, email, location } = COMPANY.contacts;
  const facts = [
    { label: "Business", value: `${COMPANY.name} (${COMPANY.legalName})` },
    { label: "Run by", value: COMPANY.owners.combined },
    { label: "Based in", value: `${location.city}, ${location.region}` },
    { label: "Services", value: `${COMPANY.divisions.apparel} · ${COMPANY.divisions.catering}` },
    { label: "Order", value: `Text or call ${phone.display} · ${email.display}` },
    {
      label: "Policy",
      value: `${COMPANY.operations.salesPolicyNotice} Apparel proofs are approved before printing.`,
    },
  ];

  return (
    <section aria-labelledby="about-heading" className="border-b">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
        <div className="lg:col-span-5">
          <Eyebrow>Who we are</Eyebrow>
          <h2
            id="about-heading"
            className="font-display mt-4 text-5xl leading-[0.9] uppercase sm:text-6xl"
          >
            Two trades, one {location.city} small business.
          </h2>
          <p className="text-foreground/80 mt-6 max-w-md text-lg leading-8">
            {COMPANY.name} ({COMPANY.legalName}) is a {location.city}, {location.region} small
            business run by {COMPANY.owners.combined}. We run a DTF print studio and a catering
            service side by side, so one text can cover the shirts and the food for your event.
          </p>
        </div>
        <dl className="border-t lg:col-span-6 lg:col-start-7">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="grid gap-1 border-b py-4 sm:grid-cols-[9rem_1fr] sm:gap-6"
            >
              <dt className="text-muted-foreground text-xs font-semibold tracking-[0.16em] uppercase sm:pt-0.5">
                {fact.label}
              </dt>
              <dd className="text-base">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
