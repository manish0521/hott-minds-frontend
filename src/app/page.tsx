import type { Metadata } from "next";
import AboutSection from "@/components/home/AboutSection";
import ApparelSection from "@/components/home/ApparelSection";
import CateringSection from "@/components/home/CateringSection";
import HomeHero from "@/components/home/HomeHero";
import JsonLd from "@/components/JsonLd";
import CtaBand from "@/components/site/CtaBand";
import PageFaq from "@/components/site/PageFaq";
import Ticker from "@/components/site/Ticker";
import { PAN_SIZES } from "@/constants/catering";
import { COMPANY } from "@/constants/company";
import { HOME_FAQS } from "@/constants/faqs";
import { PAGES } from "@/constants/site";
import { pageMetadata } from "@/lib/metadata";
import { homeJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata(PAGES.home);

const TICKER = [
  `Adult tees ${COMPANY.pricing.adultTee}`,
  `Youth tees ${COMPANY.pricing.youthTee}`,
  "No minimums",
  "24-hour art proofs",
  `Half pans serve ${PAN_SIZES.half.min}–${PAN_SIZES.half.max}`,
  `Full pans serve ${PAN_SIZES.full.min}–${PAN_SIZES.full.max}`,
  `Free pound cake over ${COMPANY.pricing.cateringCakePromoThreshold}`,
  "Apparel ships nationwide",
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeJsonLd(HOME_FAQS)} />
      <HomeHero />
      <Ticker items={TICKER} variant="blaze" />
      <ApparelSection />
      <CateringSection />
      <AboutSection />
      <PageFaq
        faqs={HOME_FAQS}
        title="Good to know."
        description={`How ordering works for both ${COMPANY.name} services.`}
        className="bg-bone-2"
      />
      <CtaBand
        eyebrow="One text, both services"
        title="Shirts and food for the same event."
        body="Family reunions, birthdays, graduations, repasts: tell us the date and the headcount once. We print the matching shirts and cook the pans."
        message={`Hi ${COMPANY.name}! I need custom shirts and catering for an event on `}
      />
    </>
  );
}
