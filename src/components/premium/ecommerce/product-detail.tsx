"use client";

import { Check, MessageSquareText, Phone } from "lucide-react";
import { useState } from "react";
import { ButtonLink } from "@/components/motion/button";
import {
  AnimatedSelect,
  AnimatedSelectContent,
  AnimatedSelectItem,
  AnimatedSelectTrigger,
} from "@/components/premium/animated-select";
import { cn } from "@/lib/utils";
import { type CommerceProduct, commercePrice } from "./ecommerce-data";
import { ProductGallery } from "./product-gallery";

export type ProductOption = {
  /** Unique option key used as the select value. */
  id: string;
  /** Option name shown in the picker, such as "Adult sizes". */
  name: string;
  /** Short note shown in the picker and under it. */
  description: string;
  /** Option price in minor currency units. */
  price: number;
  /** Text-message link that orders this option. */
  orderHref: string;
};

export type ProductDetailProps = {
  /** Product to show. */
  product: CommerceProduct;
  /** Small line above the product name. */
  eyebrow: string;
  /** Options offered in the picker; the picker hides when empty. */
  options?: readonly ProductOption[];
  /** Label above the option picker. */
  optionLabel?: string;
  /** Text-message link used when there are no options. */
  orderHref: string;
  /** Phone link for the call button. */
  callHref: string;
  /** Short line under the price, such as what the price includes. */
  priceNote?: string;
  /** ISO currency code used to format prices. Defaults to USD. */
  currency?: string;
  /** Short selling points shown as a checklist. */
  highlights?: readonly string[];
  /** Small print under the order buttons. */
  notes?: readonly string[];
  className?: string;
};

/**
 * Product view for made-to-order goods: gallery, price, an option picker, and
 * "Text to order" instead of a cart. The page heading is the product name (h1).
 */
export function ProductDetail({
  product,
  eyebrow,
  options = [],
  optionLabel = "Choose an option",
  orderHref,
  callHref,
  priceNote,
  currency = "USD",
  highlights = [],
  notes = [],
  className,
}: ProductDetailProps) {
  const [optionId, setOptionId] = useState(options[0]?.id ?? "");
  const option = options.find((item) => item.id === optionId) ?? options[0];
  const price = option?.price ?? product.price;

  return (
    <section className={cn("bg-background text-foreground w-full py-10 sm:py-14", className)}>
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-6">
          <ProductGallery key={product.id} product={product} />
        </div>
        <div className="max-w-xl lg:col-span-6">
          <p className="text-highlight text-xs font-semibold tracking-[0.2em] uppercase">
            {eyebrow}
          </p>
          <h1 className="font-display mt-4 text-5xl leading-[0.92] text-balance uppercase sm:text-6xl">
            {product.name}
          </h1>
          <p className="text-muted-foreground mt-5 text-base leading-7">{product.description}</p>
          <p className="mt-6 flex items-baseline gap-3">
            <span className="font-display text-highlight text-4xl tabular-nums">
              {commercePrice(price, currency)}
            </span>
            {priceNote ? <span className="text-muted-foreground text-sm">{priceNote}</span> : null}
          </p>
          {highlights.length > 0 ? (
            <ul className="border-border mt-7 space-y-3 border-t pt-6">
              {highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-3 text-sm">
                  <span className="bg-muted flex size-5 shrink-0 items-center justify-center rounded-full">
                    <Check className="size-3" aria-hidden="true" />
                  </span>
                  {highlight}
                </li>
              ))}
            </ul>
          ) : null}
          {options.length > 0 && (
            <div className="mt-8">
              <p className="mb-2 text-sm font-medium">{optionLabel}</p>
              <AnimatedSelect value={option?.id} onValueChange={setOptionId}>
                <AnimatedSelectTrigger aria-label={optionLabel} className="w-full" />
                <AnimatedSelectContent>
                  {options.map((item) => (
                    <AnimatedSelectItem
                      key={item.id}
                      value={item.id}
                      description={item.description}
                    >
                      {item.name}
                    </AnimatedSelectItem>
                  ))}
                </AnimatedSelectContent>
              </AnimatedSelect>
              <p className="text-muted-foreground mt-2 min-h-5 text-xs">{option?.description}</p>
            </div>
          )}
          <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto]">
            <ButtonLink
              href={option?.orderHref ?? orderHref}
              size="lg"
              className="w-full font-semibold"
            >
              <MessageSquareText className="size-4" aria-hidden="true" />
              Text to order
            </ButtonLink>
            <ButtonLink href={callHref} variant="outline" size="lg">
              <Phone className="size-4" aria-hidden="true" />
              Call
            </ButtonLink>
          </div>
          {notes.length > 0 ? (
            <ul className="text-muted-foreground mt-5 space-y-1.5 text-xs leading-5">
              {notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}
