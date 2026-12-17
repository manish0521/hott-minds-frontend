import type { FaqItem } from "./faq";

export type ProductCategory = "shirts" | "hoodies" | "caps" | "mugs";

export interface ProductImage {
  src: string;
  /** Describes what the photo shows */
  alt: string;
  /** Short view label, e.g. "Front" or "Back" */
  label?: string;
}

export interface Product {
  id: string;
  /** URL segment under /apparel */
  slug: string;
  name: string;
  /** Short name for cards and breadcrumbs */
  shortName: string;
  category: ProductCategory;
  categoryLabel: string;
  price: string;
  youthPrice?: string;
  /** First image is the primary photo */
  images: ProductImage[];
  badge?: string;
  description: string;
  specs: string[];
  /** Direct answer that opens the product page (40–60 words) */
  answer: string;
  seo: { title: string; description: string };
  faqs: FaqItem[];
}
