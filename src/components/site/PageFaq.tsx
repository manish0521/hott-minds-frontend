import { FaqSplit } from "@/components/premium/faq-blocks/faq-split";
import { COMPANY, getSmsLink } from "@/constants/company";
import type { FaqItem } from "@/types";

interface PageFaqProps {
  faqs: FaqItem[];
  title: string;
  description?: string;
  eyebrow?: string;
  className?: string;
}

function slug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Page FAQ (beUI FaqSplit). The page's FAQPage JSON-LD must use the same `faqs`. */
export default function PageFaq({
  faqs,
  title,
  description,
  eyebrow = "Questions, answered",
  className,
}: PageFaqProps) {
  return (
    <FaqSplit
      id="faq"
      eyebrow={eyebrow}
      title={title}
      description={description}
      items={faqs.map((faq) => ({
        id: slug(faq.question),
        question: faq.question,
        answer: faq.answer,
      }))}
      support={{
        label: "Real people",
        title: "Still have a question?",
        body: `Text ${COMPANY.contacts.phone.display} and ${COMPANY.owners.combined} will get back to you within 24 hours.`,
        action: { label: "Text us", href: getSmsLink() },
      }}
      className={className}
    />
  );
}
