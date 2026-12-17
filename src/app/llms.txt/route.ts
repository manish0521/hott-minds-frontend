import { COMPANY } from "@/constants/company";
import { CAKES, PAN_GUIDE, PAN_SIZES, SAVORY_FEASTS } from "@/constants/catering";
import {
  APPAREL_FAQS,
  CAKE_FAQS,
  CATERING_FAQS,
  CONTACT_FAQS,
  DTF_FAQS,
  HOME_FAQS,
} from "@/constants/faqs";
import { PRODUCTS, productPath } from "@/constants/products";
import { PAGES, SITE, absoluteUrl } from "@/constants/site";
import type { FaqItem } from "@/types";

// Built once at build time from the same constants the pages render.
export const dynamic = "force-static";

/** Every FAQ once, in page order (some answers appear on more than one page). */
function uniqueFaqs(...groups: FaqItem[][]): FaqItem[] {
  const byQuestion = new Map<string, FaqItem>();
  for (const faq of groups.flat()) {
    if (!byQuestion.has(faq.question)) byQuestion.set(faq.question, faq);
  }
  return [...byQuestion.values()];
}

/** Markdown summary of the business for AI assistants — see https://llmstxt.org */
function buildLlmsTxt(): string {
  const { phone, email, location } = COMPANY.contacts;
  const { half, full } = PAN_SIZES;
  const cakes = (type: "pound" | "infusion") =>
    CAKES.filter((cake) => cake.type === type).map((cake) => `- ${cake.name}: ${cake.description}`);
  const faqs = uniqueFaqs(
    HOME_FAQS,
    APPAREL_FAQS,
    DTF_FAQS,
    CATERING_FAQS,
    CAKE_FAQS,
    CONTACT_FAQS
  );

  return [
    `# ${COMPANY.name}`,
    "",
    `> ${SITE.description}`,
    "",
    `- Location: ${location.city}, ${location.region} — ${location.coverage}`,
    `- Phone / text orders: ${phone.display}`,
    `- Email: ${email.display}`,
    `- Owners: ${COMPANY.owners.combined}`,
    `- Legal name: ${COMPANY.legalName}`,
    `- Policy: ${COMPANY.operations.salesPolicyNotice}`,
    "",
    "## Pages",
    "",
    ...Object.values(PAGES).map(
      (page) => `- [${page.name}](${absoluteUrl(page.path)}): ${page.description}`
    ),
    ...PRODUCTS.map(
      (product) =>
        `- [${product.shortName}](${absoluteUrl(productPath(product))}): ${product.seo.description}`
    ),
    "",
    `## ${COMPANY.divisions.apparel} — custom DTF apparel`,
    "",
    `Full-color DTF (direct-to-film) printing on tees, hoodies, caps, and drinkware, pressed in ${location.city}.`,
    "",
    "- No minimum order: 1 shirt or 100+ event pieces",
    "- No color setup fees; photos, gradients, and unlimited colors",
    `- ${COMPANY.operations.proofTurnaround}`,
    `- 3-5 day turnaround; local ${location.city} pickup or tracked shipping nationwide`,
    "- Soft, flexible transfers made to last 60+ washes without cracking or peeling",
    "",
    "### Standard pricing",
    "",
    `- Adult shirt (front print included): ${COMPANY.pricing.adultTee}`,
    `- Youth shirt: ${COMPANY.pricing.youthTee}`,
    `- Full-back printing: ${COMPANY.pricing.fullBackAddon} (varies with image size)`,
    "",
    "### Products",
    "",
    ...PRODUCTS.map(
      (product) =>
        `- [${product.name}](${absoluteUrl(productPath(product))}) (${product.categoryLabel}) — ${product.price}${product.youthPrice ? ` adult, ${product.youthPrice} youth` : ""}: ${product.answer}`
    ),
    "",
    "### How ordering works",
    "",
    "1. Send your art: text or email artwork, a photo, or a sketch (vector or 300 DPI PNG preferred).",
    "2. Approve the proof: a digital art proof within 24 hours shows exact sizing, placement, and colors.",
    "3. We print with DTF inks and heat-press on commercial equipment.",
    `4. Pickup in ${location.city} or tracked shipping nationwide in 3-5 days.`,
    "",
    `More: [What is DTF printing?](${absoluteUrl(PAGES.dtfGuide.path)})`,
    "",
    `## ${COMPANY.divisions.catering} — catering & cakes`,
    "",
    `Party catering in ${location.city} for birthdays, reunions, graduations, repasts, and celebrations. Food orders over ${COMPANY.pricing.cateringCakePromoThreshold} get a free whole homemade pound cake (excludes infusion cakes).`,
    "",
    "### Hot party pans",
    "",
    `A half pan serves ${half.min}-${half.max} guests; a full pan serves ${full.min}-${full.max}.`,
    "",
    ...SAVORY_FEASTS.map((item) => `- ${item.title} (${item.serves}): ${item.desc}`),
    "",
    "### How much food to order (pans of each dish)",
    "",
    "| Guests | Full pans | Or half pans |",
    "| --- | --- | --- |",
    ...PAN_GUIDE.map((row) => `| ${row.guests} | ${row.fullPans} | ${row.halfPans} |`),
    "",
    "### Homemade pound cakes",
    "",
    ...cakes("pound"),
    "",
    "### Rum infusion cakes",
    "",
    ...cakes("infusion"),
    "",
    "## FAQ",
    "",
    ...faqs.flatMap((faq) => [`### ${faq.question}`, "", faq.answer, ""]),
    "## Optional",
    "",
    `- [Sitemap](${absoluteUrl("/sitemap.xml")})`,
    "",
  ].join("\n");
}

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
