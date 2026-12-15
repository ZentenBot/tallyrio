import type { Metadata } from "next";
import Link from "next/link";
import HourlyToSalaryCalculator from "@/components/calculators/HourlyToSalaryCalculator";
import AdSlot from "@/components/AdSlot";
import EditorialSection from "@/components/EditorialSection";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Hourly to Salary After Tax Calculator (2026) — Convert Hourly Pay to Annual Net",
  description:
    "Convert any hourly wage ($20, $25, $30, $35, $50/hr) into annual, monthly, and bi-weekly take-home pay across all 50 US states—including 1.5x overtime, Federal tax, and FICA.",
  alternates: { canonical: "/hourly-to-salary" },
};

export default function HourlyToSalaryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        eyebrowEn="US Wage & Overtime Converter"
        eyebrowFr="Convertisseur Horaire en Salaire Net"
        eyebrowEs="Conversor de Pago por Hora a Salario Neto"
        titleEn="Hourly to Salary After Tax Calculator (2026)"
        titleFr="Calculateur Salaire Horaire en Net Annuel (2026)"
        titleEs="Calculadora de Sueldo por Hora a Salario Neto USA (2026)"
        descEn="Enter your hourly rate, regular hours, and 1.5x overtime to see exact gross and after-tax annual, monthly, and bi-weekly pay across all 50 US states."
        descFr="Entrez votre taux horaire et vos heures supplémentaires pour calculer votre revenu brut et net annuel, mensuel et bimensuel dans les 50 États US."
        descEs="Ingresa tu pago por hora y horas extra (1.5x) para ver tu salario bruto y neto anual, mensual y quincenal en los 50 estados de USA."
      />

      <AdSlot slotId="hourly-top" format="horizontal" />
      <HourlyToSalaryCalculator />
      <AdSlot slotId="hourly-mid" format="in-article" />

      <section className="my-8 rounded-xl border border-[#dee2e6] bg-white p-5">
        <h2 className="text-base font-bold text-[#2c3e50]">Popular US Hourly-to-Annual Salary Breakdowns (2026)</h2>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          {[15, 20, 25, 30, 35, 40].map((rate) => (
            <Link
              key={rate}
              href={`/hourly-to-salary/${rate}-an-hour`}
              className="rounded border border-[#1b809e]/40 bg-[#f3f9fb] px-3 py-1.5 font-bold text-[#1b809e] hover:bg-[#1b809e] hover:text-white transition"
            >
              ${rate} an hour is how much a year?
            </Link>
          ))}
        </div>
      </section>

      <EditorialSection
        title="Hourly to Salary After Tax Calculator (2026)"
        urlPath="/hourly-to-salary"
        category="tax"
        methodology={[
          "Full-time annual gross pay multiplies your hourly rate by Hours/Week × Paid Weeks/Year (standard full-time = 2,080 hours).",
          "Overtime hours are calculated at 1.5× your base hourly rate under standard FLSA rules.",
          "Applies 2026 Federal income tax brackets, 7.65% FICA (6.2% Social Security + 1.45% Medicare), and your selected US state tax rate.",
        ]}
        workedExample={{
          heading: "Quick Rule of Thumb: Hourly to Annual Gross",
          points: [
            "Multiply any hourly wage by 2,080 (or roughly double it and add three zeros): $25/hr = $52,000/yr; $35/hr = $72,800/yr; $50/hr = $104,000/yr.",
            "After Federal + FICA + state tax, most US workers take home roughly 72% to 82% of their gross hourly rate depending on state.",
          ],
        }}
        faqs={[
          {
            q: "How much is $30 an hour annually after tax?",
            a: "At 40 hours/week (52 weeks), $30/hour equals $62,400 gross per year. In a 0% state tax state like Texas or Florida under 2026 IRS rates ($16,100 standard deduction), a single filer keeps roughly $52,309/year ($4,359/month or $2,012 bi-weekly).",
          },
          {
            q: "How much is $25 an hour per month after tax?",
            a: "$25/hour is $52,000 gross per year ($4,333/month gross). After 2026 Federal and FICA taxes in a no-tax state like Texas, take-home pay is roughly $43,953/year ($3,663/month or $1,690 bi-weekly).",
          },
        ]}
      />
    </div>
  );
}
