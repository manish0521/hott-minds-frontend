import { COMPANY } from "@/constants/company";

/**
 * Site-level SEO configuration: canonical origin, per-page titles/descriptions, and crawler settings.
 * Single source for page metadata, the sitemap, structured data, and /llms.txt.
 */

function resolveSiteUrl(): string {
  if (process.env.NODE_ENV === "development") return "http://localhost:3000";
  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProduction) return `https://${vercelProduction}`;
  return "https://hottminds.com";
}

export const SITE = {
  /** Canonical origin without a trailing slash. */
  url: resolveSiteUrl(),
  locale: "en_US",
  language: "en-US",
  themeColor: "#141210",
  backgroundColor: "#faf6ef",
  description: `${COMPANY.name} (${COMPANY.legalName}) is a ${COMPANY.contacts.location.city}, ${COMPANY.contacts.location.region} small business run by ${COMPANY.owners.combined}. ${COMPANY.divisions.apparel} is a custom DTF (direct-to-film) apparel print studio for tees, hoodies, caps, and mugs; ${COMPANY.divisions.catering} caters parties with hot buffet pans, homemade pound cakes, and rum infusion cakes.`,
  /** Only production deployments may be indexed; Vercel preview deployments stay out of search. */
  isIndexable: (process.env.VERCEL_ENV ?? "production") === "production",
} as const;

export interface PageSeo {
  path: string;
  /** Short name used in breadcrumbs and link lists */
  name: string;
  /** Full <title>, kept under ~60 characters */
  title: string;
  /** Meta description, kept under ~155 characters */
  description: string;
}

const { city } = COMPANY.contacts.location;
const { adultTee, youthTee, cateringCakePromoThreshold } = COMPANY.pricing;

export const PAGES = {
  home: {
    path: "/",
    name: "Home",
    title: `${COMPANY.name} ${city}: Custom DTF Apparel & Party Catering`,
    description: `${city} small business with two services: custom DTF shirts, hoodies, caps & mugs (adult tees ${adultTee}), and party catering with hot pans & homemade cakes.`,
  },
  apparel: {
    path: "/apparel",
    name: "Custom Apparel",
    title: `Custom DTF Shirts, Hoodies & Caps in ${city} | ${COMPANY.name}`,
    description: `Custom DTF printing in ${city} on tees, hoodies, caps & mugs. Adult tees ${adultTee}, youth ${youthTee}. No minimums, 24-hour proofs, ships nationwide.`,
  },
  dtfGuide: {
    path: "/apparel/dtf-printing",
    name: "DTF Printing Guide",
    title: `What Is DTF Printing? DTF vs. Screen Printing | ${COMPANY.name}`,
    description:
      "DTF (direct-to-film) printing explained: how it works, how it compares with screen printing and vinyl, how to prepare artwork, and how to care for prints.",
  },
  catering: {
    path: "/catering",
    name: "Catering",
    title: `${city} Party Catering, BBQ Pans & Cakes | ${COMPANY.name}`,
    description: `${city} party catering: BBQ chicken, ribs, mac & cheese and sides by the half or full pan, plus homemade cakes. Free pound cake over ${cateringCakePromoThreshold}.`,
  },
  cakes: {
    path: "/catering/cakes",
    name: "Cakes",
    title: `Pound Cakes & Rum Infusion Cakes in ${city} | ${COMPANY.name}`,
    description: `Homemade bundt cakes in ${city}: lemon, vanilla bean, butter and sweet potato pound cakes, plus Hennessy, coffee and mocha rum infusion cakes.`,
  },
  contact: {
    path: "/contact",
    name: "Contact",
    title: `Order Custom Shirts or Catering by Text | ${COMPANY.name}`,
    description: `Order custom DTF apparel or party catering in ${city}. Text or call ${COMPANY.contacts.phone.display}, or send a message. We reply within 24 hours.`,
  },
} as const satisfies Record<string, PageSeo>;

export function absoluteUrl(path = "/"): string {
  return new URL(path, SITE.url).toString();
}
