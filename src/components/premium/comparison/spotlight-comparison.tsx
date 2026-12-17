"use client";

import { ArrowLeftRight } from "lucide-react";
import { motion } from "motion/react";
import { useId } from "react";
import { EASE_OUT } from "@/lib/ease";
import { useHydratedReducedMotion } from "@/lib/hooks/use-hydrated-reduced-motion";
import { cn } from "@/lib/utils";
import type { MatrixComparisonFeature, MatrixComparisonProduct } from "./matrix-comparison-data";
import { MatrixComparisonValue } from "./matrix-comparison-value";

export type SpotlightComparisonProps = {
  /** Small label shown above the title. */
  eyebrow?: string;
  /** Section heading. */
  title: string;
  /** Supporting text shown under the title. */
  description?: string;
  /** Products shown as table columns. */
  products: readonly MatrixComparisonProduct[];
  /** Rows compared. */
  features: readonly MatrixComparisonFeature[];
  /** Id of the product whose column is tinted and labeled as the pick. */
  featuredId: string;
  /** Tag shown over the featured column. */
  featuredLabel?: string;
  /** Tag shown over the other columns. */
  otherLabel?: string;
  /** Header of the row-label column. */
  rowHeader?: string;
  /** Show a footer row that counts values set to true per product. */
  showTotals?: boolean;
  /** Small print shown under the table. */
  footnote?: string;
  /** Id for the section, used for in-page links. */
  id?: string;
  className?: string;
};

export function SpotlightComparison({
  eyebrow,
  title,
  description,
  products,
  features,
  featuredId,
  featuredLabel = "Our pick",
  otherLabel = "Alternative",
  rowHeader = "Features",
  showTotals = true,
  footnote,
  id: sectionId,
  className,
}: SpotlightComparisonProps) {
  const reduce = useHydratedReducedMotion();
  const id = useId();
  return (
    <section
      id={sectionId}
      className={cn("bg-background text-foreground w-full py-20 lg:py-24", className)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          {eyebrow ? (
            <p className="text-highlight text-xs font-semibold tracking-[0.2em] uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h2
            id={id}
            className="font-display mt-4 text-5xl leading-[0.92] text-balance uppercase sm:text-6xl"
          >
            {title}
          </h2>
          {description ? (
            <p className="text-muted-foreground mx-auto mt-5 max-w-xl text-sm leading-6 text-pretty sm:text-base">
              {description}
            </p>
          ) : null}
        </div>
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={reduce ? { opacity: 1, y: 0 } : undefined}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: reduce ? 0 : 0.4, ease: EASE_OUT }}
          className="bg-card border-border mt-12 rounded-2xl border p-2 sm:p-4"
        >
          <section
            className="focus-visible:ring-ring overflow-x-auto rounded-2xl focus-visible:ring-2 focus-visible:outline-none"
            aria-labelledby={id}
            // biome-ignore lint/a11y/noNoninteractiveTabindex: Keyboard users need to scroll this table horizontally.
            tabIndex={0}
          >
            <table
              className="w-full table-fixed border-separate border-spacing-0"
              style={{ minWidth: 192 + products.length * 144 }}
            >
              <caption className="sr-only">
                Product capabilities with{" "}
                {products.find((product) => product.id === featuredId)?.name ?? "no product"}{" "}
                featured
              </caption>
              <colgroup>
                <col style={{ width: 192 }} />
                {products.map((product) => (
                  <col key={product.id} />
                ))}
              </colgroup>
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="bg-card text-muted-foreground sticky left-0 z-10 px-4 pt-8 pb-6 text-left align-bottom text-sm font-medium"
                  >
                    {rowHeader}
                  </th>
                  {products.map((product) => {
                    const featured = product.id === featuredId;
                    const Icon = product.icon;
                    return (
                      <th
                        key={product.id}
                        scope="col"
                        className={cn(
                          "px-4 pt-4 pb-6 text-center align-top",
                          featured && "bg-accent/10 rounded-t-2xl"
                        )}
                      >
                        <div className="mb-4 flex h-6 items-center justify-center">
                          <span
                            className={cn(
                              "rounded-full px-2.5 py-1 text-xs font-medium",
                              featured ? "bg-accent/20 text-foreground" : "text-muted-foreground"
                            )}
                          >
                            {featured ? featuredLabel : otherLabel}
                          </span>
                        </div>
                        <div className="flex flex-col items-center gap-3">
                          {Icon && (
                            <span className="bg-muted flex size-10 items-center justify-center rounded-full">
                              <Icon className="size-5" aria-hidden="true" />
                            </span>
                          )}
                          <span className="text-xl font-medium break-words">{product.name}</span>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {features.map((feature, index) => {
                  const isLastRow = !showTotals && index === features.length - 1;
                  return (
                    <tr key={feature.id}>
                      <th
                        scope="row"
                        className="border-border/60 bg-card sticky left-0 z-10 border-t px-4 py-4 text-left text-sm leading-6 font-medium"
                      >
                        {feature.name}
                      </th>
                      {products.map((product) => (
                        <td
                          key={product.id}
                          className={cn(
                            "px-4 py-4 text-center",
                            product.id === featuredId
                              ? cn("bg-accent/10", isLastRow && "rounded-b-2xl")
                              : "border-border/60 border-t"
                          )}
                        >
                          <motion.div
                            initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                            animate={reduce ? { opacity: 1, scale: 1 } : undefined}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, amount: 0.5 }}
                            transition={{
                              duration: reduce ? 0 : 0.25,
                              delay: reduce ? 0 : Math.min(index, 6) * 0.035,
                              ease: EASE_OUT,
                            }}
                          >
                            <MatrixComparisonValue
                              value={feature.values[product.id]}
                              emphasized={product.id === featuredId}
                            />
                          </motion.div>
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
              {showTotals ? (
                <tfoot>
                  <tr>
                    <th
                      scope="row"
                      className="border-border/60 bg-card text-muted-foreground sticky left-0 z-10 border-t px-4 py-6 text-left text-xs font-medium"
                    >
                      Features marked included
                    </th>
                    {products.map((product) => (
                      <td
                        key={product.id}
                        className={cn(
                          "px-4 py-6 text-center",
                          product.id === featuredId
                            ? "bg-accent/10 rounded-b-2xl"
                            : "border-border/60 border-t"
                        )}
                      >
                        <span className="text-xl font-medium tabular-nums">
                          {features.filter((feature) => feature.values[product.id] === true).length}
                        </span>
                      </td>
                    ))}
                  </tr>
                </tfoot>
              ) : null}
            </table>
          </section>
          <p className="text-muted-foreground mt-6 inline-flex items-center gap-2 text-xs lg:hidden">
            <ArrowLeftRight className="size-3.5" aria-hidden="true" />
            Scroll to compare all options
          </p>
        </motion.div>
        {footnote ? (
          <p className="text-muted-foreground mt-5 text-center text-xs leading-5">{footnote}</p>
        ) : null}
      </div>
    </section>
  );
}
