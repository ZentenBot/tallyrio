import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { US_STATES } from "@/data/usStates";
import {
  US_SALARY_TIERS,
  TOP_US_STATE_SLUGS,
  STATE_CONTEXT,
  buildUsSalarySlug,
  parseUsSalarySlug,
  getAllUsSalarySlugs,
  calculateUsSalaryStatic,
  getUsSalaryRealityNote,
} from "@/data/salaryPages";
import UsSalaryCalculator from "@/components/calculators/UsSalaryCalculator";
import AdSlot from "@/components/AdSlot";

export function generateStaticParams() {
  return getAllUsSalarySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const parsed = parseUsSalarySlug(slug);
  if (!parsed) return { title: "Salary Breakdown Not Found" };

  const { amount, state } = parsed;
  const calc = calculateUsSalaryStatic(amount, state);
  const fmtGross = `$${amount.toLocaleString("en-US")}`;
  const fmtNet = `$${Math.round(calc.netAnnual).toLocaleString("en-US")}`;
  const fmtMo = `$${Math.round(calc.netMonthly).toLocaleString("en-US")}`;

  return {
    title: `${fmtGross} After Tax in ${state.name} (2026) — ${fmtMo}/Month Take-Home Pay`,
    description: `Making ${fmtGross} a year in ${state.name} leaves you with ${fmtNet}/year (${fmtMo}/month or $${Math.round(calc.netBiweekly).toLocaleString("en-US")} bi-weekly) after Federal, FICA, and ${state.name} taxes. See the full 2026 paycheck breakdown.`,
    alternates: {
      canonical: `/us-salary/${slug}`,
    },
  };
}

const fmtUsd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

export default async function UsSalaryProgrammaticPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const parsed = parseUsSalarySlug(slug);
  if (!parsed) notFound();

  const { amount, state } = parsed;
  const calc = calculateUsSalaryStatic(amount, state);
  const ctx = STATE_CONTEXT[state.slug];
  const compareState = US_STATES.find((s) => s.slug === ctx.relocationCompareSlug) || US_STATES[0];
  const compareCalc = calculateUsSalaryStatic(amount, compareState);
  const diffVsCompare = Math.round(calc.netAnnual - compareCalc.netAnnual);

  const fmtGross = fmtUsd(amount);
  const realityNote = getUsSalaryRealityNote(amount, state.name, calc.netMonthly);

  const faqs = [
    {
      q: `How much is ${fmtGross} a year after tax in ${state.name} in 2026?`,
      a: `For a single W-2 filer in ${state.name} taking the 2026 $16,100 standard deduction, ${fmtGross} gross leaves approximately ${fmtUsd(calc.netAnnual)} per year after taxes. That works out to ${fmtUsd(calc.netMonthly)} per month, ${fmtUsd(calc.netBiweekly)} every two weeks, or $${calc.netHourly.toFixed(2)} per hour.`,
    },
    {
      q: `What is the effective tax rate on ${fmtGross} in ${state.name}?`,
      a: `Your combined effective tax rate is ${calc.effectiveRate.toFixed(1)}% (${fmtUsd(calc.totalTax)} total taxes: ${fmtUsd(calc.federalTax)} federal income tax, ${fmtUsd(calc.ssTax + calc.medicareTax)} FICA, and ${fmtUsd(calc.stateTax)} ${state.name} state tax). Your top federal marginal bracket is ${calc.marginalFederalRate}%.`,
    },
    {
      q: `How much does a 5% 401(k) contribution save on a ${fmtGross} salary in ${state.name}?`,
      a: `Putting 5% (${fmtUsd(amount * 0.05)}/year) into a traditional pre-tax 401(k) lowers your taxable income and trims roughly ${fmtUsd(calc.k401TaxSavings5Pct)} off your annual income tax bill.`,
    },
    {
      q: `How does ${fmtGross} in ${state.name} compare to ${compareState.name}?`,
      a:
        diffVsCompare >= 0
          ? `On ${fmtGross} gross, you keep about ${fmtUsd(Math.abs(diffVsCompare))} more per year in ${state.name} than in ${compareState.name} (${fmtUsd(Math.abs(diffVsCompare) / 12)}/month difference).`
          : `On ${fmtGross} gross, you would keep about ${fmtUsd(Math.abs(diffVsCompare))} more per year in ${compareState.name} than in ${state.name} (${fmtUsd(Math.abs(diffVsCompare) / 12)}/month difference) due to state income tax rates.`,
    },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Breadcrumbs */}
      <nav className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[#5a6272]">
        <Link href="/" className="hover:text-[#1b809e]">Home</Link>
        <span>/</span>
        <Link href="/us-salary" className="hover:text-[#1b809e]">US Salary Calculator</Link>
        <span>/</span>
        <span className="font-semibold text-[#2c3e50]">{fmtGross} in {state.name}</span>
      </nav>

      {/* Direct Human Answer Hero */}
      <header className="sat-card mb-6 p-6">
        <span className="text-xs font-bold uppercase tracking-wider text-[#1b809e]">
          2026 Paycheck Breakdown &middot; {state.name} ({state.abbr})
        </span>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#2c3e50] sm:text-3xl">
          {fmtGross} After Tax in {state.name} (2026)
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#2c3e50] sm:text-base">
          If you earn <strong>{fmtGross}</strong> a year in {state.name}, your estimated take-home pay is{" "}
          <strong className="text-[#1b809e]">{fmtUsd(calc.netAnnual)}/year</strong> — or{" "}
          <strong className="text-[#1b809e]">{fmtUsd(calc.netMonthly)}/month</strong> ({fmtUsd(calc.netBiweekly)}{" "}
          bi-weekly) as a single W-2 filer. Total taxes come to <strong>{fmtUsd(calc.totalTax)}</strong>, giving you
          an effective tax rate of <strong>{calc.effectiveRate.toFixed(1)}%</strong>.
        </p>

        {/* 4 Key Paycheck Metric Tiles */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] p-3.5">
            <p className="text-[11px] font-bold uppercase text-[#5a6272]">Monthly Net</p>
            <p className="mt-1 text-xl font-bold text-[#1b809e]">{fmtUsd(calc.netMonthly)}</p>
            <p className="text-[11px] text-[#5a6272]">Per month in bank</p>
          </div>
          <div className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] p-3.5">
            <p className="text-[11px] font-bold uppercase text-[#5a6272]">Bi-Weekly Net</p>
            <p className="mt-1 text-xl font-bold text-[#2c3e50]">{fmtUsd(calc.netBiweekly)}</p>
            <p className="text-[11px] text-[#5a6272]">26 paychecks / year</p>
          </div>
          <div className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] p-3.5">
            <p className="text-[11px] font-bold uppercase text-[#5a6272]">Hourly Net</p>
            <p className="mt-1 text-xl font-bold text-[#2c3e50]">${calc.netHourly.toFixed(2)}/hr</p>
            <p className="text-[11px] text-[#5a6272]">Based on 40 hrs/wk</p>
          </div>
          <div className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] p-3.5">
            <p className="text-[11px] font-bold uppercase text-[#5a6272]">Total Tax</p>
            <p className="mt-1 text-xl font-bold text-[#f2690d]">{fmtUsd(calc.totalTax)}</p>
            <p className="text-[11px] text-[#5a6272]">{calc.effectiveRate.toFixed(1)}% effective rate</p>
          </div>
        </div>
      </header>

      <AdSlot slotId="prog-us-top" format="horizontal" />

      {/* Exact Breakdown Table + Human Context */}
      <div className="mb-8 grid gap-6 lg:grid-cols-12">
        <section className="sat-card p-6 lg:col-span-7">
          <h2 className="text-lg font-bold text-[#2c3e50]">
            Where Your {fmtGross} Paycheck Goes in {state.name}
          </h2>
          <p className="mt-1 text-xs text-[#5a6272]">
            Single filer, 2026 IRS brackets ($16,100 standard deduction), no pre-tax 401(k) or health premiums yet.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#dee2e6] text-[11px] uppercase text-[#5a6272]">
                  <th className="py-2">Line Item</th>
                  <th className="py-2 text-right">Annual</th>
                  <th className="py-2 text-right">Monthly</th>
                  <th className="py-2 text-right">Bi-Weekly</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eff3f7]">
                <tr className="font-semibold text-[#2c3e50]">
                  <td className="py-2.5">Gross Salary</td>
                  <td className="py-2.5 text-right">{fmtUsd(amount)}</td>
                  <td className="py-2.5 text-right">{fmtUsd(amount / 12)}</td>
                  <td className="py-2.5 text-right">{fmtUsd(amount / 26)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-[#5a6272]">Federal Income Tax ({calc.marginalFederalRate}% top bracket)</td>
                  <td className="py-2.5 text-right text-[#d9480f]">-{fmtUsd(calc.federalTax)}</td>
                  <td className="py-2.5 text-right text-[#5a6272]">-{fmtUsd(calc.federalTax / 12)}</td>
                  <td className="py-2.5 text-right text-[#5a6272]">-{fmtUsd(calc.federalTax / 26)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-[#5a6272]">Social Security (6.2%)</td>
                  <td className="py-2.5 text-right text-[#d9480f]">-{fmtUsd(calc.ssTax)}</td>
                  <td className="py-2.5 text-right text-[#5a6272]">-{fmtUsd(calc.ssTax / 12)}</td>
                  <td className="py-2.5 text-right text-[#5a6272]">-{fmtUsd(calc.ssTax / 26)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-[#5a6272]">Medicare (1.45%)</td>
                  <td className="py-2.5 text-right text-[#d9480f]">-{fmtUsd(calc.medicareTax)}</td>
                  <td className="py-2.5 text-right text-[#5a6272]">-{fmtUsd(calc.medicareTax / 12)}</td>
                  <td className="py-2.5 text-right text-[#5a6272]">-{fmtUsd(calc.medicareTax / 26)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-[#5a6272]">
                    {state.name} State Tax ({state.hasNoIncomeTax ? "0%" : `~${state.stateIncomeTaxRate}%`})
                  </td>
                  <td className="py-2.5 text-right text-[#d9480f]">
                    {calc.stateTax === 0 ? "$0" : `-${fmtUsd(calc.stateTax)}`}
                  </td>
                  <td className="py-2.5 text-right text-[#5a6272]">
                    {calc.stateTax === 0 ? "$0" : `-${fmtUsd(calc.stateTax / 12)}`}
                  </td>
                  <td className="py-2.5 text-right text-[#5a6272]">
                    {calc.stateTax === 0 ? "$0" : `-${fmtUsd(calc.stateTax / 26)}`}
                  </td>
                </tr>
                <tr className="bg-[#eaf4fa]/60 font-bold text-[#1b809e]">
                  <td className="py-3 pl-2">Estimated Take-Home Pay</td>
                  <td className="py-3 text-right">{fmtUsd(calc.netAnnual)}</td>
                  <td className="py-3 text-right">{fmtUsd(calc.netMonthly)}</td>
                  <td className="py-3 pr-2 text-right">{fmtUsd(calc.netBiweekly)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <aside className="sat-card flex flex-col justify-between p-6 lg:col-span-5">
          <div>
            <h2 className="text-lg font-bold text-[#2c3e50]">
              What {fmtGross} Actually Feels Like in {state.name}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5a6272]">{realityNote}</p>
            <p className="mt-3 text-sm leading-relaxed text-[#5a6272]">{ctx.taxNote}</p>

            <div className="mt-4 space-y-2 rounded-lg border border-[#dee2e6] bg-[#f8fafc] p-4 text-xs text-[#2c3e50]">
              <p>
                <strong>Major metros:</strong> {ctx.majorCities}
              </p>
              <p>
                <strong>Typical 1-BR rent:</strong> {ctx.rent1BrRange}
              </p>
              <p>
                <strong>Married Filing Jointly (1 income):</strong> {fmtUsd(calc.marriedNetAnnual)}/yr net (
                +{fmtUsd(calc.marriedNetAnnual - calc.netAnnual)} more than single)
              </p>
              <p>
                <strong>vs {compareState.name}:</strong>{" "}
                {diffVsCompare >= 0
                  ? `${state.name} saves you ${fmtUsd(diffVsCompare)}/yr`
                  : `${compareState.name} would save you ${fmtUsd(Math.abs(diffVsCompare))}/yr`}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 pt-3 border-t border-[#eff3f7]">
            <Link
              href="/compare/california-vs-texas-salary"
              className="rounded bg-[#eff3f7] px-3 py-1.5 text-xs font-bold text-[#1b809e] hover:bg-[#eaf4fa]"
            >
              CA vs TX Comparison &rarr;
            </Link>
            <Link
              href="/compare/w2-vs-1099-tax"
              className="rounded bg-[#eff3f7] px-3 py-1.5 text-xs font-bold text-[#1b809e] hover:bg-[#eaf4fa]"
            >
              W-2 vs 1099 Tax &rarr;
            </Link>
          </div>
        </aside>
      </div>

      {/* Live Interactive Calculator Pre-loaded */}
      <section className="mb-8">
        <div className="mb-3">
          <h2 className="text-lg font-bold text-[#2c3e50]">
            Customize Your {fmtGross} {state.name} Paycheck (Add 401k, Bonus, Health Insurance)
          </h2>
          <p className="text-xs text-[#5a6272]">
            Pre-loaded with {fmtGross} in {state.name}. Change filing status, 401(k) %, or health premiums below — updates live in your browser.
          </p>
        </div>
        <UsSalaryCalculator initialSalary={amount} initialStateSlug={state.slug} />
      </section>

      <AdSlot slotId="prog-us-mid" format="in-article" />

      {/* FAQs */}
      <section className="sat-card mb-8 p-6">
        <h2 className="text-lg font-bold text-[#2c3e50]">
          Common Questions About {fmtGross} in {state.name}
        </h2>
        <div className="mt-4 space-y-4">
          {faqs.map((f) => (
            <div key={f.q} className="border-b border-[#eff3f7] pb-3 last:border-b-0 last:pb-0">
              <h3 className="text-sm font-bold text-[#2c3e50]">{f.q}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5a6272]">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Internal Linking Web: Other Salaries in Same State + Same Salary in Other States */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="sat-card p-5">
          <h2 className="text-sm font-bold text-[#2c3e50]">Other Salaries in {state.name}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {US_SALARY_TIERS.filter((t) => t !== amount).map((tier) => (
              <Link
                key={tier}
                href={`/us-salary/${buildUsSalarySlug(tier, state.slug)}`}
                className="rounded border border-[#dee2e6] bg-[#f3f7fb] px-2.5 py-1.5 text-xs font-semibold text-[#2c3e50] hover:border-[#1b809e] hover:text-[#1b809e]"
              >
                {fmtUsd(tier)} in {state.abbr}
              </Link>
            ))}
          </div>
        </section>

        <section className="sat-card p-5">
          <h2 className="text-sm font-bold text-[#2c3e50]">{fmtGross} After Tax in Other States</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {TOP_US_STATE_SLUGS.filter((s) => s !== state.slug).map((sSlug) => {
              const st = US_STATES.find((u) => u.slug === sSlug);
              if (!st) return null;
              return (
                <Link
                  key={sSlug}
                  href={`/us-salary/${buildUsSalarySlug(amount, sSlug)}`}
                  className="rounded border border-[#dee2e6] bg-[#f3f7fb] px-2.5 py-1.5 text-xs font-semibold text-[#2c3e50] hover:border-[#1b809e] hover:text-[#1b809e]"
                >
                  {fmtGross} in {st.name}
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
