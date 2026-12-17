import { COMPANY } from "@/constants/company";
import { CAKES, PAN_SIZES, SAVORY_FEASTS } from "@/constants/catering";
import { PRODUCTS, productPath } from "@/constants/products";
import { PAGES, SITE, absoluteUrl, type PageSeo } from "@/constants/site";
import type { CakeCategory, FaqItem, Product } from "@/types";

/**
 * schema.org JSON-LD for search engines and AI assistants. Entities get stable `@id`s so each
 * page's graph can reference the business and website defined once in the root layout.
 *
 * Only describe what the site actually shows — no reviews or ratings until real ones exist.
 */

type JsonLdNode = Record<string, unknown>;

export interface Crumb {
  name: string;
  path: string;
}

const IDS = {
  business: absoluteUrl("/#business"),
  website: absoluteUrl("/#website"),
  apparel: absoluteUrl(`${PAGES.apparel.path}#department`),
  catering: absoluteUrl(`${PAGES.catering.path}#department`),
  apparelService: absoluteUrl(`${PAGES.apparel.path}#service`),
  cateringService: absoluteUrl(`${PAGES.catering.path}#service`),
  menu: absoluteUrl(`${PAGES.catering.path}#menu`),
  returnPolicy: absoluteUrl("/#return-policy"),
};

const { location, phone, email } = COMPANY.contacts;

const ADDRESS = {
  "@type": "PostalAddress",
  addressLocality: location.city,
  addressRegion: location.region,
  addressCountry: location.country,
};

const CITY = { "@type": "City", name: `${location.city}, ${location.region}` };
const NATIONWIDE = { "@type": "Country", name: "United States" };

/** "$25.00" → "25.00" */
function toPrice(display: string): string {
  return display.replace(/[^0-9.]/g, "");
}

function graph(...nodes: JsonLdNode[]): JsonLdNode {
  return { "@context": "https://schema.org", "@graph": nodes };
}

function webPageNode(
  page: PageSeo,
  { type = "WebPage", image }: { type?: string; image?: string } = {}
): JsonLdNode {
  const url = absoluteUrl(page.path);
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    isPartOf: { "@id": IDS.website },
    about: { "@id": IDS.business },
    inLanguage: SITE.language,
    ...(image && { primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl(image) } }),
    ...(page.path !== "/" && { breadcrumb: { "@id": `${url}#breadcrumb` } }),
  };
}

/** Breadcrumb trail for a page, starting at Home. */
export function breadcrumbTrail(...pages: Crumb[]): Crumb[] {
  return [{ name: PAGES.home.name, path: PAGES.home.path }, ...pages];
}

function breadcrumbNode(trail: Crumb[]): JsonLdNode {
  const current = trail[trail.length - 1];
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(current.path)}#breadcrumb`,
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

function faqNode(path: string, faqs: FaqItem[]): JsonLdNode {
  return {
    "@type": "FAQPage",
    "@id": `${absoluteUrl(path)}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

function productId(product: Product): string {
  return `${absoluteUrl(productPath(product))}#product`;
}

function productNode(product: Product): JsonLdNode {
  const url = absoluteUrl(productPath(product));
  const offer = (price: string, name?: string) => ({
    "@type": "Offer",
    ...(name && { name }),
    url,
    price: toPrice(price),
    priceCurrency: "USD",
    availability: "https://schema.org/MadeToOrder",
    itemCondition: "https://schema.org/NewCondition",
    seller: { "@id": IDS.business },
    hasMerchantReturnPolicy: { "@id": IDS.returnPolicy },
  });

  return {
    "@type": "Product",
    "@id": productId(product),
    url,
    name: product.name,
    description: product.description,
    image: product.images.map((image) => absoluteUrl(image.src)),
    sku: product.id,
    category: product.categoryLabel,
    brand: { "@type": "Brand", name: COMPANY.divisions.apparel },
    offers: product.youthPrice
      ? [offer(product.price, "Adult"), offer(product.youthPrice, "Youth")]
      : offer(product.price),
  };
}

function apparelServiceNode(): JsonLdNode {
  return {
    "@type": "Service",
    "@id": IDS.apparelService,
    name: "Custom DTF apparel printing",
    serviceType: "Custom apparel printing",
    url: absoluteUrl(PAGES.apparel.path),
    description: `Full-color direct-to-film (DTF) printing on tees, hoodies, caps, bags, and drinkware. No minimums, no color setup fees, ${COMPANY.operations.proofTurnaround.toLowerCase()}, 3-5 day turnaround, and 60+ wash durability. Adult shirts ${COMPANY.pricing.adultTee}, youth shirts ${COMPANY.pricing.youthTee}, full-back printing ${COMPANY.pricing.fullBackAddon}.`,
    provider: { "@id": IDS.apparel },
    areaServed: [CITY, NATIONWIDE],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Custom apparel & goods",
      itemListElement: PRODUCTS.map((product) => ({
        "@type": "Offer",
        url: absoluteUrl(productPath(product)),
        price: toPrice(product.price),
        priceCurrency: "USD",
        itemOffered: { "@id": productId(product), "@type": "Product", name: product.name },
      })),
    },
  };
}

function cateringServiceNode(): JsonLdNode {
  return {
    "@type": "Service",
    "@id": IDS.cateringService,
    name: `${COMPANY.divisions.catering} catering`,
    serviceType: "Event catering",
    url: absoluteUrl(PAGES.catering.path),
    description:
      "Hot buffet party pans, homemade pound cakes, and rum infusion cakes prepared fresh to order for birthdays, reunions, parties, repasts, and celebrations.",
    provider: { "@id": IDS.catering },
    areaServed: CITY,
    offers: {
      "@type": "Offer",
      name: "Free whole pound cake with catering",
      description: `Catering orders over ${COMPANY.pricing.cateringCakePromoThreshold} get a free whole homemade pound cake (Lemon, Vanilla, Butter, or Sweet Potato). Excludes infusion cakes.`,
      price: "0",
      priceCurrency: "USD",
      eligibleTransactionVolume: {
        "@type": "PriceSpecification",
        minPrice: toPrice(COMPANY.pricing.cateringCakePromoThreshold),
        priceCurrency: "USD",
      },
    },
  };
}

function cakeSection(name: string, type: CakeCategory): JsonLdNode {
  return {
    "@type": "MenuSection",
    name,
    hasMenuItem: CAKES.filter((cake) => cake.type === type).map((cake) => ({
      "@type": "MenuItem",
      name: cake.name,
      description: cake.description,
    })),
  };
}

const CAKE_SECTIONS = () => [
  cakeSection("Homemade Pound Cakes", "pound"),
  cakeSection("Rum Infusion Cakes", "infusion"),
];

/** Business + website entities, rendered once in the root layout. */
export function siteJsonLd(): JsonLdNode {
  return graph(
    {
      "@type": "LocalBusiness",
      "@id": IDS.business,
      name: COMPANY.name,
      legalName: COMPANY.legalName,
      alternateName: [COMPANY.divisions.apparel, COMPANY.divisions.catering],
      description: SITE.description,
      url: absoluteUrl("/"),
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/images/logo-mark.png"),
        width: 247,
        height: 256,
      },
      image: [
        absoluteUrl("/images/hott-minds-flame-tee.jpg"),
        absoluteUrl("/images/hott-meals-rum-bundt-cake.jpg"),
      ],
      telephone: phone.international,
      email: email.display,
      address: ADDRESS,
      areaServed: [CITY, NATIONWIDE],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: phone.international,
        email: email.display,
        areaServed: location.country,
        availableLanguage: "English",
      },
      knowsAbout: [
        "DTF printing",
        "Direct-to-film transfers",
        "UV-DTF printing",
        "Custom t-shirts",
        "Custom hoodies",
        "Custom caps",
        "Custom mugs and tumblers",
        "Family reunion shirts",
        "Event catering",
        "Pound cakes",
        "Rum cakes",
      ],
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        "@id": IDS.returnPolicy,
        applicableCountry: location.country,
        returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
      },
      department: [
        {
          "@type": "LocalBusiness",
          "@id": IDS.apparel,
          name: COMPANY.divisions.apparel,
          description:
            "Custom DTF (direct-to-film) apparel print studio: full-color tees, hoodies, caps, bags, and drinkware with no minimums and a 24-hour art proof.",
          url: absoluteUrl(PAGES.apparel.path),
          telephone: phone.international,
          address: ADDRESS,
          areaServed: [CITY, NATIONWIDE],
        },
        {
          "@type": "FoodEstablishment",
          "@id": IDS.catering,
          name: COMPANY.divisions.catering,
          description:
            "Party catering with hot buffet pans, homemade pound cakes, and rum infusion cakes for birthdays, reunions, repasts, and celebrations.",
          url: absoluteUrl(PAGES.catering.path),
          telephone: phone.international,
          address: ADDRESS,
          areaServed: CITY,
          servesCuisine: ["Southern", "Barbecue", "Desserts"],
          hasMenu: { "@id": IDS.menu },
        },
      ],
      ...(COMPANY.contacts.profiles.length > 0 && { sameAs: COMPANY.contacts.profiles }),
    },
    {
      "@type": "WebSite",
      "@id": IDS.website,
      url: absoluteUrl("/"),
      name: COMPANY.name,
      alternateName: [COMPANY.divisions.apparel, COMPANY.legalName],
      description: SITE.description,
      publisher: { "@id": IDS.business },
      inLanguage: SITE.language,
    }
  );
}

export function homeJsonLd(faqs: FaqItem[]): JsonLdNode {
  return graph(
    webPageNode(PAGES.home, { image: "/images/hott-minds-flame-tee.jpg" }),
    apparelServiceNode(),
    cateringServiceNode(),
    faqNode(PAGES.home.path, faqs)
  );
}

export function apparelJsonLd(faqs: FaqItem[]): JsonLdNode {
  return graph(
    webPageNode(PAGES.apparel, {
      type: "CollectionPage",
      image: "/images/hott-minds-flame-tee.jpg",
    }),
    breadcrumbNode(breadcrumbTrail(PAGES.apparel)),
    apparelServiceNode(),
    faqNode(PAGES.apparel.path, faqs)
  );
}

export function productJsonLd(product: Product, trail: Crumb[]): JsonLdNode {
  const page: PageSeo = {
    path: productPath(product),
    name: product.shortName,
    title: product.seo.title,
    description: product.seo.description,
  };
  return graph(
    {
      ...webPageNode(page, { type: "ItemPage", image: product.images[0].src }),
      mainEntity: { "@id": productId(product) },
    },
    breadcrumbNode(trail),
    productNode(product),
    faqNode(page.path, product.faqs)
  );
}

export function dtfGuideJsonLd(faqs: FaqItem[]): JsonLdNode {
  const url = absoluteUrl(PAGES.dtfGuide.path);
  return graph(
    webPageNode(PAGES.dtfGuide),
    breadcrumbNode(breadcrumbTrail(PAGES.apparel, PAGES.dtfGuide)),
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: "What is DTF printing? A plain-English guide",
      description: PAGES.dtfGuide.description,
      url,
      mainEntityOfPage: { "@id": `${url}#webpage` },
      about: [
        { "@type": "Thing", name: "DTF printing" },
        { "@type": "Thing", name: "Screen printing" },
        { "@type": "Thing", name: "Heat transfer vinyl" },
      ],
      author: { "@id": IDS.business },
      publisher: { "@id": IDS.business },
      inLanguage: SITE.language,
    },
    faqNode(PAGES.dtfGuide.path, faqs)
  );
}

export function cateringJsonLd(faqs: FaqItem[]): JsonLdNode {
  return graph(
    webPageNode(PAGES.catering, { image: "/images/hott-meals-rum-bundt-cake.jpg" }),
    breadcrumbNode(breadcrumbTrail(PAGES.catering)),
    cateringServiceNode(),
    {
      "@type": "Menu",
      "@id": IDS.menu,
      name: `${COMPANY.divisions.catering} Catering & Cake Menu`,
      url: absoluteUrl(`${PAGES.catering.path}#menu`),
      hasMenuSection: [
        {
          "@type": "MenuSection",
          name: "Hot Party Pans",
          description: `Half pans serve ${PAN_SIZES.half.min}-${PAN_SIZES.half.max} guests; full pans serve ${PAN_SIZES.full.min}-${PAN_SIZES.full.max} guests.`,
          hasMenuItem: SAVORY_FEASTS.map((item) => ({
            "@type": "MenuItem",
            name: item.title,
            description: `${item.desc} Sizes: ${item.serves}.`,
          })),
        },
        ...CAKE_SECTIONS(),
      ],
    },
    faqNode(PAGES.catering.path, faqs)
  );
}

export function cakesJsonLd(faqs: FaqItem[]): JsonLdNode {
  const url = absoluteUrl(PAGES.cakes.path);
  return graph(
    webPageNode(PAGES.cakes, { image: "/images/hott-meals-rum-bundt-cake.jpg" }),
    breadcrumbNode(breadcrumbTrail(PAGES.catering, PAGES.cakes)),
    {
      "@type": "Menu",
      "@id": `${url}#menu`,
      name: `${COMPANY.divisions.catering} Cake Menu`,
      url,
      hasMenuSection: CAKE_SECTIONS(),
    },
    faqNode(PAGES.cakes.path, faqs)
  );
}

export function contactJsonLd(faqs: FaqItem[]): JsonLdNode {
  return graph(
    webPageNode(PAGES.contact, { type: "ContactPage" }),
    breadcrumbNode(breadcrumbTrail(PAGES.contact)),
    faqNode(PAGES.contact.path, faqs)
  );
}
