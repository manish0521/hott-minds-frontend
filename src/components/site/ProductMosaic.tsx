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
    <ul className={cn("grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4", className)}>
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
                  "relative overflow-hidden bg-white",
                  isFeature ? "aspect-square lg:aspect-auto lg:flex-1" : "aspect-square"
                )}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={
                    isFeature
                      ? "(min-width: 1024px) 40rem, 100vw"
                      : "(min-width: 1024px) 20rem, 50vw"
                  }
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                />
                {product.badge ? (
                  <span className="bg-ink text-bone absolute top-3 left-3 rounded-full px-2.5 py-1 text-[0.6875rem] font-semibold tracking-wider uppercase">
                    {product.badge}
                  </span>
                ) : null}
              </div>
              <div className="flex items-end justify-between gap-3 p-4">
                <div className="min-w-0">
                  <Heading
                    className={cn(
                      "font-display leading-none uppercase",
                      isFeature ? "text-3xl sm:text-4xl" : "text-lg sm:text-xl"
                    )}
                  >
                    {product.shortName}
                  </Heading>
                  <p className="text-muted-foreground mt-1.5 text-sm">
                    <span className="text-highlight font-semibold">{product.price}</span>
                    {product.youthPrice ? ` adult · ${product.youthPrice} youth` : null}
                  </p>
                </div>
                <ArrowUpRight
                  aria-hidden
                  className="text-muted-foreground group-hover:text-foreground size-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
