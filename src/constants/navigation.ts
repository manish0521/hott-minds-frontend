import { PAGES } from "@/constants/site";

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

/** Main navigation, in display order. */
export const NAV_ITEMS: NavItem[] = [
  { id: "apparel", label: "Apparel", href: PAGES.apparel.path },
  { id: "dtf", label: "DTF guide", href: PAGES.dtfGuide.path },
  { id: "catering", label: "Catering", href: PAGES.catering.path },
  { id: "cakes", label: "Cakes", href: PAGES.cakes.path },
  { id: "contact", label: "Contact", href: PAGES.contact.path },
];

/** The nav item that owns a path: the longest matching href wins (/catering/cakes → cakes). */
export function activeNavId(pathname: string): string | undefined {
  const matches = NAV_ITEMS.filter(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`)
  );
  return matches.sort((a, b) => b.href.length - a.href.length)[0]?.id;
}
