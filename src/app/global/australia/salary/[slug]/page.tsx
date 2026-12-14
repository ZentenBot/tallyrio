import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGlobalCountry } from "@/data/globalCountries";
import { SYDNEY_SALARY_TIERS, calculateSydneySalary } from "@/data/salaryPages";
import GlobalTaxCalculator from "@/components/calculators/GlobalTaxCalculator";
import AdSlot from "@/components/AdSlot";

function parseSydneySlug(slug: string): number | null {
  const m = slug.match(/^(\d+)-sydney$/);
  if (!m) return null;
  const amt = Number(m[1]);
  return SYDNEY_SALARY_TIERS.includes(amt as (typeof SYDNEY_SALARY_TIERS)[number]) ? amt : null;
}

export function generateStaticParams() {
  return SYDNEY_SALARY_TIERS.map((amt) => ({ slug: `${amt}-sydney` }));
}

const fmtAud = (n: number) => `A$${Math.round(n).toLocaleString("en-US")}`;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const amount = parseSydneySlug(slug);
  if (!amount) return { title: "Sydney Salary Not Found" };

  const calc = calculateSydneySalary(amount);
  return {
    title: `${fmtAud(amount)} After Tax in Sydney, Australia (2026–27 ATO Stage 3 + Super)`,
    description: `Earning ${fmtAud(amount)} in Sydney leaves ${fmtAud(calc.netAnnual)}/year (${fmtAud(calc.netFortnightly)} fortnightly or ${fmtAud(calc.netMonthly)}/month) after ATO Stage 3 tax and 2% Medicare Levy, plus ${fmtAud(calc.employerSuper)} employer Super.`,
    alternates: {
      canonical: `/global/australia/salary/${slug}`,
    },
  };
}

export default async function SydneySalaryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const amount = parseSydneySlug(slug);
  const australia = getGlobalCountry("australia");
  if (!amount || !australia) notFound();

  const calc = calculateSydneySalary(amount);
  const fmtGross = fmtAud(amount);

  const sydneyReality =
    amount <= 85000
      ? `At ${fmtGross} (${fmtAud(calc.netFortnightly)}/fortnight net), most Sydney renters share a 2-bedroom flat in the Inner West, Parramatta, or North Shore to keep rent under A$450–A$550/week while building savings.`
      : amount <= 120000
      ? `${fmtGross} sits right in the core Sydney corporate and mid-level tech band (${fmtAud(calc.netFortnightly)}/fortnight net). You can comfortably afford a solo 1-bedroom apartment around A$650–A$780/week in suburbs with strong rail links while receiving ${fmtAud(calc.employerSuper)}/year into Super.`
      : `Earning ${fmtGross} places you well above the NSW full-time median, bringing home ${fmtAud(calc.netFortnightly)} every fortnight plus ${fmtAud(calc.employerSuper)} in employer Superannuation. Salary-sacrificing into Super (up to the A$30,000 concessional cap) cuts your ${calc.marginalRate}% marginal tax bill significantly.`;

  const faqs = [
    {
      q: `How much is ${fmtGross} after tax per fortnight in Sydney (2026–27)?`,
      a: `Under ATO Stage 3 tax brackets plus the 2% Medicare Levy, ${fmtGross} gross leaves ${fmtAud(calc.netFortnightly)} per fortnight (${fmtAud(calc.netMonthly)}/month or ${fmtAud(calc.netAnnual)}/year).`,
    },
    {
      q: `Is Superannuation included in ${fmtGross} or paid on top?`,
      a: `Standard Australian PAYG offers quote base salary "+ Super", meaning your employer pays 12% (${fmtAud(calc.employerSuper)}/year, effective from 1 July 2025) on top for a ${fmtAud(calc.totalPackage)} total package. If your contract says "package inclusive of Super", divide by 1.12 to get your taxable base.`,
    },
    {
      q: `What if I have a HECS-HELP student loan on ${fmtGross}?`,
      a: `HECS-HELP repayments are withheld automatically by your employer alongside PAYG tax once your repayment income passes the annual ATO threshold, reducing your fortnightly net pay slightly until the balance is cleared.`,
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

      <nav className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[#5a6272]">
        <Link href="/" className="hover:text-[#1b809e]">Home</Link>
        <span>/</span>
        <Link href="/global/australia" className="hover:text-[#1b809e]">Australia Tax Calculator</Link>
        <span>/</span>
        <span className="font-semibold text-[#2c3e50]">{fmtGross} Sydney</span>
      </nav>

      <header className="sat-card mb-6 p-6">
        <span className="text-xs font-bold uppercase tracking-wider text-[#1b809e]">
          🇦🇺 Sydney / NSW &middot; 2026–27 ATO Stage 3 Tax Breakdown
        </span>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#2c3e50] sm:text-3xl">
          {fmtGross} After Tax in Sydney, Australia (2026–27)
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#2c3e50] sm:text-base">
          On a <strong>{fmtGross}</strong> base salary (+ Super) in Sydney, you take home{" "}
          <strong className="text-[#1b809e]">{fmtAud(calc.netAnnual)}/year</strong> — which works out to{" "}
          <strong className="text-[#1b809e]">{fmtAud(calc.netFortnightly)} fortnightly</strong> or{" "}
          <strong>{fmtAud(calc.netMonthly)}/month</strong> after ATO Stage 3 income tax and the 2% Medicare Levy. Your
          employer also contributes <strong>{fmtAud(calc.employerSuper)}/year</strong> (12%) into your Super fund.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] p-3.5">
            <p className="text-[11px] font-bold uppercase text-[#5a6272]">Fortnightly Net</p>
            <p className="mt-1 text-xl font-bold text-[#1b809e]">{fmtAud(calc.netFortnightly)}</p>
            <p className="text-[11px] text-[#5a6272]">26 pays / year</p>
          </div>
          <div className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] p-3.5">
            <p className="text-[11px] font-bold uppercase text-[#5a6272]">Monthly Net</p>
            <p className="mt-1 text-xl font-bold text-[#2c3e50]">{fmtAud(calc.netMonthly)}</p>
            <p className="text-[11px] text-[#5a6272]">12 pays / year</p>
          </div>
          <div className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] p-3.5">
            <p className="text-[11px] font-bold uppercase text-[#5a6272]">Employer Super</p>
            <p className="mt-1 text-xl font-bold text-[#2c3e50]">{fmtAud(calc.employerSuper)}</p>
            <p className="text-[11px] text-[#5a6272]">12% paid on top</p>
          </div>
          <div className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] p-3.5">
            <p className="text-[11px] font-bold uppercase text-[#5a6272]">Total ATO Tax</p>
            <p className="mt-1 text-xl font-bold text-[#f2690d]">{fmtAud(calc.totalTax)}</p>
            <p className="text-[11px] text-[#5a6272]">{calc.effectiveRate.toFixed(1)}% effective</p>
          </div>
        </div>
      </header>

      <AdSlot slotId="prog-au-top" format="horizontal" />

      <div className="mb-8 grid gap-6 lg:grid-cols-12">
        <section className="sat-card p-6 lg:col-span-7">
          <h2 className="text-lg font-bold text-[#2c3e50]">ATO Stage 3 Pay Breakdown ({fmtGross})</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#dee2e6] text-[11px] uppercase text-[#5a6272]">
                  <th className="py-2">Component</th>
                  <th className="py-2 text-right">Annual</th>
                  <th className="py-2 text-right">Monthly</th>
                  <th className="py-2 text-right">Fortnightly</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eff3f7]">
                <tr className="font-semibold text-[#2c3e50]">
                  <td className="py-2.5">Gross Base Salary</td>
                  <td className="py-2.5 text-right">{fmtAud(amount)}</td>
                  <td className="py-2.5 text-right">{fmtAud(amount / 12)}</td>
                  <td className="py-2.5 text-right">{fmtAud(amount / 26)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-[#5a6272]">ATO Income Tax ({calc.marginalRate}% top bracket)</td>
                  <td className="py-2.5 text-right text-[#d9480f]">-{fmtAud(calc.incomeTax)}</td>
                  <td className="py-2.5 text-right text-[#5a6272]">-{fmtAud(calc.incomeTax / 12)}</td>
                  <td className="py-2.5 text-right text-[#5a6272]">-{fmtAud(calc.incomeTax / 26)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-[#5a6272]">Medicare Levy (2%)</td>
                  <td className="py-2.5 text-right text-[#d9480f]">-{fmtAud(calc.medicareLevy)}</td>
                  <td className="py-2.5 text-right text-[#5a6272]">-{fmtAud(calc.medicareLevy / 12)}</td>
                  <td className="py-2.5 text-right text-[#5a6272]">-{fmtAud(calc.medicareLevy / 26)}</td>
                </tr>
                <tr className="bg-[#eaf4fa]/60 font-bold text-[#1b809e]">
                  <td className="py-3 pl-2">Net Take-Home Pay</td>
                  <td className="py-3 text-right">{fmtAud(calc.netAnnual)}</td>
                  <td className="py-3 text-right">{fmtAud(calc.netMonthly)}</td>
                  <td className="py-3 pr-2 text-right">{fmtAud(calc.netFortnightly)}</td>
                </tr>
                <tr className="text-[#2c3e50]">
                  <td className="py-2.5">+ Employer Superannuation (12%)</td>
                  <td className="py-2.5 text-right font-semibold">{fmtAud(calc.employerSuper)}</td>
                  <td className="py-2.5 text-right text-[#5a6272]">{fmtAud(calc.employerSuper / 12)}</td>
                  <td className="py-2.5 text-right text-[#5a6272]">{fmtAud(calc.employerSuper / 26)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <aside className="sat-card p-6 lg:col-span-5">
          <h2 className="text-lg font-bold text-[#2c3e50]">Living on {fmtGross} in Sydney</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#5a6272]">{sydneyReality}</p>
          <p className="mt-3 text-xs leading-relaxed text-[#5a6272]">
            Australia has a single national ATO income tax schedule, so your PAYG take-home pay is identical in Sydney,
            Melbourne, Brisbane, and Perth—the real difference is weekly rent and commute costs.
          </p>
        </aside>
      </div>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-bold text-[#2c3e50]">
          Interactive Australia PAYG / ABN Calculator (Pre-loaded with {fmtGross})
        </h2>
        <GlobalTaxCalculator country={australia} initialGross={amount} initialRegionId="no-super" />
      </section>

      <section className="sat-card mb-8 p-6">
        <h2 className="text-lg font-bold text-[#2c3e50]">Sydney Salary FAQs</h2>
        <div className="mt-4 space-y-4">
          {faqs.map((f) => (
            <div key={f.q} className="border-b border-[#eff3f7] pb-3 last:border-b-0 last:pb-0">
              <h3 className="text-sm font-bold text-[#2c3e50]">{f.q}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5a6272]">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="sat-card p-5">
        <h2 className="text-sm font-bold text-[#2c3e50]">Other Sydney Salary Breakdowns</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {SYDNEY_SALARY_TIERS.filter((t) => t !== amount).map((tier) => (
            <Link
              key={tier}
              href={`/global/australia/salary/${tier}-sydney`}
              className="rounded border border-[#dee2e6] bg-[#f3f7fb] px-3 py-1.5 text-xs font-semibold text-[#2c3e50] hover:border-[#1b809e] hover:text-[#1b809e]"
            >
              {fmtAud(tier)} in Sydney
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
