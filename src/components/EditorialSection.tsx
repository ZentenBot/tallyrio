import Link from "next/link";
import { CALCULATOR_CATALOG, CategoryId } from "@/data/catalog";

export interface FaqItem {
  q: string;
  a: string;
}

interface EditorialSectionProps {
  title: string;
  urlPath: string;
  category: CategoryId;
  methodology: string[];
  workedExample: {
    heading: string;
    points: string[];
  };
  faqs: FaqItem[];
}

export default function EditorialSection({
  title,
  urlPath,
  category,
  methodology,
  workedExample,
  faqs,
}: EditorialSectionProps) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tallyrio.com";

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: title,
    url: `${siteUrl}${urlPath}`,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  const related = CALCULATOR_CATALOG.filter((c) => c.category !== category).slice(0, 3);

  return (
    <section className="mt-10 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">How This Calculator Works (Formula &amp; Methodology)</h2>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600">
            {methodology.map((line, i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">{workedExample.heading}</h2>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600">
            {workedExample.points.map((pt, i) => (
              <li key={i} className="flex gap-2">
                <span className="font-bold text-teal-700">{i + 1}.</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold text-slate-900">Frequently Asked Questions</h2>
        <div className="mt-4 divide-y divide-slate-100">
          {faqs.map((faq, idx) => (
            <details key={idx} className="group py-3.5" open={idx === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-slate-900">
                <span>{faq.q}</span>
                <span className="ml-4 text-slate-400 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>

      <div className="no-print">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">Explore More TallyRio Suites</h3>
        <div className="mt-3 grid gap-4 sm:grid-cols-3">
          {related.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="rounded-xl border border-slate-200 bg-white p-4 hover:border-teal-300 hover:shadow-sm transition"
            >
              <span className="text-[11px] font-semibold text-teal-700">{item.categoryLabel}</span>
              <h4 className="mt-1 text-sm font-bold text-slate-900">{item.title}</h4>
              <p className="mt-1 line-clamp-2 text-xs text-slate-600">{item.shortDesc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
