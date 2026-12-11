"use client";

import Link from "next/link";
import { EditorialGuide, EDITORIAL_GUIDES } from "@/data/guides";
import { GUIDES_FR } from "@/data/guidesFr";
import AdSlot from "@/components/AdSlot";
import { useI18n } from "@/context/I18nContext";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";

export default function GuideArticleView({ guide }: { guide: EditorialGuide }) {
  const { lang } = useI18n();
  const isFr = lang === "fr";
  const fr = GUIDES_FR[guide.slug];

  const title = isFr && fr ? fr.titleFr : guide.title;
  const desc = isFr && fr ? fr.descriptionFr : guide.description;
  const cat = isFr && fr ? fr.categoryFr : guide.category;
  const ctaLabel = isFr && fr ? fr.ctaLabelFr : guide.ctaLabel;
  const related = EDITORIAL_GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 3);

  return (
    <>
      <div className="mb-3 text-xs font-medium text-[#5a6272]">
        <Link href={isFr ? "/fr" : "/"} className="hover:text-[#1b809e]">{isFr ? "Accueil" : "Home"}</Link> /{" "}
        <Link href="/guides" className="hover:text-[#1b809e]">Guides</Link> /{" "}
        <span className="text-[#2c3e50]">{cat}</span>
      </div>

      <header>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded bg-[#eaf4fa] px-2.5 py-1 font-bold text-[#1b809e]">
            {guide.regionTag}
          </span>
          <span className="inline-flex items-center gap-1 text-[#5a6272]">
            <Clock className="h-3.5 w-3.5" />{" "}
            {isFr ? `${guide.readTime.replace("min read", "min de lecture")} · Mis à jour ${guide.updatedAt}` : `${guide.readTime} · Updated ${guide.updatedAt}`}
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#2c3e50] sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#5a6272]">{desc}</p>
      </header>

      <div className="mt-6 rounded-lg border border-[#a8d5b0] bg-[#f8fcf9] p-6">
        <h2 className="text-sm font-bold uppercase tracking-wider text-[#1b809e]">
          {isFr ? "Points Clés à Retenir" : "Key Takeaways"}
        </h2>
        <ul className="mt-3 space-y-2 text-sm text-[#2c3e50]">
          {guide.keyTakeaways.map((item, i) => (
            <li key={i} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0c9b69]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-lg bg-[#262b32] p-5 text-white">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#219bc0]">
            {isFr ? "Outil Interactif Gratuit" : "Interactive Tool"}
          </p>
          <p className="mt-0.5 text-sm font-bold">
            {isFr
              ? "Faites votre simulation avec graphiques et export PDF/CSV"
              : "Run your own numbers with live charts & PDF/CSV export"}
          </p>
        </div>
        <Link
          href={guide.ctaHref}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#1b809e] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#18708c] transition"
        >
          {ctaLabel} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <AdSlot slotId={`guide-${guide.slug}-top`} format="in-article" />

      <div className="mt-8 space-y-8">
        {guide.sections.map((sec, idx) => (
          <section key={idx} className="space-y-3">
            <h2 className="text-xl font-bold text-[#2c3e50]">{sec.heading}</h2>
            {sec.paragraphs.map((p, pi) => (
              <p key={pi} className="text-sm leading-7 text-[#5a6272] sm:text-base">
                {p}
              </p>
            ))}

            {sec.bullets && (
              <ul className="mt-2 space-y-2 rounded-lg border border-[#dee2e6] bg-[#f8fafc] p-5 text-sm text-[#2c3e50]">
                {sec.bullets.map((b, bi) => (
                  <li key={bi} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f2690d]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            {sec.table && (
              <div className="mt-3 overflow-x-auto rounded-lg border border-[#dee2e6] bg-white">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-[#f3f7fb] text-[#2c3e50]">
                    <tr>
                      {sec.table.headers.map((h, hi) => (
                        <th key={hi} className="px-4 py-3 font-bold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eff3f7] text-[#5a6272]">
                    {sec.table.rows.map((row, ri) => (
                      <tr key={ri}>
                        {row.map((cell, ci) => (
                          <td key={ci} className={`px-4 py-3 ${ci === 0 ? "font-semibold text-[#2c3e50]" : ""}`}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
      </div>

      <AdSlot slotId={`guide-${guide.slug}-bottom`} format="horizontal" />

      <section className="mt-12 border-t border-[#dee2e6] pt-8">
        <h3 className="text-sm font-bold uppercase tracking-wider text-[#5a6272]">
          {isFr ? "Autres Guides TallyRio" : "More TallyRio Guides"}
        </h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {related.map((r) => {
            const rFr = GUIDES_FR[r.slug];
            return (
              <Link
                key={r.slug}
                href={`/guides/${r.slug}`}
                className="sat-card p-4 hover:border-[#1b809e] transition"
              >
                <span className="text-[11px] font-bold text-[#1b809e]">{r.regionTag}</span>
                <h4 className="mt-1 line-clamp-2 text-sm font-bold text-[#2c3e50]">
                  {isFr && rFr ? rFr.titleFr : r.title}
                </h4>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
