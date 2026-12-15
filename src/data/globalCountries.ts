export type GlobalCountrySlug = "uk" | "canada" | "australia";

export interface GlobalCountryConfig {
  slug: GlobalCountrySlug;
  name: string;
  nameFr: string;
  flag: string;
  currency: string;
  currencyCode: string;
  defaultIncome: number;
  defaultExpenses: number;
  taxYearLabel: string;
  headline: string;
  headlineFr: string;
  shortDesc: string;
  shortDescFr: string;
  regions?: { id: string; name: string; extraRatePct: number }[];
  notes: string[];
}

export const GLOBAL_COUNTRIES: GlobalCountryConfig[] = [
  {
    slug: "uk",
    name: "United Kingdom",
    nameFr: "Royaume-Uni",
    flag: "🇬🇧",
    currency: "£",
    currencyCode: "GBP",
    defaultIncome: 75000,
    defaultExpenses: 8000,
    taxYearLabel: "2026/27 HMRC Tax Year",
    headline: "Take Home Pay Calculator UK — Salary After Tax & Self-Employed (2026/27)",
    headlineFr: "Calculateur Salaire Net & Impôts Royaume-Uni (GBP £)",
    shortDesc:
      "Free UK take home pay calculator for 2026/27 HMRC rules. Calculate salary after tax, £12,570 Personal Allowance, Class 1 & Class 4 National Insurance, PAYE & self-employed net pay.",
    shortDescFr:
      "Calculez l'impôt sur le revenu UK, l'abattement personnel de 12 570 £, la National Insurance Classe 4 et votre revenu net mensuel.",
    regions: [
      { id: "england", name: "England, Wales & NI", extraRatePct: 0 },
      { id: "scotland", name: "Scotland (+Scottish Bands Est.)", extraRatePct: 2.0 },
    ],
    notes: [
      "Includes the £12,570 Personal Allowance (tapered by £1 for every £2 above £100,000).",
      "Applies 20% Basic Rate (£12,571–£50,270), 40% Higher Rate (£50,271–£125,140), and 45% Additional Rate.",
      "PAYE Employees pay Class 1 National Insurance: 8% between £12,570 and £50,270, and 2% above £50,270.",
      "Self-Employed Sole Traders pay Class 4 National Insurance: 6% on profits between £12,570 and £50,270, and 2% above £50,270.",
    ],
  },
  {
    slug: "canada",
    name: "Canada",
    nameFr: "Canada (dont Québec)",
    flag: "🇨🇦",
    currency: "C$",
    currencyCode: "CAD",
    defaultIncome: 95000,
    defaultExpenses: 12000,
    taxYearLabel: "2026 CRA / Revenu Québec",
    headline: "Income Tax & Paycheck Calculator Canada — Take Home Pay (2026)",
    headlineFr: "Calculateur d'Impôts & Salaire Net Canada / Québec (CAD C$)",
    shortDesc:
      "Free Canada income tax and paycheck calculator for 2026. Estimate Federal CRA tax, Ontario, Québec, BC & Alberta provincial tax, CPP/QPP, EI, and take home pay.",
    shortDescFr:
      "Estimez l'impôt fédéral (ARC), l'impôt provincial (Québec, Ontario, C.-B., Alberta) et les cotisations RRQ/RPC pour travailleurs autonomes.",
    regions: [
      { id: "ontario", name: "Ontario (~9.15% eff. prov.)", extraRatePct: 9.15 },
      { id: "quebec", name: "Québec (~14.5% eff. prov. / QPP)", extraRatePct: 14.5 },
      { id: "bc", name: "British Columbia (~8.5% eff. prov.)", extraRatePct: 8.5 },
      { id: "alberta", name: "Alberta (~10.0% flat prov.)", extraRatePct: 10.0 },
    ],
    notes: [
      "Includes Canada Federal Basic Personal Amount (~C$16,129) and progressive Federal brackets (15%–33%).",
      "Self-employed contractors pay both employer & employee portions of CPP/QPP (~11.9% up to the annual pensionable ceiling).",
      "Supports Ontario, Québec, British Columbia, and Alberta provincial tax estimates.",
    ],
  },
  {
    slug: "australia",
    name: "Australia",
    nameFr: "Australie",
    flag: "🇦🇺",
    currency: "A$",
    currencyCode: "AUD",
    defaultIncome: 110000,
    defaultExpenses: 12000,
    taxYearLabel: "2026–27 ATO Stage 3 Rates",
    headline: "Tax Calculator Australia & Pay Calculator — Take Home Pay (2026–27)",
    headlineFr: "Calculateur d'Impôts & Salaire Net Australie (AUD A$)",
    shortDesc:
      "Free Australia pay calculator and income tax calculator using 2026–27 ATO Stage 3 tax brackets, A$18,200 tax-free threshold, 2% Medicare Levy, and 12% Superannuation.",
    shortDescFr:
      "Calculez l'impôt sur le revenu australien (tranches Stage 3), le seuil exonéré de 18 200 A$, la taxe Medicare de 2% et la Superannuation (12%).",
    regions: [
      { id: "with-super", name: "Include Voluntary 12% Super Reserve", extraRatePct: 12 },
      { id: "no-super", name: "Exclude Voluntary Super (Tax Only)", extraRatePct: 0 },
    ],
    notes: [
      "Uses ATO Stage 3 resident brackets: 0% up to A$18,200, 16% (A$18,201–A$45,000), 30% (A$45,001–A$135,000), 37% (A$135,001–A$190,000), 45% over A$190,000.",
      "Includes standard 2% Medicare Levy on taxable income.",
      "Superannuation Guarantee is 12% from 1 July 2025 (applies to 2025–26 and 2026–27). Optional 12% reserve helps sole traders plan concessional contributions.",
    ],
  },
];

export function getGlobalCountry(slug: string): GlobalCountryConfig | undefined {
  return GLOBAL_COUNTRIES.find((c) => c.slug === slug.toLowerCase());
}
