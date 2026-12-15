"use client";

import Link from "next/link";
import { CATEGORIES } from "@/data/catalog";
import { US_STATES } from "@/data/usStates";
import { useI18n } from "@/context/I18nContext";

export default function Footer() {
  const { lang, t } = useI18n();
  const featuredStates = US_STATES.filter((s) => s.featured).slice(0, 4);

  return (
    <footer className="no-print mt-16 border-t-2 border-[#1b809e] bg-[#262b32] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href={lang === "fr" ? "/fr" : "/"} className="text-xl font-bold tracking-tight">
              <span className="text-[#219bc0]">tally</span>
              <span className="text-[#f2690d]">rio</span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              {lang === "fr"
                ? "Calculateurs financiers, fiscaux, e-commerce, énergie verte et IA 100% privés pour les USA, le Royaume-Uni, le Canada (Québec) et l'Australie."
                : lang === "es"
                ? "Calculadoras financieras, fiscales, e-commerce e IA 100% privadas para USA, Reino Unido, Canadá y Australia."
                : "Fast, privacy-first financial, tax, e-commerce, green energy, AI cost, and creator calculators built for US, UK, Canada & Australia decision makers. All calculations run 100% locally in your browser."}
            </p>
            <p className="mt-2.5 text-xs text-slate-300">
              Contact:{" "}
              <a href="mailto:support@tallyrio.com" className="font-semibold text-[#7dd3e8] hover:text-[#f2690d]">
                support@tallyrio.com
              </a>
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">{t("footer_suites")}</h3>
            <ul className="mt-3 space-y-2 text-xs">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link href={cat.href} className="text-slate-300 hover:text-[#f2690d] transition">
                    {lang === "fr" ? cat.labelFr : lang === "es" ? cat.labelEs : cat.label}
                  </Link>
                </li>
              ))}
              <li><Link href="/hourly-to-salary" className="text-slate-300 hover:text-[#f2690d] transition">Hourly to Salary</Link></li>
              <li><Link href="/compound-interest" className="text-slate-300 hover:text-[#f2690d] transition">401(k) &amp; Compound Interest</Link></li>
              <li><Link href="/dropshipping" className="text-slate-300 hover:text-[#f2690d] transition">Dropshipping &amp; POD Profit</Link></li>
              <li><Link href="/restaurant-delivery" className="text-slate-300 hover:text-[#f2690d] transition">Restaurant Delivery Fees</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">{t("footer_global")}</h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <li><Link href="/global/uk" className="text-slate-300 hover:text-[#f2690d] transition">🇬🇧 {lang === "fr" ? "Impôt UK (£)" : "UK Tax (£)"}</Link></li>
              <li><Link href="/global/canada" className="text-slate-300 hover:text-[#f2690d] transition">🇨🇦 Canada / QC</Link></li>
              <li><Link href="/global/australia" className="text-slate-300 hover:text-[#f2690d] transition">🇦🇺 {lang === "fr" ? "Australie" : "Australia"}</Link></li>
              <li><Link href="/us-salary" className="text-slate-300 hover:text-[#f2690d] transition">🇺🇸 {lang === "fr" ? "Salaire US" : "US Salary"}</Link></li>
              <li><Link href="/fr" className="text-slate-300 hover:text-[#f2690d] transition">🇫🇷 Français (FR)</Link></li>
              <li><Link href="/es" className="text-slate-300 hover:text-[#f2690d] transition">🇪🇸 Español (ES)</Link></li>
              <li><Link href="/es/salario-us" className="text-slate-300 hover:text-[#f2690d] transition">🇺🇸 Salario USA (ES)</Link></li>
              <li><Link href="/fr/impot-canada" className="text-slate-300 hover:text-[#f2690d] transition">🇨🇦 Impôt Québec</Link></li>
              {featuredStates.slice(0, 2).map((st) => (
                <li key={st.slug}>
                  <Link href={`/tax/${st.slug}`} className="text-slate-400 hover:text-[#f2690d] transition">
                    {st.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">{t("footer_legal")}</h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li><Link href="/what-we-offer" className="text-slate-300 hover:text-[#f2690d] transition">What We Offer</Link></li>
              <li><Link href="/faq" className="text-slate-300 hover:text-[#f2690d] transition">FAQ (2026)</Link></li>
              <li><Link href="/compare" className="text-slate-300 hover:text-[#f2690d] transition">2026 Comparisons</Link></li>
              <li><Link href="/blog" className="text-slate-300 hover:text-[#f2690d] transition">{lang === "fr" ? "Blog & Guides" : "Blog & Guides"}</Link></li>
              <li><Link href="/about" className="text-slate-400 hover:text-[#f2690d] transition">{t("about")}</Link></li>
              <li><Link href="/privacy-policy" className="text-slate-400 hover:text-[#f2690d] transition">{t("privacy")}</Link></li>
              <li><Link href="/terms" className="text-slate-400 hover:text-[#f2690d] transition">{t("terms")}</Link></li>
              <li><Link href="/security" className="text-slate-400 hover:text-[#f2690d] transition">Security &amp; Disclosure</Link></li>
              <li><Link href="/contact" className="text-slate-400 hover:text-[#f2690d] transition">{t("contact")}</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-[#222324] py-4">
        <div className="mx-auto max-w-7xl px-4 text-[11px] leading-relaxed text-slate-400 sm:px-6 lg:px-8">
          <p>
            <strong>{lang === "fr" ? "Avertissement :" : "Disclaimer:"}</strong>{" "}
            {lang === "fr"
              ? "Les estimations sont basées sur les barèmes publics 2026 (IRS, HMRC, ARC, Revenu Québec, ATO) à titre informatif uniquement. Consultez un comptable agréé pour vos déclarations officielles."
              : "Estimates are based on published 2026 IRS, HMRC, CRA, ATO, and marketplace schedules and are for informational purposes only. Consult a licensed CPA or tax advisor for official filings."}
          </p>
          <p className="mt-1.5 text-slate-500">
            &copy; {new Date().getFullYear()} TallyRio.com &middot; {lang === "fr" ? "Calculs 100% locaux dans le navigateur." : "All calculations run 100% client-side."}
          </p>
        </div>
      </div>
    </footer>
  );
}
