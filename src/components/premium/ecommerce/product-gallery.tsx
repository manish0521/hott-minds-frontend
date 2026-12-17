"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/motion/button";
import { useHydratedReducedMotion } from "@/lib/hooks/use-hydrated-reduced-motion";
import { cn } from "@/lib/utils";
import type { CommerceProduct } from "./ecommerce-data";

export function ProductGallery({ product }: { product: CommerceProduct }) {
  const images = product.images?.length
    ? product.images
    : [{ src: product.image, alt: product.imageAlt }];
  const [active, setActive] = useState(0);
  const viewport = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const reduce = useHydratedReducedMotion();
  const current = Math.min(active, images.length - 1);
  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const observer = new ResizeObserver(() => {
      const next = Math.min(indexRef.current, images.length - 1);
      element.scrollTo({
        left: next * element.clientWidth,
        behavior: "instant",
      });
      indexRef.current = next;
      setActive(next);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [images.length]);
  function select(index: number) {
    const element = viewport.current;
    if (!element) return;
    element.scrollTo({
      left: Math.max(0, Math.min(index, images.length - 1)) * element.clientWidth,
      behavior: reduce ? "instant" : "smooth",
    });
  }
  return (
    <div className="min-w-0">
      <div className="bg-paper border-border-strong relative overflow-hidden rounded-3xl border">
        <div
          ref={viewport}
          role="group"
          aria-roledescription="carousel"
          aria-label={`${product.name} images`}
          // biome-ignore lint/a11y/noNoninteractiveTabindex: Gallery supports arrow-key navigation and native scrolling.
          tabIndex={0}
          onScroll={(event) => {
            const element = event.currentTarget;
            if (!element.clientWidth) return;
            const next = Math.max(
              0,
              Math.min(images.length - 1, Math.round(element.scrollLeft / element.clientWidth))
            );
            indexRef.current = next;
            setActive(next);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") {
              event.preventDefault();
              select(current + 1);
            } else if (event.key === "ArrowLeft") {
              event.preventDefault();
              select(current - 1);
            } else if (event.key === "Home") {
              event.preventDefault();
              select(0);
            } else if (event.key === "End") {
              event.preventDefault();
              select(images.length - 1);
            }
          }}
          className="scrollbar-hide focus-visible:ring-ring flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain outline-none focus-visible:ring-2 focus-visible:ring-inset"
        >
          {images.map((image, index) => (
            <div
              key={image.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${images.length}`}
              aria-hidden={index !== current}
              className="relative aspect-square w-full shrink-0 snap-center snap-always"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 36rem, 100vw"
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : undefined}
                draggable={false}
                className="object-cover"
              />
            </div>
          ))}
        </div>
        {product.label && (
          <span className="bg-primary text-primary-foreground pointer-events-none absolute top-5 left-5 rounded-full px-3 py-1.5 text-xs font-semibold tracking-wider uppercase">
            {product.label}
          </span>
        )}
        {images.length > 1 && (
          <div className="absolute right-4 bottom-4 flex items-center gap-2">
            <Button
              size="icon"
              variant="secondary"
              onClick={() => select(current - 1)}
              disabled={current === 0}
              aria-label="Previous product image"
              className="bg-background focus-visible:ring-ring size-9 h-9 rounded-full border-0 focus-visible:ring-2"
            >
              <ChevronLeft className="size-4" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              onClick={() => select(current + 1)}
              disabled={current === images.length - 1}
              aria-label="Next product image"
              className="bg-background focus-visible:ring-ring size-9 h-9 rounded-full border-0 focus-visible:ring-2"
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        )}
      </div>
      {images.length > 1 && (
        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="flex min-w-0 gap-2 overflow-x-auto p-1">
            {images.map((image, index) => (
              <Button
                key={image.src}
                variant="ghost"
                onClick={() => select(index)}
                aria-label={`Show product image ${index + 1}: ${image.alt}`}
                aria-pressed={current === index}
                className={cn(
                  "focus-visible:ring-ring size-9 h-9 shrink-0 overflow-hidden rounded-full p-0 focus-visible:ring-2",
                  current === index
                    ? "ring-foreground ring-offset-background ring-2 ring-offset-2"
                    : "opacity-60 hover:opacity-100"
                )}
              >
                <Image
                  src={image.src}
                  alt=""
                  width={72}
                  height={72}
                  className="size-full object-cover"
                />
              </Button>
            ))}
          </div>
          <output className="text-muted-foreground shrink-0 text-xs tabular-nums">
            <span className="sr-only">Image </span>
            {current + 1} / {images.length}
          </output>
        </div>
      )}
    </div>
  );
}
