import Image from "next/image";
import {
  FooterWordmark,
  type FooterWordmarkColumn,
} from "@/components/premium/footer-sections/footer-wordmark";
import { COMPANY, getSmsLink } from "@/constants/company";
import { PAGES } from "@/constants/site";
import { productPath, getProduct } from "@/constants/products";

const { phone, email, location } = COMPANY.contacts;

function productLink(slug: string) {
  const product = getProduct(slug);
  return product ? [{ label: product.shortName, href: productPath(product) }] : [];
}

const COLUMNS: FooterWordmarkColumn[] = [
  {
    title: COMPANY.divisions.apparel,
    links: [
      { label: "Custom apparel", href: PAGES.apparel.path },
      ...productLink("family-reunion-shirts"),
      ...productLink("heavyweight-hoodie"),
      ...productLink("custom-mugs-tumblers"),
      { label: "DTF printing guide", href: PAGES.dtfGuide.path },
    ],
  },
  {
    title: COMPANY.divisions.catering,
    links: [
      { label: "Party catering", href: PAGES.catering.path },
      { label: "Pan size guide", href: `${PAGES.catering.path}#pan-guide` },
      { label: "Cake menu", href: PAGES.cakes.path },
      { label: "Free cake offer", href: `${PAGES.catering.path}#free-cake` },
    ],
  },
  {
    title: "Order",
    links: [
      { label: `Text ${phone.display}`, href: getSmsLink() },
      { label: `Call ${phone.display}`, href: phone.tel },
      { label: "Email us", href: email.mailto },
      { label: "Contact form", href: PAGES.contact.path },
    ],
  },
];

export default function SiteFooter() {
  return (
    <FooterWordmark
      brand={COMPANY.name}
      headline="Pressed in Chicago."
      secondaryLine="Served hot."
      action={{
        label: "Text to order",
        href: getSmsLink(`Hi ${COMPANY.name}! I'd like to place an order.`),
      }}
      columns={COLUMNS}
      logo={
        <Image src="/images/logo-mark.png" alt="" width={29} height={30} className="h-7.5 w-auto" />
      }
      copyright={`© ${new Date().getFullYear()} ${COMPANY.legalName}. All rights reserved.`}
      location={`${location.city}, ${location.region} · Run by ${COMPANY.owners.combined}`}
      wordmarkClassName="uppercase text-ink dark:text-ink"
      className="dark bg-primary"
    >
      <p className="text-muted-foreground mt-3 text-xs leading-5">
        {COMPANY.operations.salesPolicyNotice}
      </p>
    </FooterWordmark>
  );
}
