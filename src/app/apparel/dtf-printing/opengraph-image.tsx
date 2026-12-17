import { COMPANY } from "@/constants/company";
import { renderOgImage } from "@/lib/og-image";

export const alt = `What is DTF printing? A guide by ${COMPANY.divisions.apparel}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "DTF printing guide",
    title: "What is",
    accent: "DTF printing?",
    tagline:
      "Full color, no setup fees, 60+ washes. How it works and how it compares with screen printing.",
    image: "/images/hott-minds-flame-hoodie-back.png",
  });
}
