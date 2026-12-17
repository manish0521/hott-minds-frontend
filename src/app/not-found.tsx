import { NotFoundEditorial } from "@/components/premium/not-found-pages/not-found-editorial";
import { PAGES } from "@/constants/site";

export default function NotFound() {
  return (
    <NotFoundEditorial
      kicker="Error 404"
      title="This page isn't on the menu."
      body="The link may be old: apparel and catering now each have their own pages. Pick where you were headed."
      actions={[
        { label: "Custom apparel", href: PAGES.apparel.path },
        { label: "Catering & cakes", href: PAGES.catering.path },
        { label: "Home", href: PAGES.home.path },
      ]}
    />
  );
}
