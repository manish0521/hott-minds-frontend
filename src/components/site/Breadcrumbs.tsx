import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { Crumb } from "@/lib/structured-data";
import { cn } from "@/lib/utils";

/** Visible breadcrumb trail; the BreadcrumbList JSON-LD uses the same trail. */
export default function Breadcrumbs({ trail, className }: { trail: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={cn("text-muted-foreground text-xs", className)}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {trail.map((crumb, index) => {
          const isCurrent = index === trail.length - 1;
          return (
            <li key={crumb.path} className="flex items-center gap-1.5">
              {isCurrent ? (
                <span aria-current="page" className="text-foreground font-medium">
                  {crumb.name}
                </span>
              ) : (
                <>
                  <Link
                    href={crumb.path}
                    className="hover:text-foreground underline-offset-4 hover:underline"
                  >
                    {crumb.name}
                  </Link>
                  <ChevronRight aria-hidden className="size-3" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
