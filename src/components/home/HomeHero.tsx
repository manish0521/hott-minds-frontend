import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Eyebrow from "@/components/site/Eyebrow";
import PillLink from "@/components/site/PillLink";
import { COMPANY } from "@/constants/company";
import { PAGES } from "@/constants/site";
import { cn } from "@/lib/utils";

const SERVICES = [
  {
    number: "01",
    name: COMPANY.divisions.apparel,
    kind: "Custom DTF apparel",
    href: PAGES.apparel.path,
    image: "/images/hott-minds-flame-tee.jpg",
    alt: "Black Hott Minds tee with flaming H logos",
  },
  {
    number: "02",
    name: COMPANY.divisions.catering,
    kind: "Party catering & cakes",
    href: PAGES.catering.path,
    image: "/images/hott-meals-rum-bundt-cake.jpg",
    alt: "Glazed bundt cake topped with chopped pecans",
  },
] as const;

export default function HomeHero() {
  const { city, region } = COMPANY.contacts.location;

  return (
    <section className="border-b">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 pt-10 pb-16 sm:px-6 lg:grid-cols-12 lg:items-end lg:px-8 lg:pt-16 lg:pb-24">
        <div className="lg:col-span-7">
          <Eyebrow>
            {city}, {region} · Run by {COMPANY.owners.combined}
          </Eyebrow>
          <h1 className="font-display mt-6 text-[clamp(3.75rem,22vw,5.75rem)] leading-[0.9] uppercase sm:text-[clamp(5rem,12vw,8.75rem)] lg:leading-[0.86]">
            <span className="block">Pressed shirts.</span>
            <span className="block text-transparent [-webkit-text-stroke:2px_var(--foreground)]">
              Hot pans.
            </span>
          </h1>
          <p className="text-foreground/80 mt-8 max-w-xl text-lg leading-8 text-pretty">
            {COMPANY.name} is a {city} small business with two services. {COMPANY.divisions.apparel}{" "}
            prints custom DTF shirts, hoodies, caps and mugs. {COMPANY.divisions.catering} caters
            parties with hot pans and homemade cakes. One text covers either — or both.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <PillLink href={PAGES.apparel.path}>Custom apparel</PillLink>
            <PillLink href={PAGES.catering.path} variant="outline">
              Catering &amp; cakes
            </PillLink>
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-5">
          {SERVICES.map((service, index) => (
            <li key={service.href} className={cn(index === 1 && "translate-y-8 lg:translate-y-14")}>
              <Link
                href={service.href}
                className="group bg-card hover:border-border-strong block overflow-hidden rounded-2xl border transition-colors"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-white">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 18rem, 45vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                  />
                  <span className="font-display bg-ink text-bone absolute top-3 left-3 rounded-full px-2.5 py-1 text-sm">
                    {service.number}
                  </span>
                </div>
                <div className="flex items-end justify-between gap-2 p-3 sm:p-4">
                  <span className="min-w-0">
                    <span className="font-display block text-lg leading-none uppercase sm:text-xl">
                      {service.kind}
                    </span>
                    <span className="text-muted-foreground mt-1 block text-xs leading-snug">
                      {service.name}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="text-muted-foreground group-hover:text-foreground size-4 shrink-0"
                  />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
