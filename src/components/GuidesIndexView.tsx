"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { EDITORIAL_GUIDES } from "@/data/guides";
import { GUIDES_FR } from "@/data/guidesFr";
import { useI18n } from "@/context/I18nContext";
import { ArrowRight, BookOpen, Clock, Search } from "lucide-react";

type BlogFilter = "all" | "us-tax" | "global" | "ecommerce" | "green" | "ai-creator";

const FILTER_TABS: { id: BlogFilter; en: string; fr: string }[] = [
  { id: "all", en: "All Posts", fr: "Tous les Articles" },
  { id: "us-tax", en: "US Tax & Salary", fr: "Impôts & Salaires US" },
  { id: "global", en: "UK · Canada · Australia", fr: "UK · Canada · Australie" },
  { id: "ecommerce", en: "E-Commerce", fr: "E-Commerce" },
  { id: "green", en: "EV & Solar", fr: "VE & Solaire" },
  { id: "ai-creator", en: "AI & Creators", fr: "IA & Créateurs" },
];

function matchFilter(slug: string, cat: string, filter: BlogFilter): boolean {
  if (filter === "all") return true;
  const c = `${slug} ${cat}`.toLowerCase();
  if (filter === "us-tax") return c.includes("us-1099") || c.includes("us-w2");
  if (filter === "global") return c.includes("uk-") || c.includes("canada") || c.includes("australia") || c.includes("freelance-tax-comparison");
  if (filter === "ecommerce") return c.includes("amazon") || c.includes("etsy") || c.includes("e-commerce");
  if (filter === "green") return c.includes("solar") || c.includes("ev-vs-gas");
  if (filter === "ai-creator") return c.includes("ai-api") || c.includes("creator");
  return true;
}

export default function GuidesIndexView() {
  const { lang } = useI18n();
  const isFr = lang === "fr";
  const [filter, setFilter] = useState<BlogFilter>("all");
  const [query, setQuery] = useState("");

  const posts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EDITORIAL_GUIDES.filter((g) => {
      if (!matchFilter(g.slug, g.category, filter)) return false;
      if (!q) return true;
      const fr = GUIDES_FR[g.slug];
      return (
        g.title.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        (fr ? fr.titleFr.toLowerCase().includes(q) : false)
      );
    });
  }, [filter, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1b809e]">
            <BookOpen className="h-3.5 w-3.5 text-[#f2690d]" />
            {isFr ? "Blog & Guides TallyRio" : "TallyRio Blog & Guides"}
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#2c3e50] sm:text-4xl">
            {isFr
              ? "Blog Finance, Impôts, E-Commerce & IA"
              : "Tax, Salary, E-Commerce & AI Finance Blog"}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#5a6272]">
            {isFr
              ? "Articles pratiques et transparents pour optimiser vos revenus nets aux USA, Royaume-Uni, Canada (Québec) et Australie."
              : "Practical, data-backed articles written to accompany our interactive US, UK, Canada, Australia, e-commerce, and AI calculators."}
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8298ac]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isFr ? "Rechercher un article..." : "Search articles..."}
            className="w-full rounded-lg border border-[#ced4da] bg-white py-2 pl-9 pr-3 text-xs font-medium text-[#2c3e50] focus:border-[#1b809e] focus:outline-none"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-6 flex flex-wrap gap-2">
        {FILTER_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              filter === tab.id
                ? "bg-[#1b809e] text-white"
                : "bg-[#eff3f7] text-[#5a6272] hover:text-[#2c3e50]"
            }`}
          >
            {isFr ? tab.fr : tab.en}
          </button>
        ))}
      </div>

      <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((guide) => {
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
                  <Clock className="h-3.5 w-3.5" />{" "}
                  {isFr ? guide.readTime.replace("min read", "min de lecture") : guide.readTime} &middot; {guide.updatedAt}
                </span>
                <span className="inline-flex items-center gap-1 font-bold text-[#1b809e] group-hover:text-[#f2690d]">
                  {isFr ? "Lire" : "Read"}{" "}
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
