import { ArrowUpRight, MessageSquareText } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { ButtonLink } from "@/components/motion/button";
import { StatsBand } from "@/components/premium/stats/stats-band";
import CtaBand from "@/components/site/CtaBand";
import Eyebrow from "@/components/site/Eyebrow";
import PageFaq from "@/components/site/PageFaq";
import PageIntro from "@/components/site/PageIntro";
import PillLink from "@/components/site/PillLink";
import PriceLedger from "@/components/site/PriceLedger";
import ProcessSteps from "@/components/site/ProcessSteps";
import ProductMosaic from "@/components/site/ProductMosaic";
import Ticker from "@/components/site/Ticker";
import Testimonials from "@/components/Testimonials";
import { COMPANY, getSmsLink } from "@/constants/company";
import { APPAREL_FAQS } from "@/constants/faqs";
import { getProduct, PRODUCTS, productPath } from "@/constants/products";
import { PAGES } from "@/constants/site";
import { APPAREL_TESTIMONIALS } from "@/constants/testimonials";
import { pageMetadata } from "@/lib/metadata";
import { apparelJsonLd, breadcrumbTrail } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata(PAGES.apparel);

const { adultTee, youthTee, fullBackAddon } = COMPANY.pricing;
const { city } = COMPANY.contacts.location;

const STEPS = [
  {
    title: "Send your art",
    body: "Text or email your artwork, a photo, or a sketch. Vector files or 300 DPI PNGs print best.",
  },
  {
    title: "Approve the proof",
    body: "Within 24 hours you get a digital proof with the exact size, placement, and colors.",
  },
  {
    title: "We print & press",
    body: "Your design is printed with DTF inks and heat-pressed on commercial equipment.",
  },
  {
    title: "Pick up or ship",
    body: `Ready in 3–5 days for local ${city} pickup or tracked shipping nationwide.`,
  },
];

const WHY_DTF = [
  {
    title: "Every color, no setup fee",
    body: "Photos, gradients, and full-color art print in one pass — there are no per-color screens to pay for.",
  },
  {
    title: "Soft and stretchy",
    body: "The transfer moves with the fabric, so prints stay smooth on tees, hoodies, and caps.",
  },
  {
    title: "Made to last",
    body: "Prints are made for 60+ washes without cracking or peeling.",
  },
];

export default function ApparelPage() {
  const reunion = getProduct("family-reunion-shirts");

  return (
    <>
      <JsonLd data={apparelJsonLd(APPAREL_FAQS)} />
      <PageIntro
        trail={breadcrumbTrail(PAGES.apparel)}
        eyebrow={`${COMPANY.divisions.apparel} · ${city} DTF print studio`}
        title={`Custom DTF shirts, hoodies & caps in ${city}`}
        answer={`${COMPANY.divisions.apparel} prints custom apparel in ${city} with DTF (direct-to-film) transfers. Adult tees are ${adultTee} and youth tees ${youthTee} with the front print included; full-back printing is ${fullBackAddon}. There is no minimum, you get a digital proof within 24 hours, and orders print in 3–5 days.`}
        actions={
          <>
            <ButtonLink
              href={getSmsLink(`Hi ${COMPANY.name}! I'd like custom shirts printed.`)}
              size="lg"
            >
              <MessageSquareText aria-hidden className="size-4" />
              Text your design
            </ButtonLink>
            <PillLink href="#products" variant="outline">
              See products
            </PillLink>
          </>
        }
        facts={[
          { value: adultTee.replace(".00", ""), label: "Adult custom tee" },
          { value: "24 hr", label: "Digital art proof" },
          { value: "3–5 days", label: "To print" },
        ]}
        image={{
          src: "/images/hott-minds-flame-tee.jpg",
          alt: "Black Signature Flame Tee with small flaming H logos printed on the chest, the front and the hem",
        }}
      />

      <Ticker
        items={[
          "No minimums",
          "No color setup fees",
          "24-hour art proof",
          "Printed in 3–5 days",
          `${city} pickup`,
          "Ships nationwide",
          "60+ wash durability",
        ]}
      />

      <section id="prices" aria-labelledby="prices-heading" className="scroll-mt-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-26">
          <div className="lg:col-span-5">
            <Eyebrow>Official pricing</Eyebrow>
            <h2
              id="prices-heading"
              className="font-display mt-3 text-4xl leading-[0.92] uppercase sm:text-6xl"
            >
              The price sheet.
            </h2>
            <p className="text-foreground/80 mt-5 max-w-md text-base leading-7 sm:text-lg sm:leading-8">
              Shirt prices include the front print. Hoodies, caps, and mugs are made to order — text
              us your design and quantities for anything not listed.
            </p>
            <figure className="bg-card border-border-strong mt-8 max-w-xs overflow-hidden rounded-2xl border p-2.5">
              <Image
                src="/images/official-price-sheet.jpg"
                alt={`${COMPANY.name} official pricing card: adult custom shirts ${adultTee}, youth ${youthTee}, full-back printing $5.00 and up; hoodies, caps and mugs by custom order`}
                width={896}
                height={1200}
                sizes="20rem"
                className="h-auto w-full rounded-xl"
              />
              <figcaption className="text-muted-foreground px-1.5 pt-2.5 pb-0.5 text-xs">
                Printed studio rate card · {COMPANY.divisions.apparel}
              </figcaption>
            </figure>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <PriceLedger
              framed
              title="Official Print Rate Card"
              badge="Front print included"
              rows={[
                { label: "Adult custom shirt", price: adultTee, note: "Front print included" },
                { label: "Youth custom shirt", price: youthTee, note: "Front print included" },
                {
                  label: "Full-back printing",
                  price: fullBackAddon,
                  note: "Depends on image size",
                },
                {
                  label: "Heavyweight hoodie",
                  price: "$42.00",
                  note: "450 GSM fleece, sizes S–4XL",
                },
                { label: "Snapback cap", price: "$18.00", note: "Structured 6-panel, adjustable" },
                { label: "Mug or tumbler", price: "$16.00", note: "UV-DTF print, names & logos" },
              ]}
              footer={
                <p className="text-muted-foreground text-sm">
                  Ordering 12 or more for an event? Group orders get a discount — see{" "}
                  {reunion ? (
                    <Link
                      href={productPath(reunion)}
                      className="text-foreground font-medium underline underline-offset-4"
                    >
                      family reunion shirts
                    </Link>
                  ) : (
                    "family reunion shirts"
                  )}
                  .
                </p>
              }
            />
          </div>
        </div>
      </section>

      <section
        id="products"
        aria-labelledby="products-heading"
        className="bg-bone-2 scroll-mt-24 border-y"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-26">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Products</Eyebrow>
              <h2
                id="products-heading"
                className="font-display mt-3 text-4xl leading-[0.92] uppercase sm:text-6xl"
              >
                Pick a blank. Bring the art.
              </h2>
            </div>
            <p className="text-muted-foreground max-w-sm text-sm leading-6 sm:text-base">
              Every product can carry your own design. Open one for sizes, prices, and answers.
            </p>
          </div>
          <ProductMosaic products={PRODUCTS} className="mt-12" />
        </div>
      </section>

      <StatsBand
        eyebrow="By the numbers"
        title="Made to order. Made to last."
        description="The promises behind every order, from one shirt to a hundred."
        stats={[
          {
            value: 24,
            suffix: " hr",
            label: "Digital art proof",
            sub: "Before anything is printed",
          },
          { value: 25, prefix: "$", label: "Adult custom tee", sub: "Front print included" },
          { value: 1, label: "Piece minimum", sub: "Or 100+ for big events" },
          { value: 60, suffix: "+", label: "Washes", sub: "Without cracking or peeling" },
        ]}
        className="dark halftone"
      />

      <section aria-labelledby="why-heading">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:items-start lg:px-8 lg:py-26">
          <div className="lg:col-span-4">
            <Eyebrow>Why DTF</Eyebrow>
            <h2
              id="why-heading"
              className="font-display mt-3 text-4xl leading-[0.92] uppercase sm:text-6xl"
            >
              Full color, no catch.
            </h2>
            <Link
              href={PAGES.dtfGuide.path}
              className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline sm:text-base"
            >
              Read the DTF printing guide
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
            {WHY_DTF.map((point, idx) => (
              <li
                key={point.title}
                className="bg-card border-border flex flex-col justify-between rounded-2xl border p-6"
              >
                <span className="text-highlight font-mono text-xs font-semibold tabular-nums">
                  0{idx + 1}
                </span>
                <div className="mt-6">
                  <h3 className="font-display text-2xl leading-tight uppercase">{point.title}</h3>
                  <p className="text-muted-foreground mt-2.5 text-sm leading-6">{point.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="how-it-works"
        aria-labelledby="process-heading"
        className="bg-bone-2 scroll-mt-24 border-t"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-26">
          <Eyebrow>How ordering works</Eyebrow>
          <h2
            id="process-heading"
            className="font-display mt-3 text-4xl leading-[0.92] uppercase sm:text-6xl"
          >
            Four steps. No guesswork.
          </h2>
          <ProcessSteps steps={STEPS} className="mt-10" />
        </div>
      </section>

      <Testimonials
        eyebrow="Customer reviews"
        titleLine1="Printed for"
        titleLine2="real events"
        testimonials={APPAREL_TESTIMONIALS}
      />

      <PageFaq faqs={APPAREL_FAQS} title="Apparel questions." className="border-t" />

      <CtaBand
        eyebrow="Ready when your art is"
        title="Text us the design."
        body="Send a file, a photo, or a sketch with the sizes and quantities. Your proof comes back within 24 hours."
        message={`Hi ${COMPANY.name}! I'd like custom apparel printed. Here's my design:`}
      />
    </>
  );
}
