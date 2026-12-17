import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import ContactPanel from "@/components/site/ContactPanel";
import PageFaq from "@/components/site/PageFaq";
import { CONTACT_FAQS } from "@/constants/faqs";
import { PAGES } from "@/constants/site";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbTrail, contactJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata(PAGES.contact);

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactJsonLd(CONTACT_FAQS)} />
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <Breadcrumbs trail={breadcrumbTrail(PAGES.contact)} />
      </div>
      <ContactPanel />
      <PageFaq faqs={CONTACT_FAQS} title="Before you send." className="bg-bone-2 border-t" />
    </>
  );
}
