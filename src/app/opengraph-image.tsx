import { COMPANY } from "@/constants/company";
import { renderOgImage } from "@/lib/og-image";

export const alt = `${COMPANY.name}: custom DTF apparel and party catering in ${COMPANY.contacts.location.city}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: `${COMPANY.contacts.location.city} · Apparel & catering`,
    title: "Pressed shirts.",
    accent: "Hot pans.",
    tagline: `Custom DTF tees from ${COMPANY.pricing.adultTee}, plus party pans & homemade cakes. One text for both.`,
    image: "/images/hott-minds-family-reunion.png",
  });
}
