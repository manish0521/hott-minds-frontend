import { COMPANY } from "@/constants/company";
import { PRODUCTS, getProduct } from "@/constants/products";
import { renderOgImage } from "@/lib/og-image";

export const alt = `Custom apparel by ${COMPANY.divisions.apparel}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Prerender one card per product at build time, like the product pages.
export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const product = getProduct((await params).slug) ?? PRODUCTS[0];
  return renderOgImage({
    eyebrow: COMPANY.divisions.apparel,
    title: product.shortName,
    accent: product.price,
    tagline: `24-hour art proof · No minimums · ${COMPANY.contacts.location.city} pickup or nationwide shipping`,
    image: product.images[0].src,
  });
}
