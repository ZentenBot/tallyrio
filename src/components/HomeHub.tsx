"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search, ArrowRight, CheckCircle2, Globe2, BookOpen } from "lucide-react";
import { CALCULATOR_CATALOG, CATEGORIES, CategoryId } from "@/data/catalog";
import { US_STATES } from "@/data/usStates";
import { GLOBAL_COUNTRIES } from "@/data/globalCountries";
import { EDITORIAL_GUIDES } from "@/data/guides";
import { GUIDES_FR } from "@/data/guidesFr";
import AdSlot from "@/components/AdSlot";
import { useI18n } from "@/context/I18nContext";

export default function HomeHub() {
  const { lang, t } = useI18n();
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategoryId | "all">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CALCULATOR_CATALOG.filter((item) => {
      if (activeCategory !== "all" && item.category !== activeCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.includes(q))
      );
    });
  }, [query, activeCategory]);

  const featuredStates = US_STATES.filter((s) => s.featured);

  return (
    <div>
      {/* Clean Cool Ice-Gray Utilitarian Hero (SalaryAfterTax Aesthetic) */}
      <section className="border-b border-[#dee2e6] bg-[#eff3f7]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#1b809e] shadow-xs ring-1 ring-[#dee2e6]">
              {t("heroBadge")}
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#2c3e50] sm:text-4xl">
              {t("heroTitle1")}{" "}
              <span className="border-b-4 border-[#f2690d] pb-0.5 text-[#1b809e]">
                {t("heroTitleAccent")}
              </span>
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#5a6272] sm:text-base">
              {t("heroSub")}
            </p>

            <div className="relative mx-auto mt-6 max-w-xl">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8298ac]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("searchPlaceholder")}
                className="w-full rounded-lg border border-[#ced4da] bg-white py-3 pl-11 pr-4 text-sm font-medium text-[#2c3e50] shadow-xs placeholder:text-[#8298ac] focus:border-[#1b809e] focus:outline-none focus:ring-2 focus:ring-[#1b809e]/20"
              />
            </div>

            {/* Quick Country Launch Pills */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
              <Link href="/us-salary" className="rounded-md border border-[#1b809e] bg-[#1b809e] px-3 py-1.5 text-white hover:bg-[#18708c] transition">
                🇺🇸 US Salary After Tax
              </Link>
              <Link href="/tax" className="rounded-md border border-[#dee2e6] bg-white px-3 py-1.5 text-[#2c3e50] hover:border-[#1b809e] hover:text-[#1b809e] transition">
                🇺🇸 US 1099 / Business Tax
              </Link>
              <Link href="/global/uk" className="rounded-md border border-[#dee2e6] bg-white px-3 py-1.5 text-[#2c3e50] hover:border-[#1b809e] hover:text-[#1b809e] transition">
                🇬🇧 UK Tax (£)
              </Link>
              <Link href="/global/canada" className="rounded-md border border-[#dee2e6] bg-white px-3 py-1.5 text-[#2c3e50] hover:border-[#1b809e] hover:text-[#1b809e] transition">
                🇨🇦 Canada &amp; Québec (C$)
              </Link>
              <Link href="/global/australia" className="rounded-md border border-[#dee2e6] bg-white px-3 py-1.5 text-[#2c3e50] hover:border-[#1b809e] hover:text-[#1b809e] transition">
                🇦🇺 Australia (A$)
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <AdSlot slotId="home-top-leaderboard" format="horizontal" />

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
              activeCategory === "all"
                ? "bg-[#1b809e] text-white"
                : "bg-[#eff3f7] text-[#5a6272] hover:text-[#2c3e50]"
            }`}
          >
            {t("allSuites")} ({CALCULATOR_CATALOG.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                activeCategory === cat.id
                  ? "bg-[#1b809e] text-white"
                  : "bg-[#eff3f7] text-[#5a6272] hover:text-[#2c3e50]"
              }`}
            >
              {cat.label && (lang === "fr" ? cat.labelFr : lang === "es" ? cat.labelEs : cat.label)}
            </button>
          ))}
        </div>

        {/* Calculator Suites Grid */}
        <section className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((calc) => (
            <Link
              key={calc.id}
              href={calc.href}
              className="sat-card group flex flex-col justify-between p-5 transition hover:border-[#1b809e]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1b809e]">
                    {lang === "fr" ? calc.categoryLabelFr : lang === "es" ? calc.categoryLabelEs : calc.categoryLabel}
                  </span>
                  <span className="rounded bg-[#eaf4fa] px-2 py-0.5 text-[11px] font-bold text-[#1b809e]">
                    {calc.badge}
                  </span>
                </div>
                <h2 className="mt-2.5 text-base font-bold text-[#2c3e50] group-hover:text-[#1b809e] transition">
                  {lang === "fr" ? calc.titleFr : lang === "es" ? calc.titleEs : calc.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5a6272]">
                  {lang === "fr" ? calc.shortDescFr : lang === "es" ? calc.shortDescEs : calc.shortDesc}
                </p>
                <ul className="mt-3.5 space-y-1">
                  {calc.features.map((f) => (
                    <li key={f} className="flex items-center gap-1.5 text-xs font-medium text-[#2c3e50]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#f2690d]" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 flex items-center gap-1 border-t border-[#eff3f7] pt-3 text-xs font-bold text-[#1b809e] group-hover:text-[#f2690d]">
                {t("launchCalc")}
                <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </section>

        {/* Global Country Tax Hubs */}
        <section className="sat-card mt-10 p-6">
          <div className="flex items-center gap-2">
            <Globe2 className="h-4 w-4 text-[#f2690d]" />
            <h2 className="text-lg font-bold text-[#2c3e50]">{t("globalHubsTitle")}</h2>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Link href="/tax" className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] p-4 transition hover:border-[#1b809e] hover:bg-[#eaf4fa]">
              <div className="flex items-center justify-between">
                <span className="text-lg">🇺🇸</span>
                <span className="rounded bg-white px-2 py-0.5 text-[10px] font-bold text-[#1b809e] border border-[#dee2e6]">USD $</span>
              </div>
              <h3 className="mt-2 text-sm font-bold text-[#2c3e50]">United States</h3>
              <p className="mt-1 text-xs text-[#5a6272]">1099 Federal, SE Tax &amp; 50-state comparison.</p>
            </Link>
            {GLOBAL_COUNTRIES.map((c) => (
              <Link key={c.slug} href={`/global/${c.slug}`} className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] p-4 transition hover:border-[#1b809e] hover:bg-[#eaf4fa]">
                <div className="flex items-center justify-between">
                  <span className="text-lg">{c.flag}</span>
                  <span className="rounded bg-white px-2 py-0.5 text-[10px] font-bold text-[#1b809e] border border-[#dee2e6]">
                    {c.currencyCode} {c.currency}
                  </span>
                </div>
                <h3 className="mt-2 text-sm font-bold text-[#2c3e50]">{lang === "fr" ? c.nameFr : c.name}</h3>
                <p className="mt-1 line-clamp-2 text-xs text-[#5a6272]">{lang === "fr" ? c.shortDescFr : c.shortDesc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Popular US States Table Strip */}
        <section className="sat-card mt-8 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-[#2c3e50]">{t("usStatesTitle")}</h2>
            <Link href="/tax" className="text-xs font-bold text-[#1b809e] hover:text-[#f2690d]">
              {t("viewAllStates")}
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {featuredStates.map((st) => (
              <Link
                key={st.slug}
                href={`/tax/${st.slug}`}
                className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] px-3 py-2.5 transition hover:border-[#1b809e] hover:bg-[#eaf4fa]"
              >
                <p className="text-xs font-bold text-[#2c3e50]">{st.name}</p>
                <p className="mt-0.5 text-[11px] font-medium text-[#5a6272]">
                  {st.hasNoIncomeTax ? "0% State Tax" : `${st.stateIncomeTaxRate}% State Tax`}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Editorial Guides */}
        <section className="sat-card mt-8 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#f2690d]" />
              <h2 className="text-lg font-bold text-[#2c3e50]">
                {lang === "fr"
                  ? "Guides Fiscaux, E-Commerce & IA"
                  : lang === "es"
                  ? "Guías de Impuestos, E-Commerce e IA"
                  : "Tax, E-Commerce & AI Cost Guides"}
              </h2>
            </div>
            <Link href="/guides" className="text-xs font-bold text-[#1b809e] hover:text-[#f2690d]">
              {lang === "fr" ? "Tous les Guides →" : lang === "es" ? "Todas las Guías →" : "All Guides →"}
            </Link>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {EDITORIAL_GUIDES.slice(0, 3).map((g) => {
              const gFr = GUIDES_FR[g.slug];
              return (
                <Link
                  key={g.slug}
                  href={`/guides/${g.slug}`}
                  className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] p-4 transition hover:border-[#1b809e] hover:bg-[#eaf4fa]"
                >
                  <span className="text-[11px] font-bold text-[#1b809e]">{g.regionTag} &middot; {g.readTime}</span>
                  <h3 className="mt-1 line-clamp-2 text-sm font-bold text-[#2c3e50]">
                    {lang === "fr" && gFr ? gFr.titleFr : g.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[#5a6272]">
                    {lang === "fr" && gFr ? gFr.descriptionFr : g.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        <AdSlot slotId="home-bottom-banner" format="horizontal" />
      </div>
    </div>
  );
}
