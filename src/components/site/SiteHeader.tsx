"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { NavbarSimple } from "@/components/premium/navbar/navbar-simple";
import { COMPANY, getSmsLink } from "@/constants/company";
import { NAV_ITEMS, activeNavId } from "@/constants/navigation";

const ORDER_MESSAGE = `Hi ${COMPANY.name}! I'd like to place an order.`;

/** Sticky site navigation; the active link follows the current route. */
export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <NavbarSimple
      brand={<span className="font-display text-xl tracking-wide uppercase">{COMPANY.name}</span>}
      brandMark={
        <Image
          src="/images/logo-mark.png"
          alt=""
          width={29}
          height={30}
          loading="eager"
          className="h-7.5 w-auto"
        />
      }
      items={NAV_ITEMS}
      activeId={activeNavId(pathname) ?? ""}
      ctaLabel={`Text ${COMPANY.contacts.phone.display}`}
      ctaHref={getSmsLink(ORDER_MESSAGE)}
    />
  );
}
