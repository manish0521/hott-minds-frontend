import { CAKES } from "@/constants/catering";
import { COMPANY } from "@/constants/company";
import type { CakeCategory } from "@/types";

const SECTIONS: { type: CakeCategory; title: string; badge: string; note: string }[] = [
  {
    type: "pound",
    title: "Homemade pound cakes",
    badge: `Free over ${COMPANY.pricing.cateringCakePromoThreshold}`,
    note: `Baked whole · choose one free with any food catering order over ${COMPANY.pricing.cateringCakePromoThreshold}`,
  },
  {
    type: "infusion",
    title: "Rum infusion cakes",
    badge: "Signature spirit-infused",
    note: "Baked whole and slow-soaked · ordered separately from the free-cake promo",
  },
];

/** Cake menu set as two framed editorial menu cards. */
export default function CakeMenuList() {
  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
      {SECTIONS.map((section) => (
        <div
          key={section.type}
          className="bg-card border-border flex flex-col rounded-2xl border p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-3xl uppercase sm:text-4xl">{section.title}</h3>
            <span className="bg-muted text-highlight rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase">
              {section.badge}
            </span>
          </div>
          <p className="text-muted-foreground mt-2 text-sm">{section.note}</p>
          <ul className="border-border mt-6 border-t">
            {CAKES.filter((cake) => cake.type === section.type).map((cake, index) => (
              <li
                key={cake.name}
                className="border-border flex items-start gap-4 border-b py-5 last:border-b-0 last:pb-0"
              >
                <span
                  aria-hidden
                  className="text-highlight mt-1 font-mono text-xs font-semibold tabular-nums"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h4 className="text-base font-semibold sm:text-lg">{cake.name}</h4>
                  <p className="text-muted-foreground mt-1 text-sm leading-6">{cake.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
