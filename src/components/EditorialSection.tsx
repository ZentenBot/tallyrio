"use client";

import Link from "next/link";
import { CALCULATOR_CATALOG, CategoryId } from "@/data/catalog";
import { useI18n } from "@/context/I18nContext";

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
  const { lang } = useI18n();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.tallyrio.com";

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

  const currencyByPath = urlPath.includes("/global/uk")
    ? "GBP"
    : urlPath.includes("/global/canada") || urlPath.includes("/fr/impot-canada")
    ? "CAD"
    : urlPath.includes("/global/australia")
    ? "AUD"
    : "USD";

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
      priceCurrency: currencyByPath,
    },
  };

  const related = CALCULATOR_CATALOG.filter((c) => c.category !== category).slice(0, 3);

  return (
    <section className="embed-hide mt-10 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="sat-card p-6">
          <h2 className="text-lg font-bold text-[#2c3e50]">
            {lang === "fr"
              ? "Méthodologie & Formules"
              : lang === "es"
              ? "Metodología y Fórmulas"
              : "How This Calculator Works (Formula & Methodology)"}
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#5a6272]">
            {methodology.map((line, i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1b809e]" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="sat-card p-6">
          <h2 className="text-lg font-bold text-[#2c3e50]">{workedExample.heading}</h2>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#5a6272]">
            {workedExample.points.map((pt, i) => (
              <li key={i} className="flex gap-2">
                <span className="font-bold text-[#1b809e]">{i + 1}.</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="sat-card p-6">
        <h2 className="text-lg font-bold text-[#2c3e50]">
          {lang === "fr"
            ? "Questions Fréquentes (FAQ)"
            : lang === "es"
            ? "Preguntas Frecuentes (FAQ)"
            : "Frequently Asked Questions"}
        </h2>
        <div className="mt-4 divide-y divide-[#eff3f7]">
          {faqs.map((faq, idx) => (
            <details key={idx} className="group py-3.5" open={idx === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-[#2c3e50]">
                <span>{faq.q}</span>
                <span className="ml-4 text-[#f2690d] transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-[#5a6272]">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>

      <div className="no-print">
        <h3 className="text-sm font-bold uppercase tracking-wider text-[#5a6272]">
          {lang === "fr"
            ? "Découvrir d'Autres Calculateurs TallyRio"
            : lang === "es"
            ? "Explorar Más Calculadoras de TallyRio"
            : "Explore More TallyRio Suites"}
        </h3>
        <div className="mt-3 grid gap-4 sm:grid-cols-3">
          {related.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="sat-card p-4 hover:border-[#1b809e] transition"
            >
              <span className="text-[11px] font-bold text-[#1b809e]">
                {lang === "fr" ? item.categoryLabelFr : item.categoryLabel}
              </span>
              <h4 className="mt-1 text-sm font-bold text-[#2c3e50]">
                {lang === "fr" ? item.titleFr : item.title}
              </h4>
              <p className="mt-1 line-clamp-2 text-xs text-[#5a6272]">
                {lang === "fr" ? item.shortDescFr : item.shortDesc}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
