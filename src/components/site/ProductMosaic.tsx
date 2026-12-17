import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { productPath } from "@/constants/products";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

interface ProductMosaicProps {
  products: Product[];
  /** Heading level for product names */
  headingLevel?: "h3" | "h4";
  /** Show the first product as the large tile. Turn off for an even set of equal tiles. */
  featureFirst?: boolean;
  className?: string;
}

/** Asymmetric product grid: the first product is the large tile. Every tile links to its page. */
export default function ProductMosaic({
  products,
  headingLevel = "h3",
  featureFirst = true,
  className,
}: ProductMosaicProps) {
  const Heading = headingLevel;

  return (
    <ul className={cn("grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4", className)}>
      {products.map((product, index) => {
        const isFeature = featureFirst && index === 0;
        const image = product.images[0];
        return (
          <li key={product.id} className={cn(isFeature && "col-span-2 lg:row-span-2")}>
            <Link
              href={productPath(product)}
              className="group bg-card hover:border-border-strong focus-visible:ring-ring flex h-full flex-col overflow-hidden rounded-2xl border transition-colors"
            >
              <div
                className={cn(
                  "bg-paper relative overflow-hidden",
                  isFeature ? "aspect-square lg:aspect-auto lg:min-h-80 lg:flex-1" : "aspect-square"
                )}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={
                    isFeature
                      ? "(min-width: 1024px) 38rem, 100vw"
                      : "(min-width: 1024px) 19rem, 50vw"
                  }
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                />
                {product.badge ? (
                  <span className="bg-ink/92 text-bone absolute top-3 left-3 rounded-full px-2.5 py-1 text-[0.6875rem] font-semibold tracking-wider uppercase backdrop-blur-xs">
                    {product.badge}
                  </span>
                ) : null}
              </div>
              <div className="border-border/70 flex items-end justify-between gap-3 border-t p-4 sm:p-5">
                <div className="min-w-0">
                  <Heading
                    className={cn(
                      "font-display leading-[0.95] uppercase",
                      isFeature ? "text-2xl sm:text-4xl" : "text-lg sm:text-xl"
                    )}
                  >
                    {product.shortName}
                  </Heading>
                  <p className="text-muted-foreground mt-1.5 text-xs sm:text-sm">
                    <span className="text-highlight font-semibold tabular-nums">
                      {product.price}
                    </span>
                    {product.youthPrice ? ` adult · ${product.youthPrice} youth` : null}
                  </p>
                </div>
                <span
                  aria-hidden
                  className="border-border text-muted-foreground group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground grid size-8 shrink-0 place-items-center rounded-full border transition-colors sm:size-9"
                >
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
