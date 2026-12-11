"use client";

import Link from "next/link";
import { EDITORIAL_GUIDES } from "@/data/guides";
import { GUIDES_FR } from "@/data/guidesFr";
import { useI18n } from "@/context/I18nContext";
import { ArrowRight, BookOpen, Clock } from "lucide-react";

export default function GuidesIndexView() {
  const { lang } = useI18n();
  const isFr = lang === "fr";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1b809e]">
          <BookOpen className="h-3.5 w-3.5 text-[#f2690d]" />
          {isFr ? "Bibliothèque Éditoriale TallyRio" : "TallyRio Editorial Library"}
        </span>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#2c3e50] sm:text-4xl">
          {isFr
            ? "Guides Pratiques : Impôts, Salaires, E-Commerce & IA"
            : "Practical Tax, E-Commerce & Modern Finance Guides"}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#5a6272] sm:text-base">
          {isFr
            ? "Des guides clairs et sans jargon conçus pour accompagner nos calculateurs interactifs aux États-Unis, au Royaume-Uni, au Canada (Québec) et en Australie."
            : "Clear, jargon-free breakdowns written to accompany our interactive US, UK, Canada, Australia, e-commerce, and AI calculators."}
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {EDITORIAL_GUIDES.map((guide) => {
          const fr = GUIDES_FR[guide.slug];
          const title = isFr && fr ? fr.titleFr : guide.title;
          const desc = isFr && fr ? fr.descriptionFr : guide.description;
          const cat = isFr && fr ? fr.categoryFr : guide.category;

          return (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="sat-card group flex flex-col justify-between p-5 transition hover:border-[#1b809e]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[#1b809e]">{cat}</span>
                  <span className="rounded bg-[#eaf4fa] px-2 py-0.5 font-semibold text-[#2c3e50]">
                    {guide.regionTag}
                  </span>
                </div>
                <h2 className="mt-2.5 text-base font-bold leading-snug text-[#2c3e50] group-hover:text-[#1b809e] transition">
                  {title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5a6272]">{desc}</p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#eff3f7] pt-3 text-xs">
                <span className="inline-flex items-center gap-1 text-[#8298ac]">
                  <Clock className="h-3.5 w-3.5" /> {isFr ? guide.readTime.replace("min read", "min de lecture") : guide.readTime}
                </span>
                <span className="inline-flex items-center gap-1 font-bold text-[#1b809e] group-hover:text-[#f2690d]">
                  {isFr ? "Lire le Guide" : "Read Guide"}{" "}
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
