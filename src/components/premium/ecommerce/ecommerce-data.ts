export type CommerceProduct = {
  /** Unique product key. */
  id: string;
  /** Product name shown as the page heading. */
  name: string;
  /** Short product copy shown on the detail view. */
  description: string;
  /** Category shown above the name. */
  category: string;
  /** Price in minor currency units (for example, cents for USD). */
  price: number;
  /** Main image URL. */
  image: string;
  /** Alt text for the main image. */
  imageAlt: string;
  /** Gallery images for the detail view; falls back to the main image. */
  images?: readonly { src: string; alt: string }[];
  /** Optional badge shown over the product image, such as "Bestseller". */
  label?: string;
};

export function commercePrice(amount: number, currency = "USD") {
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  });
  const digits = formatter.resolvedOptions().maximumFractionDigits ?? 2;
  return formatter.format(amount / 10 ** digits);
}
