import { COMPANY } from "@/constants/company";
import type { Product } from "@/types";

const { adultTee, youthTee, fullBackAddon } = COMPANY.pricing;
const { city } = COMPANY.contacts.location;

/**
 * Apparel products. Each one has its own page at /apparel/[slug]; the same text feeds Product
 * and FAQPage structured data and /llms.txt, so keep it accurate and in step with the photos.
 */
export const PRODUCTS: Product[] = [
  {
    id: "tee-flame",
    slug: "signature-flame-tee",
    name: `${COMPANY.divisions.apparel} Signature Flame Tee`,
    shortName: "Signature Flame Tee",
    category: "shirts",
    categoryLabel: "Shirts",
    price: adultTee,
    youthPrice: youthTee,
    images: [
      {
        src: "/images/hott-minds-flame-tee.jpg",
        alt: "Black Signature Flame Tee with small flaming H logos printed on the chest, the front and the hem",
      },
    ],
    badge: "Best Seller",
    description:
      "Heavyweight 100% ring-spun cotton with ultra-crisp DTF flame graphics. Breathable, vibrant, and soft to the touch.",
    specs: [
      `Adult: ${adultTee}`,
      `Youth: ${youthTee}`,
      `Full-back print: ${fullBackAddon}`,
      "60+ wash durability",
    ],
    answer: `The Signature Flame Tee is a heavyweight 100% ring-spun cotton shirt with full-color DTF flame graphics, printed in ${city}. Adult sizes are ${adultTee} and youth sizes ${youthTee}, with the front print included; a full-back print is ${fullBackAddon}. You approve a digital proof within 24 hours before we print.`,
    seo: {
      title: `Signature Flame Tee: Custom DTF Shirt | ${COMPANY.name}`,
      description: `Heavyweight ring-spun cotton tee with a full-color DTF flame print. Adult ${adultTee}, youth ${youthTee}. 24-hour proof, ${city} pickup or nationwide shipping.`,
    },
    faqs: [
      {
        question: "Can I put my own design on this shirt?",
        answer:
          "Yes. Text or email your artwork or a sketch and we print it with the same DTF process. You get a digital proof within 24 hours that shows the size, placement, and colors before anything is printed.",
      },
      {
        question: "How much is a full-back print?",
        answer: `The front print is included in the shirt price. A full-back print is ${fullBackAddon}, depending on the size of the image.`,
      },
      {
        question: "Will the print crack or fade?",
        answer:
          "DTF transfers stretch with the cotton instead of sitting on top as a stiff layer. Our prints are made for 60+ washes without cracking or peeling.",
      },
    ],
  },
  {
    id: "hoodie-urban",
    slug: "heavyweight-hoodie",
    name: "Urban Vanguard Heavyweight Hoodie",
    shortName: "Heavyweight Hoodie",
    category: "hoodies",
    categoryLabel: "Hoodies",
    price: "$42.00",
    images: [
      {
        src: "/images/hott-minds-flame-hoodie.jpg",
        alt: "Front of a black heavyweight hoodie with a large flaming H on the chest and flame prints down both sleeves",
        label: "Front",
      },
      {
        src: "/images/hott-minds-flame-hoodie-back.png",
        alt: "Back of the black hoodie with a flaming Hott Minds Industries print and flame sleeves",
        label: "Back",
      },
    ],
    badge: "Streetwear",
    description:
      "Ultra-thick 450 GSM fleece hoodie with double-needle stitching, metal eyelets, and premium full-color chest transfer.",
    specs: [
      "Oversized streetwear drape",
      "Full front pouch pocket",
      "Resists cracking & fading",
      "Sizes S to 4XL",
    ],
    answer: `The Urban Vanguard Heavyweight Hoodie is an ultra-thick 450 GSM fleece hoodie with double-needle stitching, metal eyelets, and a full-color DTF chest transfer. It costs $42.00, comes in sizes S to 4XL, and is printed to order in ${city} with a 24-hour digital proof.`,
    seo: {
      title: `Custom Heavyweight Hoodie, 450 GSM | ${COMPANY.name}`,
      description: `450 GSM fleece hoodie with a full-color DTF print, double-needle stitching and metal eyelets. $42.00, sizes S–4XL. Printed to order in ${city}.`,
    },
    faqs: [
      {
        question: "What sizes does the hoodie come in?",
        answer: "Sizes S to 4XL, cut with an oversized streetwear drape.",
      },
      {
        question: "Can I get my own design on the hoodie?",
        answer:
          "Yes. Send your artwork or a sketch by text or email. We print it as a full-color DTF transfer and send a digital proof within 24 hours for you to approve.",
      },
      {
        question: "How heavy is the hoodie?",
        answer:
          "It is ultra-thick 450 GSM fleece with double-needle stitching, metal eyelets, and a full front pouch pocket.",
      },
    ],
  },
  {
    id: "cap-flame",
    slug: "flame-snapback-cap",
    name: "Flame Crest Structured Snapback Cap",
    shortName: "Flame Snapback Cap",
    category: "caps",
    categoryLabel: "Caps",
    price: "$18.00",
    images: [
      {
        src: "/images/hott-minds-logo-cap.png",
        alt: "Black structured snapback cap with the flaming H Hott Minds Industries logo on the front",
      },
    ],
    badge: "Classic Fit",
    description:
      "Structured 6-panel high-crown snapback cap featuring bold fiery heat-pressed emblem. Adjustable snap closure.",
    specs: ["One size fits all", "Reinforced crown", "Vibrant colors", "Matches signature tees"],
    answer: `The Flame Crest Structured Snapback Cap is a 6-panel, high-crown cap with a heat-pressed flame emblem and an adjustable snap closure. It costs $18.00, is one size fits all, and is pressed to order in ${city} to match the Signature Flame Tee.`,
    seo: {
      title: `Flame Crest Snapback Cap, Heat-Pressed | ${COMPANY.name}`,
      description: `Structured 6-panel high-crown snapback with a heat-pressed flame emblem and adjustable snap. $18.00, one size fits all. Made to order in ${city}.`,
    },
    faqs: [
      {
        question: "Is the cap adjustable?",
        answer: "Yes. It has an adjustable snap closure and is one size fits all.",
      },
      {
        question: "Can I put my own logo on a cap?",
        answer:
          "Yes. Send your logo or artwork by text or email and we will send a digital proof within 24 hours before we press it.",
      },
    ],
  },
  {
    id: "tee-reunion",
    slug: "family-reunion-shirts",
    name: "Custom Family Reunion & Party Event Shirts",
    shortName: "Family Reunion Shirts",
    category: "shirts",
    categoryLabel: "Shirts",
    price: adultTee,
    youthPrice: youthTee,
    images: [
      {
        src: "/images/hott-minds-family-reunion.png",
        alt: "Black and cream Family Reunion tees printed with “Celebrating Love & Legacy” in orange and white",
      },
    ],
    badge: "Event Special",
    description:
      "Full custom group printing for family reunions, birthdays, team trips, and memorial celebrations with front & back options.",
    specs: [
      "Discount on 12+ pieces",
      "Photo collages & names",
      `Adult (${adultTee}) & Youth (${youthTee})`,
      "24hr art proof",
    ],
    answer: `We print custom family reunion shirts in ${city} with photos, names, and front-and-back designs. Adult shirts are ${adultTee} and youth shirts ${youthTee}, orders of 12 or more pieces get a discount, and there is no minimum. You approve a digital proof within 24 hours, and orders print in 3–5 days.`,
    seo: {
      title: `Custom Family Reunion Shirts in ${city} | ${COMPANY.name}`,
      description: `Family reunion, birthday and memorial shirts with photos and names. Adult ${adultTee}, youth ${youthTee}, discount on 12+ pieces. 24-hour proof.`,
    },
    faqs: [
      {
        question: "Do you give a discount for big reunion orders?",
        answer:
          "Yes. Orders of 12 or more pieces get a discount. Text us the number of shirts and the sizes for a quote.",
      },
      {
        question: "Can you print photos and everyone's names?",
        answer:
          "Yes. We print photo collages, names, and front-and-back designs in full color with DTF, so photos and gradients cost nothing extra to set up.",
      },
      {
        question: "How far ahead should I order reunion shirts?",
        answer: `Plan for at least 4–6 days: the digital proof comes within 24 hours, and printing takes 3–5 days after you approve it. Add shipping time if you are not picking up in ${city}.`,
      },
      {
        question: "Can we get the food for the reunion too?",
        answer: `Yes. ${COMPANY.divisions.catering}, our catering service, makes hot party pans and homemade cakes in ${city}. Text us about the shirts and the food together.`,
      },
    ],
  },
  {
    id: "drinkware-mugs",
    slug: "custom-mugs-tumblers",
    name: "Custom UV-DTF Coffee Mugs & Tumblers",
    shortName: "Mugs & Tumblers",
    category: "mugs",
    categoryLabel: "Mugs",
    price: "$16.00",
    images: [
      {
        src: "/images/hott-minds-logo-drinkware.png",
        alt: "Black ceramic mug and black tumbler with a straw, both printed with the flaming H Hott Minds logo",
      },
    ],
    badge: "Custom Gift",
    description:
      "Vibrant high-gloss UV-DTF transfers applied onto stainless steel tumblers or ceramic mugs. Water and fade resistant.",
    specs: [
      "Scratch resistant finish",
      "Full-wrap design support",
      "Custom names & logos",
      "Ideal party favor",
    ],
    answer: `We print custom ceramic mugs and stainless steel tumblers in ${city} with high-gloss UV-DTF transfers. They cost $16.00, take custom names, logos, and full-wrap designs, and the finish is scratch, water, and fade resistant. They make an easy party favor or gift.`,
    seo: {
      title: `Custom UV-DTF Mugs & Tumblers | ${COMPANY.name}`,
      description: `Custom ceramic mugs and stainless steel tumblers with high-gloss UV-DTF prints: names, logos, full wraps. $16.00, made to order in ${city}.`,
    },
    faqs: [
      {
        question: "What is UV-DTF?",
        answer:
          "UV-DTF is a transfer for hard surfaces. The design is printed with UV-cured ink on a film and applied to the mug or tumbler, giving a high-gloss, scratch-resistant finish.",
      },
      {
        question: "Can I put names and logos on mugs for a party?",
        answer:
          "Yes. We print custom names, logos, and full-wrap designs, which makes mugs and tumblers an easy party favor.",
      },
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function productPath(product: Pick<Product, "slug">): string {
  return `/apparel/${product.slug}`;
}
