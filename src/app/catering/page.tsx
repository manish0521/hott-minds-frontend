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
              className="font-semibold"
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
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-28">
          <div className="lg:col-span-4">
            <Eyebrow>The hot menu</Eyebrow>
            <h2
              id="menu-heading"
              className="font-display mt-4 text-5xl leading-[0.9] uppercase sm:text-6xl"
            >
              Ordered by the pan.
            </h2>
            <p className="text-foreground/80 mt-6 max-w-sm text-lg leading-8">
              Every dish comes by the half pan or the full pan. Text the date, the headcount, and
              the dishes you want for a quote.
            </p>
          </div>
          <ol className="border-t lg:col-span-8">
            {SAVORY_FEASTS.map((dish, index) => (
              <li
                key={dish.title}
                className="grid gap-2 border-b py-6 sm:grid-cols-[4rem_1fr] sm:gap-6"
              >
                <span
                  aria-hidden
                  className="font-display text-muted-foreground text-2xl tabular-nums"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-2xl uppercase sm:text-3xl">{dish.title}</h3>
                  <p className="text-muted-foreground mt-2 max-w-2xl leading-7">{dish.desc}</p>
                  <p className="mt-3 text-sm font-medium">{dish.serves}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="pan-guide"
        aria-labelledby="pan-heading"
        className="bg-bone-2 scroll-mt-24 border-y"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-28">
          <div className="lg:col-span-5">
            <Eyebrow>Pan size guide</Eyebrow>
            <h2
              id="pan-heading"
              className="font-display mt-4 text-5xl leading-[0.9] uppercase sm:text-6xl"
            >
              How much food do I need?
            </h2>
            <p className="text-foreground/80 mt-6 max-w-md text-lg leading-8">
              Plan one full pan of each dish for every {FULL} guests, or one half pan for every{" "}
              {HALF}.
              {FIFTY
                ? ` For 50 guests, that is ${FIFTY.fullPans} full pans or ${FIFTY.halfPans} half pans of each dish.`
                : null}
            </p>
          </div>
          <div className="min-w-0 lg:col-span-6 lg:col-start-7">
            <PanGuideTable />
            <p className="text-muted-foreground mt-4 text-sm">
              Estimates per dish. For big appetites or long events, order toward the higher number.
            </p>
          </div>
        </div>
      </section>

      <FreeCakeBand link={{ label: "See the cake menu", href: PAGES.cakes.path }} />

      <section aria-labelledby="events-heading">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-28">
          <div className="lg:col-span-7">
            <h2
              id="events-heading"
              className="text-highlight text-xs font-semibold tracking-[0.2em] uppercase"
            >
              Events we cater
            </h2>
            <ul className="mt-6">
              {CATERED_EVENTS.map((event) => (
                <li
                  key={event}
                  className="font-display border-b py-2 text-5xl leading-none uppercase first:border-t sm:text-6xl"
                >
                  {event}
                </li>
              ))}
            </ul>
          </div>
          <aside className="bg-card self-end rounded-[1.75rem] border p-8 lg:col-span-4 lg:col-start-9">
            <Eyebrow>Both services, one text</Eyebrow>
            <h3 className="font-display mt-4 text-3xl leading-none uppercase">
              Matching shirts for the same event.
            </h3>
            <p className="text-muted-foreground mt-4 leading-7">
              {COMPANY.divisions.apparel} prints the reunion or party shirts while we cook. Tell us
              both in one message.
            </p>
            {reunion ? (
              <Link
                href={productPath(reunion)}
                className="group mt-6 inline-flex items-center gap-1.5 font-semibold underline-offset-4 hover:underline"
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
