import type { MetadataRoute } from "next";
import { PRODUCTS, productPath } from "@/constants/products";
import { PAGES, absoluteUrl } from "@/constants/site";

// Prerendered at build time, so lastModified is the deploy date. Google ignores
// changefreq/priority, so they're omitted.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const page = (path: string, images: string[] = []): MetadataRoute.Sitemap[number] => ({
    url: absoluteUrl(path),
    lastModified,
    ...(images.length > 0 ? { images: images.map((src) => absoluteUrl(src)) } : {}),
  });
  const productImages = PRODUCTS.flatMap((product) => product.images.map((image) => image.src));

  return [
    page(PAGES.home.path, [
      "/images/hott-minds-flame-tee.jpg",
      "/images/hott-meals-rum-bundt-cake.jpg",
    ]),
    page(PAGES.apparel.path, [...productImages, "/images/official-price-sheet.jpg"]),
    ...PRODUCTS.map((product) =>
      page(
        productPath(product),
        product.images.map((image) => image.src)
      )
    ),
    page(PAGES.dtfGuide.path, ["/images/hott-minds-flame-hoodie-back.png"]),
    page(PAGES.catering.path, ["/images/hott-meals-rum-bundt-cake.jpg"]),
    page(PAGES.cakes.path, [
      "/images/hott-meals-rum-bundt-cake.jpg",
      "/images/hott-meals-enhanced-flyer.png",
    ]),
    page(PAGES.contact.path),
  ];
}
