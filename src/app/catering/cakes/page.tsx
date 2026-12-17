import { MessageSquareText } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import CakeMenuList from "@/components/catering/CakeMenuList";
import FreeCakeBand from "@/components/catering/FreeCakeBand";
import { ButtonLink } from "@/components/motion/button";
import CtaBand from "@/components/site/CtaBand";
import Eyebrow from "@/components/site/Eyebrow";
import PageFaq from "@/components/site/PageFaq";
import PageIntro from "@/components/site/PageIntro";
import PillLink from "@/components/site/PillLink";
import { CAKES } from "@/constants/catering";
import { COMPANY, getSmsLink } from "@/constants/company";
import { CAKE_FAQS } from "@/constants/faqs";
import { PAGES } from "@/constants/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbTrail, cakesJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata(PAGES.cakes);

const POUND_COUNT = CAKES.filter((cake) => cake.type === "pound").length;
const INFUSION_COUNT = CAKES.filter((cake) => cake.type === "infusion").length;

export default function CakesPage() {
  const { cateringCakePromoThreshold } = COMPANY.pricing;

  return (
    <>
      <JsonLd data={cakesJsonLd(CAKE_FAQS)} />
      <PageIntro
        trail={breadcrumbTrail(PAGES.catering, PAGES.cakes)}
        eyebrow={`${COMPANY.divisions.catering} · Homemade cakes`}
        title="Pound cakes & rum infusion cakes"
        answer={`${COMPANY.divisions.catering} bakes whole homemade cakes in ${COMPANY.contacts.location.city}. Pound cakes come in lemon, vanilla bean, butter and sweet potato. Rum infusion cakes come in Hennessy, Caribbean coffee and midnight mocha. Any food catering order over ${cateringCakePromoThreshold} includes a free pound cake. Text us to order a whole cake.`}
        actions={
          <>
            <ButtonLink
              href={getSmsLink(`Hi ${COMPANY.name}! I'd like to order a cake: `)}
              size="lg"
              className="font-semibold"
            >
              <MessageSquareText aria-hidden className="size-4" />
              Text to order a cake
            </ButtonLink>
            <PillLink href="#cake-menu" variant="outline">
              See the flavors
            </PillLink>
          </>
        }
        facts={[
          { value: String(POUND_COUNT), label: "Pound cake flavors" },
          { value: String(INFUSION_COUNT), label: "Rum infusion cakes" },
          { value: cateringCakePromoThreshold.replace(".00", ""), label: "Gets a free cake" },
        ]}
        image={{
          src: "/images/hott-meals-rum-bundt-cake.jpg",
          alt: "Homemade glazed bundt cake topped with chopped pecans, with one slice cut to show the crumb",
        }}
      />

      <section id="cake-menu" aria-labelledby="cake-menu-heading" className="scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow>The cake menu</Eyebrow>
              <h2
                id="cake-menu-heading"
                className="font-display mt-4 text-5xl leading-[0.9] uppercase sm:text-6xl"
              >
                Baked whole. Sliced at your party.
              </h2>
            </div>
            <p className="text-muted-foreground lg:col-span-5">
              Our flyer also lists Key Lime and Caramel pound cakes and a variety of cookies. Ask
              about them when you text.
            </p>
          </div>
          <div className="mt-14">
            <CakeMenuList />
          </div>
        </div>
      </section>

      <section aria-labelledby="flyer-heading" className="bg-bone-2 border-y">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <Eyebrow>The flyer</Eyebrow>
            <h2 id="flyer-heading" className="font-display mt-4 text-5xl leading-[0.9] uppercase">
              Food or desserts, one number.
            </h2>
            <p className="text-foreground/80 mt-6 max-w-md text-lg leading-8">
              Text or call {COMPANY.contacts.phone.display} for cakes, cookies, or a full catering
              spread.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Image
              src="/images/hott-meals-enhanced-flyer.png"
              alt={`${COMPANY.divisions.catering} flyer: pound cakes in lemon, vanilla, butter, sweet potato, key lime and caramel; Hennessy rum, Caribbean coffee rum and midnight mocha rum infused cakes; a free cake on orders over $200, excluding infusion cakes; and a variety of cookies`}
              width={1254}
              height={1254}
              sizes="(min-width: 1024px) 34rem, 90vw"
              className="mx-auto h-auto w-full max-w-lg"
            />
          </div>
        </div>
      </section>

      <FreeCakeBand
        link={{ label: "See the catering menu", href: `${PAGES.catering.path}#menu` }}
      />

      <PageFaq faqs={CAKE_FAQS} title="Cake questions." />

      <CtaBand
        eyebrow="Order a whole cake"
        title="Text us your flavor."
        body="Tell us the cake and the date you need it. We reply within 24 hours to confirm."
        message={`Hi ${COMPANY.name}! I'd like to order a cake: `}
      />
    </>
  );
}
