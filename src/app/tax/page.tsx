import type { Metadata } from "next";
import Link from "next/link";
import TaxCalculator from "@/components/calculators/TaxCalculator";
import AdSlot from "@/components/AdSlot";
import EditorialSection from "@/components/EditorialSection";
import PageHeader from "@/components/PageHeader";
import { US_STATES } from "@/data/usStates";

export const metadata: Metadata = {
  title: "US 1099 Freelance Tax & Take-Home Pay Calculator (50 States)",
  description:
    "Calculate 2026 US self-employment tax (15.3%), federal income tax, QBI deduction, quarterly IRS payments, and compare take-home pay across all 50 US states.",
  alternates: {
    canonical: "/tax",
    languages: {
      en: "/tax",
      es: "/es/impuestos-usa",
    },
  },
};

export default function TaxPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        eyebrowEn="US Tax & Business Suite"
        eyebrowFr="Impôts & Entreprise USA"
        eyebrowEs="Impuestos y Negocios USA"
        titleEn="US 1099, Freelance & Business Tax Calculator"
        titleFr="Calculateur d'Impôts USA : Salarié (W-2), 1099 & LLC"
        titleEs="Calculadora de Impuestos USA: W-2, 1099 y LLC"
        descEn="Estimate Federal income tax, Self-Employment / FICA tax, state income tax, and quarterly IRS payments across all 50 US states."
        descFr="Estimez vos impôts fédéraux, FICA / travailleur indépendant, impôts d'État et acomptes trimestriels IRS dans les 50 États américains."
        descEs="Estima tus impuestos federales, Self-Employment / FICA, impuesto estatal y pagos trimestrales al IRS en los 50 estados de USA."
      />

      <AdSlot slotId="tax-top" format="horizontal" />
      <TaxCalculator initialStateSlug="california" />
      <AdSlot slotId="tax-mid" format="in-article" />

      {/* All 50 States Internal Link Directory */}
      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold text-slate-900">Browse All 50 US State 1099 Tax Calculators</h2>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-6">
          {US_STATES.map((st) => (
            <Link
              key={st.slug}
              href={`/tax/${st.slug}`}
              className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 hover:border-teal-300 hover:text-teal-800 transition"
            >
              {st.name} ({st.abbr})
            </Link>
          ))}
        </div>
      </section>

      <EditorialSection
        title="US 1099 Freelance Tax & Take-Home Pay Calculator"
        urlPath="/tax"
        category="tax"
        methodology={[
          "Net Business Profit is calculated as Gross 1099 Revenue minus deductible business expenses.",
          "Self-Employment (SE) Tax applies 15.3% (12.4% Social Security up to the wage cap + 2.9% Medicare) to 92.35% of Net Business Profit.",
          "Federal taxable income automatically applies the 50% SE tax deduction, Standard Deduction ($15,000 Single / $30,000 Married Filing Jointly), and the 20% Qualified Business Income (QBI) deduction.",
          "State tax is estimated using each state's typical effective/marginal bracket — including 0% income tax states like Texas, Florida, Washington, and Nevada.",
        ]}
        workedExample={{
          heading: "Worked Example: $110,000 Freelancer in California vs Texas",
          points: [
            "With $15,000 in deductible expenses, net business profit is $95,000.",
            "Self-Employment tax is roughly $13,423 (half of which reduces federal taxable income).",
            "In California, state income tax adds roughly $7,500+ per year compared to $0 state income tax in Texas.",
            "Dividing total annual tax by 4 gives your recommended quarterly IRS Form 1040-ES set-aside.",
          ],
        }}
        faqs={[
          {
            q: "How much should a 1099 freelancer set aside for taxes in the US?",
            a: "Most US freelancers set aside 25% to 35% of net profit depending on their state income tax rate and total bracket. Our calculator breaks down your exact quarterly payment.",
          },
          {
            q: "Which US states have 0% state income tax for freelancers?",
            a: "Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington, and Wyoming currently levy no broad state personal income tax on 1099 earnings.",
          },
          {
            q: "Does TallyRio upload my income or tax data to a server?",
            a: "No. Every calculation runs 100% locally in your browser using JavaScript. Zero financial numbers are ever transmitted or stored on external servers.",
          },
        ]}
      />
    </div>
  );
}
