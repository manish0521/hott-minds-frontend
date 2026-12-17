import Eyebrow from "@/components/site/Eyebrow";
import PillLink from "@/components/site/PillLink";
import PriceLedger from "@/components/site/PriceLedger";
import ProductMosaic from "@/components/site/ProductMosaic";
import { COMPANY } from "@/constants/company";
import { PRODUCTS } from "@/constants/products";
import { PAGES } from "@/constants/site";

const { adultTee, youthTee, fullBackAddon } = COMPANY.pricing;

/** Home section 01 — the apparel service, on an ink band. */
export default function ApparelSection() {
  return (
    <section
      id="apparel"
      aria-labelledby="apparel-heading"
      className="dark bg-background text-foreground halftone"
    >
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-26">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <header className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <span
                aria-hidden
                className="font-display text-6xl leading-none text-transparent [-webkit-text-stroke:1.5px_var(--muted-foreground)] sm:text-7xl"
              >
                01
              </span>
              <span className="bg-border h-px flex-1" aria-hidden />
            </div>
            <Eyebrow className="mt-6">{COMPANY.divisions.apparel}</Eyebrow>
            <h2
              id="apparel-heading"
              className="font-display mt-3 text-4xl leading-[0.92] text-balance uppercase sm:text-6xl"
            >
              Custom DTF apparel, pressed in {COMPANY.contacts.location.city}.
            </h2>
            <p className="text-muted-foreground mt-5 max-w-md text-base leading-7 sm:text-lg sm:leading-8">
              Full-color DTF prints on tees, hoodies, caps and mugs. No minimums, no color setup
              fees, and a digital proof within 24 hours — then printed in 3–5 days for pickup or
              nationwide shipping.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PillLink href={PAGES.apparel.path}>See custom apparel</PillLink>
              <PillLink href={PAGES.dtfGuide.path} variant="outline">
                What is DTF?
              </PillLink>
            </div>
          </header>
          <div className="lg:col-span-6 lg:col-start-7">
            <PriceLedger
              framed
              title="Studio Rate Card"
              badge="No minimums · 24-hr proof"
              rows={[
                { label: "Adult custom shirt", price: adultTee, note: "Front print included" },
                { label: "Youth custom shirt", price: youthTee, note: "Front print included" },
                {
                  label: "Full-back printing",
                  price: fullBackAddon,
                  note: "Depends on image size",
                },
                { label: "Heavyweight hoodie", price: "$42.00" },
                { label: "Snapback cap", price: "$18.00" },
                { label: "Mug or tumbler", price: "$16.00" },
              ]}
            />
          </div>
        </div>
        <ProductMosaic products={PRODUCTS} className="mt-14 lg:mt-18" />
      </div>
    </section>
  );
}
