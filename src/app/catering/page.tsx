import { ArrowUpRight, MessageSquareText } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import FreeCakeBand from "@/components/catering/FreeCakeBand";
import PanGuideTable from "@/components/catering/PanGuideTable";
import { ButtonLink } from "@/components/motion/button";
import CtaBand from "@/components/site/CtaBand";
import Eyebrow from "@/components/site/Eyebrow";
import PageFaq from "@/components/site/PageFaq";
import PageIntro from "@/components/site/PageIntro";
import PillLink from "@/components/site/PillLink";
import Ticker from "@/components/site/Ticker";
import Testimonials from "@/components/Testimonials";
import { CATERED_EVENTS, PAN_GUIDE, PAN_SIZES, SAVORY_FEASTS } from "@/constants/catering";
import { COMPANY, getSmsLink } from "@/constants/company";
import { CATERING_FAQS } from "@/constants/faqs";
import { getProduct, productPath } from "@/constants/products";
import { PAGES } from "@/constants/site";
import { CATERING_TESTIMONIALS } from "@/constants/testimonials";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbTrail, cateringJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata(PAGES.catering);

const { city } = COMPANY.contacts.location;
const { cateringCakePromoThreshold } = COMPANY.pricing;
const HALF = `${PAN_SIZES.half.min}–${PAN_SIZES.half.max}`;
const FULL = `${PAN_SIZES.full.min}–${PAN_SIZES.full.max}`;
const FIFTY = PAN_GUIDE.find((row) => row.guests === 50);

export default function CateringPage() {
  const reunion = getProduct("family-reunion-shirts");

  return (
    <>
      <JsonLd data={cateringJsonLd(CATERING_FAQS)} />
      <PageIntro
        trail={breadcrumbTrail(PAGES.catering)}
        eyebrow={`${COMPANY.divisions.catering} · ${city} party catering`}
        title={`${city} party catering & homemade cakes`}
        answer={`${COMPANY.divisions.catering} caters parties in ${city} with hot buffet pans and homemade cakes. A half pan serves ${HALF} guests and a full pan serves ${FULL}. The menu covers BBQ chicken, smoked ribs, baked mac & cheese, greens, cornbread and potato salad. Food orders over ${cateringCakePromoThreshold} get a free whole pound cake.`}
        actions={
          <>
            <ButtonLink
              href={getSmsLink(`Hi ${COMPANY.name}! I'd like a catering quote for an event on `)}
              size="lg"
            >
              <MessageSquareText aria-hidden className="size-4" />
              Text for a quote
            </ButtonLink>
            <PillLink href="#menu" variant="outline">
              See the menu
            </PillLink>
          </>
        }
        facts={[
          { value: HALF, label: "Guests per half pan" },
          { value: FULL, label: "Guests per full pan" },
          { value: cateringCakePromoThreshold.replace(".00", ""), label: "Gets a free cake" },
        ]}
        image={{
          src: "/images/hott-meals-rum-bundt-cake.jpg",
          alt: "Homemade glazed bundt cake topped with chopped pecans, with one slice cut",
        }}
      />

      <Ticker
        items={[
          `Half pans serve ${HALF}`,
          `Full pans serve ${FULL}`,
          `Free pound cake over ${cateringCakePromoThreshold}`,
          ...CATERED_EVENTS,
        ]}
      />

      <section id="menu" aria-labelledby="menu-heading" className="scroll-mt-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:items-start lg:px-8 lg:py-26">
          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <Eyebrow>The hot menu</Eyebrow>
            <h2
              id="menu-heading"
              className="font-display mt-3 text-4xl leading-[0.92] uppercase sm:text-6xl"
            >
              Ordered by the pan.
            </h2>
            <p className="text-foreground/80 mt-5 max-w-sm text-base leading-7 sm:text-lg sm:leading-8">
              Every dish comes by the half pan or the full pan. Text the date, the headcount, and
              the dishes you want for a quote.
            </p>
          </div>
          <div className="bg-card border-border rounded-2xl border p-6 sm:p-8 lg:col-span-8">
            <div className="border-border mb-2 flex items-center justify-between border-b pb-4">
              <span className="text-muted-foreground text-xs font-semibold tracking-[0.18em] uppercase">
                Savory Buffet Pans
              </span>
              <span className="bg-muted text-foreground rounded-full px-2.5 py-0.5 text-xs font-medium">
                Half ({HALF}) · Full ({FULL})
              </span>
            </div>
            <ol>
              {SAVORY_FEASTS.map((dish, index) => (
                <li
                  key={dish.title}
                  className="border-border grid gap-2 border-b py-5 last:border-b-0 last:pb-0 sm:grid-cols-[3rem_1fr] sm:gap-5"
                >
                  <span
                    aria-hidden
                    className="font-display text-highlight text-2xl leading-tight tabular-nums"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl uppercase sm:text-3xl">{dish.title}</h3>
                      <span className="bg-muted text-muted-foreground rounded-full px-2.5 py-0.5 text-xs font-medium">
                        {dish.serves}
                      </span>
                    </div>
                    <p className="text-muted-foreground mt-2 max-w-2xl text-sm leading-6 sm:text-base sm:leading-7">
                      {dish.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section
        id="pan-guide"
        aria-labelledby="pan-heading"
        className="bg-bone-2 scroll-mt-24 border-y"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-26">
          <div className="lg:col-span-5">
            <Eyebrow>Pan size guide</Eyebrow>
            <h2
              id="pan-heading"
              className="font-display mt-3 text-4xl leading-[0.92] uppercase sm:text-6xl"
            >
              How much food do I need?
            </h2>
            <p className="text-foreground/80 mt-5 max-w-md text-base leading-7 sm:text-lg sm:leading-8">
              Plan one full pan of each dish for every {FULL} guests, or one half pan for every{" "}
              {HALF}.
              {FIFTY
                ? ` For 50 guests, that is ${FIFTY.fullPans} full pans or ${FIFTY.halfPans} half pans of each dish.`
                : null}
            </p>
          </div>
          <div className="min-w-0 lg:col-span-6 lg:col-start-7">
            <PanGuideTable />
            <p className="text-muted-foreground mt-3.5 text-xs sm:text-sm">
              Estimates per dish. For big appetites or long events, order toward the higher number.
            </p>
          </div>
        </div>
      </section>

      <FreeCakeBand link={{ label: "See the cake menu", href: PAGES.cakes.path }} />

      <section aria-labelledby="events-heading">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-26">
          <div className="lg:col-span-7">
            <Eyebrow>Events we cater</Eyebrow>
            <ul className="border-border mt-5 border-t">
              {CATERED_EVENTS.map((event, idx) => (
                <li
                  key={event}
                  className="border-border flex items-baseline gap-4 border-b py-3.5 sm:py-4"
                >
                  <span className="text-highlight font-mono text-xs font-semibold tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="font-display text-3xl leading-none uppercase sm:text-5xl">
                    {event}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <aside className="bg-card border-border rounded-2xl border p-7 sm:p-8 lg:col-span-4 lg:col-start-9">
            <Eyebrow>Both services, one text</Eyebrow>
            <h3 className="font-display mt-3 text-3xl leading-[0.95] uppercase">
              Matching shirts for the same event.
            </h3>
            <p className="text-muted-foreground mt-4 text-sm leading-6 sm:text-base sm:leading-7">
              {COMPANY.divisions.apparel} prints the reunion or party shirts while we cook. Tell us
              both in one message.
            </p>
            {reunion ? (
              <Link
                href={productPath(reunion)}
                className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline sm:text-base"
              >
                Family reunion shirts
                <ArrowUpRight
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            ) : null}
          </aside>
        </div>
      </section>

      <Testimonials
        eyebrow="Customer reviews"
        titleLine1="Served at"
        titleLine2="real events"
        testimonials={CATERING_TESTIMONIALS}
      />

      <PageFaq faqs={CATERING_FAQS} title="Catering questions." className="border-t" />

      <CtaBand
        eyebrow="Book your date"
        title="Text us the headcount."
        body="Send the date, the number of guests, and the dishes you want. We reply within 24 hours with a quote."
        message={`Hi ${COMPANY.name}! I'd like a catering quote for an event on `}
      />
    </>
  );
}
