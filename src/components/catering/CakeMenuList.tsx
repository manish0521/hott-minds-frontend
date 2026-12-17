import { CAKES } from "@/constants/catering";
import { COMPANY } from "@/constants/company";
import type { CakeCategory } from "@/types";

const SECTIONS: { type: CakeCategory; title: string; note: string }[] = [
  {
    type: "pound",
    title: "Homemade pound cakes",
    note: `Whole cakes · one is free with food orders over ${COMPANY.pricing.cateringCakePromoThreshold}`,
  },
  {
    type: "infusion",
    title: "Rum infusion cakes",
    note: "Whole cakes · not part of the free-cake offer",
  },
];

/** Cake menu set as two printed lists with hairline rules. */
export default function CakeMenuList() {
  return (
    <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
      {SECTIONS.map((section) => (
        <div key={section.type}>
          <h3 className="font-display text-4xl uppercase">{section.title}</h3>
          <p className="text-muted-foreground mt-2 text-sm">{section.note}</p>
          <ul className="mt-6 border-t">
            {CAKES.filter((cake) => cake.type === section.type).map((cake) => (
              <li key={cake.name} className="border-b py-5">
                <h4 className="text-lg font-semibold">{cake.name}</h4>
                <p className="text-muted-foreground mt-1 leading-7">{cake.description}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
