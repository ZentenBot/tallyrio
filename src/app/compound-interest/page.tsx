import type { Metadata } from "next";
import CompoundInterestCalculator from "@/components/calculators/CompoundInterestCalculator";
import AdSlot from "@/components/AdSlot";
import EditorialSection from "@/components/EditorialSection";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "401(k) & Compound Interest Calculator (2026) — Employer Match & Inflation Adjusted",
  description:
    "Project your 401(k), Roth IRA, or index fund growth with monthly contributions, employer match, compound interest milestones, inflation-adjusted real value, and 4% retirement income.",
  alternates: { canonical: "/compound-interest" },
};

export default function CompoundInterestPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        eyebrowEn="Retirement & Wealth Planning"
        eyebrowFr="Épargne & Intérêts Composés"
        eyebrowEs="Retiro 401(k) e Interés Compuesto"
        titleEn="401(k) & Compound Interest Calculator (2026)"
        titleFr="Calculateur d'Intérêts Composés & Retraite (2026)"
        titleEs="Calculadora de 401(k) e Interés Compuesto (2026)"
        descEn="Model long-term portfolio growth with monthly contributions, employer 401(k) match, inflation adjustment, and sustainable 4% retirement withdrawals."
        descFr="Simulez la croissance de votre épargne avec versements mensuels, abondement employeur et pouvoir d'achat ajusté à l'inflation."
        descEs="Proyecta el crecimiento de tu 401(k) o inversiones con aportes mensuales, aporte del empleador y ajuste por inflación."
      />

      <AdSlot slotId="compound-top" format="horizontal" />
      <CompoundInterestCalculator />
      <AdSlot slotId="compound-mid" format="in-article" />

      <EditorialSection
        title="401(k) & Compound Interest Calculator (2026)"
        urlPath="/compound-interest"
        category="tax"
        methodology={[
          "Compounds monthly using your annual expected return rate (historical US S&P 500 nominal average is ~8%–10%; inflation-adjusted real return is ~6%–7%).",
          "Separates your out-of-pocket deposits, free employer 401(k) match, and pure compound growth so you can see when compounding overtakes contributions.",
          "Adjusts final portfolio value by your chosen inflation rate to show real purchasing power in today's dollars.",
        ]}
        workedExample={{
          heading: "Why Starting 5 Years Earlier Beats Contributing More Later",
          points: [
            "Starting with $10,000 and investing $750/month + $250/month employer match at 8% for 20 years grows to roughly $638,000—with over 60% of the final balance coming from pure compound interest.",
            "Extending the exact same plan to 25 years pushes the balance past $1,000,000 without increasing your monthly deposit.",
          ],
        }}
        faqs={[
          {
            q: "What is the 2026 401(k) contribution limit?",
            a: "For 2026, employees can contribute up to $24,500 in elective deferrals (plus catch-up contributions for age 50+), and employer matching contributions sit on top of your personal limit.",
          },
          {
            q: "What is the 4% rule for retirement withdrawals?",
            a: "The 4% rule estimates that withdrawing 4% of your portfolio in year one (adjusted for inflation thereafter) has historically lasted 30+ years—so a $1,000,000 portfolio supports roughly $40,000/year ($3,333/month).",
          },
        ]}
      />
    </div>
  );
}
