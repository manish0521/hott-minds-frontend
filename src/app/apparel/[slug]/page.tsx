import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { ProductDetail, type ProductOption } from "@/components/premium/ecommerce/product-detail";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import CtaBand from "@/components/site/CtaBand";
import Eyebrow from "@/components/site/Eyebrow";
import PageFaq from "@/components/site/PageFaq";
import ProductMosaic from "@/components/site/ProductMosaic";
import { COMPANY, getSmsLink } from "@/constants/company";
import { PRODUCTS, getProduct, productPath } from "@/constants/products";
import { PAGES } from "@/constants/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbTrail, productJsonLd } from "@/lib/structured-data";
import type { Product } from "@/types";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

// Only the products in PRODUCTS have pages; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  return pageMetadata({
    path: productPath(product),
    name: product.shortName,
    title: product.seo.title,
    description: product.seo.description,
  });
}

/** "$25.00" → 2500 */
function toCents(price: string): number {
  return Math.round(Number.parseFloat(price.replace(/[^0-9.]/g, "")) * 100);
}

function orderLink(product: Product, option?: string): string {
  return getSmsLink(
    `Hi ${COMPANY.name}! I'd like to order the ${product.shortName}${option ? ` (${option})` : ""}.`
  );
}

function productOptions(product: Product): ProductOption[] {
  if (!product.youthPrice) return [];
  return [
    {
      id: "adult",
      name: "Adult sizes",
      description: `${product.price} each · front print included`,
      price: toCents(product.price),
      orderHref: orderLink(product, "adult sizes"),
    },
    {
      id: "youth",
      name: "Youth sizes",
      description: `${product.youthPrice} each · front print included`,
      price: toCents(product.youthPrice),
      orderHref: orderLink(product, "youth sizes"),
    },
  ];
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const trail = breadcrumbTrail(PAGES.apparel, {
    name: product.shortName,
    path: productPath(product),
  });
  const others = PRODUCTS.filter((item) => item.id !== product.id);

  return (
    <>
      <JsonLd data={productJsonLd(product, trail)} />
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <Breadcrumbs trail={trail} />
      </div>
      <ProductDetail
        product={{
          id: product.id,
          name: product.name,
          description: product.description,
          category: product.categoryLabel,
          price: toCents(product.price),
          image: product.images[0].src,
          imageAlt: product.images[0].alt,
          images: product.images.map(({ src, alt }) => ({ src, alt })),
          label: product.badge,
        }}
        eyebrow={`${COMPANY.divisions.apparel} · ${product.categoryLabel}`}
        options={productOptions(product)}
        optionLabel="Sizes"
        orderHref={orderLink(product)}
        callHref={COMPANY.contacts.phone.tel}
        priceNote={product.youthPrice ? "Front print included" : "Made to order"}
        highlights={product.specs}
        notes={[
          "Digital art proof within 24 hours, before anything is printed.",
          `Printed in 3–5 days · ${COMPANY.contacts.location.city} pickup or tracked shipping nationwide.`,
          COMPANY.operations.salesPolicyNotice,
        ]}
      />

      <section aria-labelledby="summary-heading" className="bg-bone-2 border-y">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-4">
            <Eyebrow>In short</Eyebrow>
            <h2
              id="summary-heading"
              className="font-display mt-3 text-4xl leading-[0.92] uppercase"
            >
              {product.shortName}
            </h2>
          </div>
          <p className="text-foreground/85 bg-card border-border rounded-2xl border p-6 text-base leading-7 sm:p-7 sm:text-lg sm:leading-8 lg:col-span-8">
            {product.answer}
          </p>
        </div>
      </section>

      <PageFaq faqs={product.faqs} title={`${product.shortName} questions.`} />

      <section aria-labelledby="more-heading" className="bg-bone-2 border-t">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <Eyebrow>More from {COMPANY.divisions.apparel}</Eyebrow>
          <h2 id="more-heading" className="font-display mt-4 text-5xl leading-[0.9] uppercase">
            More to print.
          </h2>
          <ProductMosaic products={others} featureFirst={false} className="mt-10" />
        </div>
      </section>

      <CtaBand
        eyebrow="Questions about sizing or art?"
        title="Text us before you order."
        body="Send your design, sizes, and quantities. We reply within 24 hours with a proof or a quote."
        message={`Hi ${COMPANY.name}! I have a question about the ${product.shortName}.`}
      />
    </>
  );
}
