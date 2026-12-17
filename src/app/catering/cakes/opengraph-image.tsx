import { COMPANY } from "@/constants/company";
import { renderOgImage } from "@/lib/og-image";

export const alt = `Homemade pound cakes and rum infusion cakes by ${COMPANY.divisions.catering}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: `${COMPANY.divisions.catering} · Cakes`,
    title: "Pound cakes.",
    accent: "Rum cakes.",
    tagline: `Lemon, vanilla, butter & sweet potato, plus rum infusion cakes. Free cake on ${COMPANY.pricing.cateringCakePromoThreshold}+ catering orders.`,
    image: "/images/hott-meals-rum-bundt-cake.jpg",
  });
}
