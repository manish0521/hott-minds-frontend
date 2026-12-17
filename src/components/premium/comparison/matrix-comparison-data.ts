import type { LucideIcon } from "lucide-react";

export type MatrixComparisonProduct = {
  /** Key used to look up this product's value in each feature. */
  id: string;
  /** Name shown in the column header. */
  name: string;
  /** Optional icon shown above the name in a round chip. */
  icon?: LucideIcon;
};
export type MatrixComparisonFeature = {
  /** Unique key for the row. */
  id: string;
  /** Row label. */
  name: string;
  /** Value per product id: true or false show an icon, text shows as is, missing shows "Not specified". */
  values: Record<string, boolean | string>;
};
