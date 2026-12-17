import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { CAKES } from "@/constants/catering";
import { COMPANY } from "@/constants/company";

/** The free-cake offer on a blaze band — the one place orange fills a whole section, because it is a price. */
export default function FreeCakeBand({ link }: { link?: { label: string; href: string } }) {
  const poundCakes = CAKES.filter((cake) => cake.type === "pound").map((cake) => cake.name);

  return (
    <section
      id="free-cake"
      aria-labelledby="free-cake-heading"
      className="bg-primary text-ink scroll-mt-24"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-20">
        <h2
          id="free-cake-heading"
          className="font-display text-5xl leading-[0.88] text-balance uppercase sm:text-7xl lg:col-span-7"
        >
          Spend over {COMPANY.pricing.cateringCakePromoThreshold}, get a whole pound cake free.
        </h2>
        <div className="lg:col-span-5">
          <p className="text-lg leading-8">
            Any food catering order over {COMPANY.pricing.cateringCakePromoThreshold} comes with a
            free homemade whole pound cake. Pick one:
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {poundCakes.map((name) => (
              <li
                key={name}
                className="border-ink/25 rounded-full border px-3 py-1.5 text-sm font-medium"
              >
                {name}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm font-medium">Excludes infusion cakes.</p>
          {link ? (
            <Link
              href={link.href}
              className="group mt-6 inline-flex items-center gap-1.5 font-semibold underline underline-offset-4"
            >
              {link.label}
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
