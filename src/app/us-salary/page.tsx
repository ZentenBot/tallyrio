import type { Metadata } from "next";
import Link from "next/link";
import UsSalaryCalculator from "@/components/calculators/UsSalaryCalculator";
import AdSlot from "@/components/AdSlot";
import EditorialSection from "@/components/EditorialSection";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "US Salary After Tax Calculator (2026 Paycheck, 401k & 50 States)",
  description:
    "Calculate your 2026 US take-home salary after Federal income tax, 6.2% Social Security, 1.45% Medicare, state tax, 401(k), and health insurance across all 50 US states.",
  alternates: {
    canonical: "/us-salary",
    languages: {
      en: "/us-salary",
      fr: "/fr/salaire-us",
      es: "/es/salario-us",
    },
  },
};

export default function UsSalaryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        eyebrowEn="US W-2 Paycheck & Salary Suite"
        eyebrowFr="Salaire & Fiche de Paie USA (W-2)"
        eyebrowEs="Salario y Nómina USA (W-2)"
        titleEn="US Salary After Tax Calculator (2026)"
        titleFr="Calculateur de Salaire Net USA (2026)"
        titleEs="Calculadora de Salario Neto USA (2026)"
        descEn="Enter your annual, monthly, biweekly, or hourly salary to calculate exact take-home pay after Federal tax, FICA (Social Security & Medicare), state tax, 401(k) contributions, and health insurance."
        descFr="Entrez votre salaire annuel, mensuel, bimensuel ou horaire pour calculer votre revenu net après impôts fédéraux, FICA, impôt d'État, 401(k) et mutuelle santé."
        descEs="Ingresa tu salario anual, mensual, quincenal o por hora para calcular tu sueldo neto exacto después de impuestos federales, FICA, impuesto estatal, 401(k) y seguro médico."
      />

      <AdSlot slotId="us-salary-top" format="horizontal" />
      <UsSalaryCalculator />
      <AdSlot slotId="us-salary-mid" format="in-article" />

      <section className="sat-card my-8 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-[#2c3e50]">Popular 2026 US Salary After-Tax Breakdowns</h2>
          <Link href="/compare" className="text-xs font-bold text-[#1b809e] hover:text-[#f2690d]">
            State &amp; Tax Comparisons &rarr;
          </Link>
        </div>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          {[
            { href: "/us-salary/60000-after-tax-texas", label: "$60,000 in Texas" },
            { href: "/us-salary/65000-after-tax-california", label: "$65,000 in California" },
            { href: "/us-salary/75000-after-tax-florida", label: "$75,000 in Florida" },
            { href: "/us-salary/85000-after-tax-new-york", label: "$85,000 in New York" },
            { href: "/us-salary/100000-after-tax-california", label: "$100,000 in California" },
            { href: "/us-salary/100000-after-tax-texas", label: "$100,000 in Texas" },
            { href: "/us-salary/120000-after-tax-washington", label: "$120,000 in Washington" },
            { href: "/us-salary/150000-after-tax-new-york", label: "$150,000 in New York" },
            { href: "/compare/california-vs-texas-salary", label: "California vs Texas" },
            { href: "/compare/new-york-vs-florida-salary", label: "New York vs Florida" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded border border-[#dee2e6] bg-[#f3f7fb] px-2.5 py-1.5 font-semibold text-[#2c3e50] hover:border-[#1b809e] hover:text-[#1b809e]"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </section>

      <EditorialSection
        title="US Salary After Tax Calculator (2026)"
        urlPath="/us-salary"
        category="tax"
        methodology={[
          "Pre-tax 401(k) contributions (up to the 2026 $24,500 annual elective limit) and Section 125 health insurance premiums reduce your Federal and State taxable income.",
          "W-2 employees pay 6.2% Social Security tax (up to the 2026 $184,500 wage cap) and 1.45% Medicare tax (plus 0.9% Additional Medicare above $200k Single / $250k Married).",
          "Progressive 2026 Federal tax brackets apply after the 2026 Standard Deduction ($16,100 Single, $24,150 Head of Household, $32,200 Married Filing Jointly).",
          "Compare your net paycheck across all 50 US states instantly — including 0% state income tax states like Texas, Florida, Washington, and Nevada.",
        ]}
        workedExample={{
          heading: "Example: $85,000 W-2 Salary in California vs Texas",
          points: [
            "With 5% pre-tax 401(k) ($4,250/yr) and $150/mo health insurance, Federal taxable income drops significantly.",
            "FICA taxes (Social Security + Medicare) total roughly $6,365 per year in both states.",
            "Living in Texas instead of California saves over $5,500+ per year in state income tax on an $85,000 salary.",
          ],
        }}
        faqs={[
          {
            q: "How is a W-2 salary taxed differently from 1099 freelance income?",
            a: "W-2 employees pay only half of FICA taxes (7.65%) because their employer pays the other 7.65%. Self-employed 1099 contractors pay the full 15.3% Self-Employment tax, though they can deduct business expenses.",
          },
          {
            q: "Does contributing to a traditional 401(k) reduce my paycheck taxes?",
            a: "Yes. Traditional 401(k) contributions are deducted pre-tax for Federal and most State income taxes, lowering your tax bill today (though FICA still applies).",
          },
        ]}
      />
    </div>
  );
}
