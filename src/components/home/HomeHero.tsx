import { ArrowUpRight, MessageSquareText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Eyebrow from "@/components/site/Eyebrow";
import PillLink from "@/components/site/PillLink";
import { PAN_SIZES } from "@/constants/catering";
import { COMPANY, getSmsLink } from "@/constants/company";
import { PAGES } from "@/constants/site";

const SERVICES = [
  {
    number: "01",
    tag: "Apparel",
    name: COMPANY.divisions.apparel,
    kind: "Custom DTF apparel",
    meta: `Adult ${COMPANY.pricing.adultTee.replace(".00", "")} · Youth ${COMPANY.pricing.youthTee.replace(".00", "")} · Ships nationwide`,
    href: PAGES.apparel.path,
    image: "/images/hott-minds-flame-tee.jpg",
    alt: "Black Hott Minds tee with flaming H logos",
  },
  {
    number: "02",
    tag: "Catering",
    name: COMPANY.divisions.catering,
    kind: "Party catering & cakes",
    meta: `Pans serve ${PAN_SIZES.half.min}–${PAN_SIZES.full.max} · ${COMPANY.contacts.location.city}`,
    href: PAGES.catering.path,
    image: "/images/hott-meals-rum-bundt-cake.jpg",
    alt: "Glazed bundt cake topped with chopped pecans",
  },
] as const;

export default function HomeHero() {
  const { city, region } = COMPANY.contacts.location;
  const HERO_FACTS = [
    { value: COMPANY.pricing.adultTee.replace(".00", ""), label: "Adult custom tee" },
    { value: "24 hr", label: "Digital art proof" },
    {
      value: `${COMPANY.pricing.cateringCakePromoThreshold.replace(".00", "")}+`,
      label: "Free pound cake",
    },
  ];

  return (
    <section className="border-b">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:items-stretch lg:gap-10 lg:px-8 lg:py-14">
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <Eyebrow>
              {city}, {region} · Run by {COMPANY.owners.combined}
            </Eyebrow>
            <h1 className="font-display mt-5 text-[clamp(3.25rem,5.4vw,5.25rem)] leading-[0.9] uppercase">
              <span className="block">Pressed shirts.</span>
              <span className="block text-transparent [-webkit-text-stroke:1.75px_var(--foreground)]">
                Hot pans.
              </span>
            </h1>
            <p className="text-foreground/80 mt-6 max-w-xl text-base leading-7 text-pretty sm:text-lg sm:leading-8">
              {COMPANY.name} is a {city} small business with two services.{" "}
              {COMPANY.divisions.apparel} prints custom DTF shirts, hoodies, caps and mugs.{" "}
              {COMPANY.divisions.catering} caters parties with hot pans and homemade cakes. One text
              covers either — or both.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <PillLink href={PAGES.apparel.path}>Custom apparel</PillLink>
              <PillLink href={PAGES.catering.path} variant="outline">
                Catering &amp; cakes
              </PillLink>
              <a
                href={getSmsLink(`Hi ${COMPANY.name}! I'd like to place an order.`)}
                className="text-muted-foreground hover:text-foreground inline-flex min-h-10 items-center gap-1.5 px-2 text-sm font-semibold transition-colors"
              >
                <MessageSquareText aria-hidden className="text-highlight size-4" />
                Text {COMPANY.contacts.phone.display}
              </a>
            </div>
          </div>

          <dl className="border-border mt-10 grid grid-cols-3 border-t pt-5">
            {HERO_FACTS.map((fact) => (
              <div
                key={fact.label}
                className="border-border flex flex-col-reverse border-r pr-3 last:border-r-0 [&:not(:first-child)]:pl-4"
              >
                <dt className="text-muted-foreground mt-1 text-xs">{fact.label}</dt>
                <dd className="font-display text-2xl leading-none tabular-nums sm:text-3xl">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <ul className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:col-span-6">
          {SERVICES.map((service) => (
            <li key={service.href} className="flex">
              <Link
                href={service.href}
                className="group bg-card hover:border-border-strong focus-visible:ring-ring flex w-full flex-col overflow-hidden rounded-2xl border transition-colors"
              >
                <div className="bg-paper relative aspect-[4/5] overflow-hidden lg:aspect-auto lg:min-h-80 lg:flex-1">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    loading="eager"
                    fetchPriority="high"
                    sizes="(min-width: 1024px) 20rem, 46vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                  <span className="bg-ink/92 text-bone absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold tracking-wider uppercase backdrop-blur-xs">
                    <span className="font-display text-primary text-sm leading-none">
                      {service.number}
                    </span>
                    <span>{service.tag}</span>
                  </span>
                </div>
                <div className="border-border/70 flex items-end justify-between gap-2 border-t p-3.5 sm:p-4">
                  <span className="min-w-0">
                    <span className="font-display block text-lg leading-[0.95] uppercase sm:text-2xl">
                      {service.kind}
                    </span>
                    <span className="text-muted-foreground mt-1 block truncate text-xs">
                      {service.name}
                    </span>
                    <span className="text-highlight mt-1.5 hidden text-xs font-medium sm:block">
                      {service.meta}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="border-border text-muted-foreground group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground grid size-8 shrink-0 place-items-center rounded-full border transition-colors sm:size-9"
                  >
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
