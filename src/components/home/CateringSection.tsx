import { Gift } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Eyebrow from "@/components/site/Eyebrow";
import PillLink from "@/components/site/PillLink";
import { PAN_SIZES, SAVORY_FEASTS } from "@/constants/catering";
import { COMPANY } from "@/constants/company";
import { PAGES } from "@/constants/site";

/** Home section 02 — the catering service, on a warm bone band. */
export default function CateringSection() {
  return (
    <section
      id="catering"
      aria-labelledby="catering-heading"
      className="bg-bone-2 overflow-x-clip border-y"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:items-stretch lg:px-8 lg:py-26">
        <div className="flex flex-col justify-between gap-5 lg:col-span-5">
          <figure className="bg-card border-border-strong overflow-hidden rounded-2xl border p-2.5">
            <div className="bg-paper relative aspect-square overflow-hidden rounded-xl">
              <Image
                src="/images/hott-meals-rum-bundt-cake.jpg"
                alt="Glazed bundt cake topped with chopped pecans, with one slice cut to show the golden crumb"
                fill
                sizes="(min-width: 1024px) 30rem, 90vw"
                className="object-cover"
              />
            </div>
            <figcaption className="text-muted-foreground px-2 pt-3 pb-1 text-xs">
              Whole homemade pound &amp; rum infusion cakes · Baked in{" "}
              {COMPANY.contacts.location.city}
            </figcaption>
          </figure>

          <Link
            href={PAGES.cakes.path}
            className="group bg-card hover:border-border-strong border-border flex items-center gap-4 rounded-2xl border p-4 transition-colors sm:p-5"
          >
            <div className="border-border-strong relative size-22 shrink-0 overflow-hidden rounded-full border bg-black sm:size-26">
              <Image
                src="/images/hott-meals-enhanced-flyer.png"
                alt="Hott Meals Instantly seal listing pound cakes, infused rum cakes, and the free cake offer"
                fill
                sizes="7rem"
                className="scale-[1.06] object-cover transition-transform duration-300 group-hover:scale-[1.1]"
              />
            </div>
            <div className="min-w-0">
              <p className="text-highlight flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase">
                <Gift aria-hidden className="size-3.5 shrink-0" />
                <span>Free cake promo</span>
              </p>
              <p className="font-display mt-1 text-xl leading-tight uppercase sm:text-2xl">
                Free whole pound cake over {COMPANY.pricing.cateringCakePromoThreshold}
              </p>
              <p className="text-muted-foreground mt-1 text-xs leading-5">
                Included with food catering orders over {COMPANY.pricing.cateringCakePromoThreshold}
                . Excludes infusion cakes.
              </p>
            </div>
          </Link>
        </div>

        <div className="flex flex-col justify-between lg:col-span-6 lg:col-start-7">
          <div>
            <div className="flex items-center gap-4">
              <span
                aria-hidden
                className="font-display text-6xl leading-none text-transparent [-webkit-text-stroke:1.5px_var(--muted-foreground)] sm:text-7xl"
              >
                02
              </span>
              <span className="bg-border-strong h-px flex-1" aria-hidden />
            </div>
            <Eyebrow className="mt-6">{COMPANY.divisions.catering}</Eyebrow>
            <h2
              id="catering-heading"
              className="font-display mt-3 text-4xl leading-[0.92] text-balance uppercase sm:text-6xl"
            >
              Party catering &amp; homemade cakes.
            </h2>
            <p className="text-foreground/80 mt-5 max-w-lg text-base leading-7 sm:text-lg sm:leading-8">
              Hot buffet pans for birthdays, reunions, repasts and celebrations in{" "}
              {COMPANY.contacts.location.city}, plus whole homemade pound cakes and rum infusion
              cakes.
            </p>

            <dl className="bg-card border-border mt-7 grid grid-cols-2 rounded-2xl border">
              <div className="border-border flex flex-col-reverse border-r p-4 sm:p-5">
                <dt className="text-muted-foreground mt-1 text-xs sm:text-sm">
                  guests per half pan
                </dt>
                <dd className="font-display text-4xl leading-none tabular-nums sm:text-5xl">
                  {PAN_SIZES.half.min}–{PAN_SIZES.half.max}
                </dd>
              </div>
              <div className="flex flex-col-reverse p-4 sm:p-5">
                <dt className="text-muted-foreground mt-1 text-xs sm:text-sm">
                  guests per full pan
                </dt>
                <dd className="font-display text-4xl leading-none tabular-nums sm:text-5xl">
                  {PAN_SIZES.full.min}–{PAN_SIZES.full.max}
                </dd>
              </div>
            </dl>

            <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
              {SAVORY_FEASTS.map((dish, idx) => (
                <li
                  key={dish.title}
                  className="border-border-strong/60 flex items-baseline gap-2.5 border-b py-3 text-sm font-medium"
                >
                  <span className="text-highlight font-mono text-xs tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{dish.title}</span>
                </li>
              ))}
              <li className="border-border-strong/60 flex items-baseline gap-2.5 border-b py-3 text-sm font-medium">
                <span className="text-highlight font-mono text-xs tabular-nums">06</span>
                <span>Pound &amp; rum infusion cakes</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <PillLink href={PAGES.catering.path}>See the catering menu</PillLink>
            <PillLink href={PAGES.cakes.path} variant="outline">
              Cake menu
            </PillLink>
          </div>
        </div>
      </div>
    </section>
  );
}
