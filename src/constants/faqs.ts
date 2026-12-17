import { PAN_GUIDE, PAN_SIZES } from "@/constants/catering";
import { COMPANY } from "@/constants/company";
import type { FaqItem } from "@/types";

/**
 * Questions and answers for each page. The same text feeds that page's FAQPage structured data
 * and /llms.txt, so answers must stay accurate, self-contained, and match what the page shows.
 */

const { phone, email, location } = COMPANY.contacts;
const { adultTee, youthTee, fullBackAddon, cateringCakePromoThreshold } = COMPANY.pricing;

const BUNDLE_FAQ: FaqItem = {
  question: "Can I get custom shirts and catering for the same event?",
  answer:
    "Yes. We bundle matching custom front-and-back shirts with hot buffet catering for family reunions, birthdays, graduations, and corporate gatherings — just text or call us about both.",
};

const RETURNS_FAQ: FaqItem = {
  question: "Do you accept returns or exchanges?",
  answer: `${COMPANY.operations.salesPolicyNotice} That's why every apparel order includes a digital art proof for you to approve before we print.`,
};

/** Pan guide row used as the worked example in the catering FAQ. */
const FIFTY = PAN_GUIDE.find((row) => row.guests === 50) ?? PAN_GUIDE[0];

const DTF_DEFINITION =
  "DTF (direct-to-film) printing transfers full-color artwork from a printed film onto fabric with heat and adhesive powder. It prints photos, gradients, and unlimited colors with no per-color setup fees, stretches with the fabric, and lasts 60+ washes without cracking or peeling.";

/** Home: who we are and how to order either service. */
export const HOME_FAQS: FaqItem[] = [
  {
    question: `What does ${COMPANY.name} do?`,
    answer: `${COMPANY.name} (${COMPANY.legalName}) is a ${location.city}, ${location.region} small business with two services. ${COMPANY.divisions.apparel} prints custom DTF apparel: tees, hoodies, caps, and mugs. ${COMPANY.divisions.catering} caters parties with hot buffet pans, homemade pound cakes, and rum infusion cakes.`,
  },
  {
    question: `Where is ${COMPANY.name} located?`,
    answer: `We are in ${location.city}, ${location.region}. Custom apparel is available for local pickup or tracked shipping nationwide. Catering is local to ${location.city}, for pickup or delivery.`,
  },
  {
    question: "How do I place an order?",
    answer: `Text or call ${phone.display}, email ${email.display}, or send a message from the contact page. Tell us if you need apparel, catering, or both. We reply within 24 hours.`,
  },
  BUNDLE_FAQ,
  RETURNS_FAQ,
];

/** Apparel landing page. */
export const APPAREL_FAQS: FaqItem[] = [
  {
    question: "How much do custom shirts cost?",
    answer: `Adult shirts are ${adultTee} and youth shirts are ${youthTee}, with a front print included. Full-back printing is ${fullBackAddon} depending on image size. Hoodies, caps, and mugs are available by order.`,
  },
  {
    question: "Is there a minimum order quantity?",
    answer:
      "No! We print single custom shirts as well as 100+ group orders for parties and family reunions.",
  },
  {
    question: "How long does a custom apparel order take?",
    answer: `You get a digital art proof within 24 hours showing sizing, placement, and colors. Once you approve it, orders are printed in 3-5 days for local ${location.city} pickup or tracked shipping nationwide.`,
  },
  {
    question: "How should I prepare my artwork files?",
    answer:
      "High-resolution files work best (300 DPI transparent PNG or vector formats). All pictures and artwork must be clear and sharp.",
  },
  {
    question: "What is DTF printing?",
    answer: DTF_DEFINITION,
  },
  RETURNS_FAQ,
];

/** DTF printing guide. */
export const DTF_FAQS: FaqItem[] = [
  {
    question: "What is DTF printing?",
    answer: DTF_DEFINITION,
  },
  {
    question: "Is DTF better than screen printing?",
    answer:
      "For small runs, photos, and designs with many colors, usually yes: DTF has no minimums and no per-color setup fees. Screen printing can cost less per shirt on very large runs of simple one- or two-color designs.",
  },
  {
    question: "Does DTF printing crack or peel?",
    answer:
      "A well-pressed DTF transfer bonds to the fabric and stretches with it. Our prints are made to last 60+ washes without cracking or peeling when you follow basic care: wash inside out in cold water and skip the bleach.",
  },
  {
    question: "What fabrics can DTF print on?",
    answer:
      "DTF works on cotton, polyester, and blends, in light or dark colors. That covers tees, hoodies, caps, and bags.",
  },
  {
    question: "What is UV-DTF?",
    answer:
      "UV-DTF is the hard-surface version: the design is printed with UV-cured ink on a film and applied to items like mugs and tumblers, giving a high-gloss, scratch-resistant finish.",
  },
  {
    question: "What file should I send for DTF printing?",
    answer:
      "Send a 300 DPI PNG with a transparent background at the size you want printed, or a vector file. Clear photos and sketches also work: we send a digital proof within 24 hours before printing.",
  },
];

/** Catering landing page. */
export const CATERING_FAQS: FaqItem[] = [
  {
    question: "What's on the catering menu?",
    answer:
      "Hot party pans of grilled BBQ chicken, smoked ribs, baked mac & cheese, green beans & collard greens, and cornbread & potato salad (half pans serve 10-12 guests, full pans 20-25), plus homemade pound cakes (lemon, vanilla, butter, sweet potato) and rum infusion cakes (Hennessy, Caribbean coffee, midnight mocha).",
  },
  {
    question: "How much food do I need for my party?",
    answer: `Plan by the pan: a half pan serves ${PAN_SIZES.half.min}–${PAN_SIZES.half.max} guests and a full pan serves ${PAN_SIZES.full.min}–${PAN_SIZES.full.max}. For ${FIFTY.guests} guests, that is ${FIFTY.fullPans} full pans or ${FIFTY.halfPans} half pans of each dish. Text us your guest count and we will confirm the order.`,
  },
  {
    question: "How does the free cake catering offer work?",
    answer: `Any food catering order over ${cateringCakePromoThreshold} receives a free homemade whole Pound Cake (Lemon, Vanilla, Butter, or Sweet Potato). Excludes infusion cakes.`,
  },
  {
    question: "What events do you cater?",
    answer: `Birthdays, family reunions, graduations, parties, repasts, and corporate gatherings in ${location.city}.`,
  },
  {
    question: "Do you deliver catering?",
    answer: `Catering is available for local pickup or delivery in ${location.city}. Tell us your date, time, and address when you order.`,
  },
  {
    question: "How do I book catering?",
    answer: `Text or call ${phone.display} with your date, guest count, and the pans you want, or send a message from the contact page. We reply within 24 hours.`,
  },
];

/** Cake menu page. */
export const CAKE_FAQS: FaqItem[] = [
  {
    question: "What cake flavors do you make?",
    answer:
      "Four homemade pound cakes — Classic Lemon, Rich Vanilla Bean, Southern Golden Butter, and Sweet Potato — and three rum infusion cakes: Hennessy, Caribbean Coffee, and Midnight Mocha. Our flyer also lists Key Lime and Caramel pound cakes, so ask about them.",
  },
  {
    question: "What is the difference between a pound cake and a rum infusion cake?",
    answer:
      "Pound cakes are dense, buttery bundt cakes with a golden crust, some finished with a glaze. Rum infusion cakes are bundt cakes made with rum: a Hennessy reduction and rum syrup, Jamaican dark rum with espresso, or a dark mocha rum syrup.",
  },
  {
    question: "How can I get a free cake?",
    answer: `Any food catering order over ${cateringCakePromoThreshold} receives a free homemade whole Pound Cake (Lemon, Vanilla, Butter, or Sweet Potato). Excludes infusion cakes.`,
  },
  {
    question: "How do I order a cake?",
    answer: `Text or call ${phone.display} with the flavor and the date you need it, or send a message from the contact page. We reply within 24 hours.`,
  },
];

/** Contact page: ordering logistics. */
export const CONTACT_FAQS: FaqItem[] = [
  {
    question: "What is the fastest way to order?",
    answer: `Text ${phone.display}. Send your artwork or your event details in the message and we reply within 24 hours.`,
  },
  {
    question: "What should I include in my message?",
    answer:
      "For apparel: the items, quantities, sizes, and your artwork or idea. For catering: the date, guest count, pickup or delivery, and the pans or cakes you want.",
  },
  BUNDLE_FAQ,
  RETURNS_FAQ,
];
