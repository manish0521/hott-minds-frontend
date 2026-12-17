import { Gift } from "lucide-react";
import Image from "next/image";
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
      <div className="mx-auto grid max-w-7xl gap-14 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-28">
        <div className="relative self-start lg:col-span-5">
          <div className="border-foreground relative aspect-square overflow-hidden rounded-[1.75rem] border-2 bg-white">
            <Image
              src="/images/hott-meals-rum-bundt-cake.jpg"
              alt="Glazed bundt cake topped with chopped pecans, with one slice cut to show the golden crumb"
              fill
              sizes="(min-width: 1024px) 30rem, 90vw"
              className="object-cover"
            />
          </div>
          <div className="border-foreground absolute right-3 -bottom-8 w-2/5 rotate-3 overflow-hidden rounded-full border-2 bg-white shadow-xl lg:-right-6">
            <Image
              src="/images/hott-meals-enhanced-flyer.png"
              alt="Hott Meals Instantly flyer listing pound cakes, infused rum cakes, and the free cake offer"
              width={320}
              height={320}
              sizes="12rem"
              className="h-auto w-full"
            />
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <span
            aria-hidden
            className="font-display block text-8xl leading-none text-transparent [-webkit-text-stroke:1.5px_var(--muted-foreground)]"
          >
            02
          </span>
          <Eyebrow className="mt-8">{COMPANY.divisions.catering}</Eyebrow>
          <h2
            id="catering-heading"
            className="font-display mt-4 text-5xl leading-[0.9] text-balance uppercase sm:text-6xl"
          >
            Party catering &amp; homemade cakes.
          </h2>
          <p className="text-foreground/80 mt-6 max-w-lg text-lg leading-8">
            Hot buffet pans for birthdays, reunions, repasts and celebrations in{" "}
            {COMPANY.contacts.location.city}, plus whole homemade pound cakes and rum infusion
            cakes.
          </p>

          <dl className="mt-8 grid grid-cols-2 border-y">
            <div className="flex flex-col-reverse border-r py-5 pr-4">
              <dt className="text-muted-foreground mt-1 text-sm">guests per half pan</dt>
              <dd className="font-display text-5xl tabular-nums">
                {PAN_SIZES.half.min}–{PAN_SIZES.half.max}
              </dd>
            </div>
            <div className="flex flex-col-reverse py-5 pl-6">
              <dt className="text-muted-foreground mt-1 text-sm">guests per full pan</dt>
              <dd className="font-display text-5xl tabular-nums">
                {PAN_SIZES.full.min}–{PAN_SIZES.full.max}
              </dd>
            </div>
          </dl>

          <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
            {SAVORY_FEASTS.map((dish) => (
              <li key={dish.title} className="border-b py-3 text-sm font-medium">
                {dish.title}
              </li>
            ))}
            <li className="border-b py-3 text-sm font-medium">Pound &amp; rum infusion cakes</li>
          </ul>

          <p className="bg-background mt-8 flex items-start gap-3 rounded-2xl border p-4 text-sm leading-6">
            <Gift aria-hidden className="text-highlight mt-0.5 size-5 shrink-0" />
            <span>
              <strong className="font-semibold">Free whole pound cake</strong> on any food catering
              order over{" "}
              <span className="text-highlight font-semibold">
                {COMPANY.pricing.cateringCakePromoThreshold}
              </span>
              . Excludes infusion cakes.
            </span>
          </p>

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
