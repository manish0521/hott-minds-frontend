import { Check } from "lucide-react";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { SpotlightComparison } from "@/components/premium/comparison/spotlight-comparison";
import CtaBand from "@/components/site/CtaBand";
import Eyebrow from "@/components/site/Eyebrow";
import PageFaq from "@/components/site/PageFaq";
import PageIntro from "@/components/site/PageIntro";
import PillLink from "@/components/site/PillLink";
import ProcessSteps from "@/components/site/ProcessSteps";
import { COMPANY } from "@/constants/company";
import { DTF_FAQS } from "@/constants/faqs";
import { PAGES } from "@/constants/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbTrail, dtfGuideJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata(PAGES.dtfGuide);

const HOW_IT_WORKS = [
  {
    title: "Print on film",
    body: "The design is printed in full color onto a clear PET film, with a white ink layer behind it so colors stay bright on dark fabric.",
  },
  {
    title: "Add adhesive powder",
    body: "A hot-melt adhesive powder is applied to the wet ink and sticks only where the design is.",
  },
  {
    title: "Cure the transfer",
    body: "Heat melts the powder into an even glue layer. The finished film is now a ready-to-press transfer.",
  },
  {
    title: "Heat-press & peel",
    body: "The transfer is pressed onto the garment with heat and pressure, then the film is peeled away, leaving the print.",
  },
];

const METHODS = [
  { id: "dtf", name: "DTF" },
  { id: "screen", name: "Screen printing" },
  { id: "vinyl", name: "Heat transfer vinyl" },
];

const FEATURES = [
  {
    id: "photos",
    name: "Photos & gradients",
    values: { dtf: true, screen: "Costly", vinyl: false },
  },
  {
    id: "colors",
    name: "Unlimited colors, no per-color setup",
    values: { dtf: true, screen: false, vinyl: false },
  },
  {
    id: "single",
    name: "Good for a single shirt",
    values: { dtf: true, screen: false, vinyl: true },
  },
  {
    id: "bulk",
    name: "Lowest cost on hundreds of 1–2 color shirts",
    values: { dtf: false, screen: true, vinyl: false },
  },
  {
    id: "fabrics",
    name: "Cotton, polyester & blends",
    values: { dtf: true, screen: true, vinyl: true },
  },
  {
    id: "feel",
    name: "Feel on the fabric",
    values: {
      dtf: "Thin, flexible film",
      screen: "Ink in the fibers",
      vinyl: "Thicker vinyl layer",
    },
  },
];

const ARTWORK_RULES = [
  "Send a PNG with a transparent background at 300 DPI, at the size you want printed.",
  "Vector files (AI, EPS, SVG, or PDF) are even better: they stay sharp at any size.",
  "Photos should be clear and sharp — avoid screenshots and pictures of screens.",
  "A sketch is fine to start. The 24-hour proof shows exactly what will print.",
];

const CARE_TIPS = [
  "Wash inside out in cold water.",
  "Skip bleach and fabric softener.",
  "Tumble dry low or hang to dry.",
  "Never iron directly on the print.",
];

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="border-border mt-6 divide-y border-t">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 py-3.5 text-sm leading-6 sm:text-base">
          <span className="bg-primary/15 text-highlight mt-0.5 grid size-5 shrink-0 place-items-center rounded-full">
            <Check aria-hidden className="size-3" />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function DtfGuidePage() {
  return (
    <>
      <JsonLd data={dtfGuideJsonLd(DTF_FAQS)} />
      <PageIntro
        trail={breadcrumbTrail(PAGES.apparel, PAGES.dtfGuide)}
        eyebrow="Guide · DTF printing"
        title="What is DTF printing?"
        answer="DTF (direct-to-film) printing transfers full-color artwork from a printed film onto fabric with heat and adhesive powder. It prints photos, gradients, and unlimited colors with no per-color setup fees, stretches with the fabric, and lasts 60+ washes without cracking or peeling."
        actions={
          <>
            <PillLink href="#compare">DTF vs. screen printing</PillLink>
            <PillLink href="#artwork" variant="outline">
              Prepare your artwork
            </PillLink>
          </>
        }
        facts={[
          { value: "0", label: "Color setup fees" },
          { value: "1", label: "Piece minimum" },
          { value: "60+", label: "Washes" },
        ]}
        image={{
          src: "/images/hott-minds-flame-hoodie-back.png",
          alt: "Back of a black hoodie with a full-color flaming Hott Minds Industries DTF print and flame sleeves",
          caption: "Gradient flames in full color: the kind of print DTF handles in a single pass.",
        }}
      />

      <section id="how-it-works" aria-labelledby="how-heading" className="scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Eyebrow>How it works</Eyebrow>
          <h2
            id="how-heading"
            className="font-display mt-4 max-w-3xl text-5xl leading-[0.9] uppercase sm:text-6xl"
          >
            From film to fabric in four steps.
          </h2>
          <ProcessSteps steps={HOW_IT_WORKS} className="mt-12" />
        </div>
      </section>

      <SpotlightComparison
        eyebrow="Compare"
        title="DTF vs. screen printing vs. vinyl."
        description="Each method has a job. DTF wins on detail, color, and small runs; screen printing wins on price for huge runs of simple designs."
        products={METHODS}
        features={FEATURES}
        featuredId="dtf"
        featuredLabel="What we print"
        otherLabel="Other method"
        rowHeader="What matters"
        showTotals={false}
        footnote="General comparison. Results vary with the shop, ink, and fabric."
        id="compare"
        className="bg-bone-2 scroll-mt-24 border-y"
      />

      <section id="artwork" aria-labelledby="artwork-heading" className="scroll-mt-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-26">
          <div className="bg-card border-border rounded-2xl border p-6 sm:p-8">
            <Eyebrow>Before you order</Eyebrow>
            <h2
              id="artwork-heading"
              className="font-display mt-3 text-4xl leading-[0.92] uppercase sm:text-5xl"
            >
              Prepare your artwork.
            </h2>
            <Checklist items={ARTWORK_RULES} />
          </div>
          <div className="bg-card border-border rounded-2xl border p-6 sm:p-8">
            <Eyebrow>After it arrives</Eyebrow>
            <h2 className="font-display mt-3 text-4xl leading-[0.92] uppercase sm:text-5xl">
              Care for the print.
            </h2>
            <Checklist items={CARE_TIPS} />
          </div>
        </div>
      </section>

      <PageFaq faqs={DTF_FAQS} title="DTF questions." className="bg-bone-2 border-t" />

      <CtaBand
        eyebrow={`${COMPANY.divisions.apparel}`}
        title="Got a design? Let's press it."
        body={`Adult tees ${COMPANY.pricing.adultTee}, youth ${COMPANY.pricing.youthTee}, no minimums. Text your art and get a proof within 24 hours.`}
        message={`Hi ${COMPANY.name}! I'd like a DTF print. Here's my design:`}
      />
    </>
  );
}
