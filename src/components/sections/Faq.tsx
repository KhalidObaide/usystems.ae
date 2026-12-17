import { Plus } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Rich } from "@/components/ui/Rich";

export type FaqItem = { q: string; a: string };

/**
 * Questions as native disclosure rows (no JavaScript), plus FAQPage
 * structured data. Pass plain text (no glossary marks) in `plainItems`.
 */
export function Faq({ items, plainItems }: { items: FaqItem[]; plainItems?: FaqItem[] }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: (plainItems ?? items).map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
  return (
    <>
      <div className="border-t-2 border-ink">
        {items.map((item) => (
          <details key={item.q} className="group border-b border-rule-strong">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {item.q}
              <Plus className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
            </summary>
            <p className="max-w-3xl pb-5 text-ink-soft">
              <Rich text={item.a} />
            </p>
          </details>
        ))}
      </div>
      <JsonLd data={ld} />
    </>
  );
}
