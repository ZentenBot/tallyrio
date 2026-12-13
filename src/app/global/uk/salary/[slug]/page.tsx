import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGlobalCountry } from "@/data/globalCountries";
import { LONDON_SALARY_TIERS, calculateLondonSalary } from "@/data/salaryPages";
import GlobalTaxCalculator from "@/components/calculators/GlobalTaxCalculator";
import AdSlot from "@/components/AdSlot";

function parseLondonSlug(slug: string): number | null {
  const m = slug.match(/^(\d+)-london$/);
  if (!m) return null;
  const amt = Number(m[1]);
  return LONDON_SALARY_TIERS.includes(amt as (typeof LONDON_SALARY_TIERS)[number]) ? amt : null;
}

export function generateStaticParams() {
  return LONDON_SALARY_TIERS.map((amt) => ({ slug: `${amt}-london` }));
}

const fmtGbp = (n: number) => `£${Math.round(n).toLocaleString("en-US")}`;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const amount = parseLondonSlug(slug);
  if (!amount) return { title: "UK Salary Not Found" };

  const calc = calculateLondonSalary(amount);
  return {
    title: `${fmtGbp(amount)} After Tax UK (London, 2026/27 HMRC) — ${fmtGbp(calc.netMonthly)}/Month Take-Home`,
    description: `Earning ${fmtGbp(amount)} in London/UK leaves ${fmtGbp(calc.netAnnual)}/year (${fmtGbp(calc.netMonthly)}/month or ${fmtGbp(calc.netWeekly)}/week) after 2026/27 HMRC Income Tax and Class 1 National Insurance.`,
    alternates: {
      canonical: `/global/uk/salary/${slug}`,
    },
  };
}

export default async function LondonSalaryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const amount = parseLondonSlug(slug);
  const uk = getGlobalCountry("uk");
  if (!amount || !uk) notFound();

  const calc = calculateLondonSalary(amount);
  const fmtGross = fmtGbp(amount);

  const londonReality =
    amount <= 45000
      ? `At ${fmtGross} (${fmtGbp(calc.netMonthly)}/month net), your entire salary stays in the 20% Basic Rate band. In London, most professionals at this level flat-share in Zones 2–3 (£900–£1,200/mo) so commuting via TfL and saving into a Lifetime ISA stay manageable.`
      : amount <= 80000
      ? `Earning ${fmtGross} brings home ${fmtGbp(calc.netMonthly)}/month. Dollars above £50,270 cross into the 40% Higher Rate income tax band (while Class 1 NI drops from 8% to 2%), making workplace pension salary sacrifice one of the cleanest ways to keep more of every raise.`
      : amount === 100000
      ? `At £100,000 (${fmtGbp(calc.netMonthly)}/month net), you sit right on the edge of the UK's notorious 60% marginal tax trap: every £2 earned above £100,000 removes £1 of your £12,570 Personal Allowance. Any bonus or pay rise above £100k is often routed straight into a SIPP or workplace pension to avoid the 60% effective bite.`
      : `At ${fmtGross} (${fmtGbp(calc.netMonthly)}/month net), your £12,570 Personal Allowance has tapered down to ${fmtGbp(calc.personalAllowance)}. Salary-sacrificing £25,000 into your pension can restore your full Personal Allowance and save up to 60% effective tax on the £100k–£125,140 slice.`;

  const faqs = [
    {
      q: `How much is ${fmtGross} a year after tax in the UK (2026/27)?`,
      a: `On a standard 1257L PAYE tax code in England, Wales, or Northern Ireland, ${fmtGross} leaves ${fmtGbp(calc.netAnnual)} per year after tax — equal to ${fmtGbp(calc.netMonthly)} per month or ${fmtGbp(calc.netWeekly)} per week.`,
    },
    {
      q: `How much National Insurance do you pay on ${fmtGross}?`,
      a: `Class 1 Employee National Insurance is 8% on earnings between £12,570 and £50,270, and 2% above £50,270 — totalling ${fmtGbp(calc.nationalInsurance)}/year on ${fmtGross}.`,
    },
    {
      q: `How does pension salary sacrifice affect ${fmtGross} in London?`,
      a: `Contributing 5% (${fmtGbp(amount * 0.05)}/year) via workplace pension salary sacrifice saves roughly ${fmtGbp(calc.pension5PctTaxSavings)} in income tax (plus additional NI savings) while building your retirement pot.`,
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
        <Link href="/global/uk" className="hover:text-[#1b809e]">UK Tax Calculator</Link>
        <span>/</span>
        <span className="font-semibold text-[#2c3e50]">{fmtGross} London / UK</span>
      </nav>

      <header className="sat-card mb-6 p-6">
        <span className="text-xs font-bold uppercase tracking-wider text-[#1b809e]">
          🇬🇧 London &amp; UK (England / Wales / NI) &middot; 2026/27 HMRC PAYE
        </span>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#2c3e50] sm:text-3xl">
          {fmtGross} After Tax in the UK / London (2026/27)
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#2c3e50] sm:text-base">
          If you earn <strong>{fmtGross}</strong> a year in London (or anywhere in England, Wales, or Northern Ireland),
          your estimated take-home pay is <strong className="text-[#1b809e]">{fmtGbp(calc.netAnnual)}/year</strong> —
          which is <strong className="text-[#1b809e]">{fmtGbp(calc.netMonthly)}/month</strong> or{" "}
          <strong>{fmtGbp(calc.netWeekly)}/week</strong> after HMRC Income Tax ({fmtGbp(calc.incomeTax)}) and Class 1
          National Insurance ({fmtGbp(calc.nationalInsurance)}).
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] p-3.5">
            <p className="text-[11px] font-bold uppercase text-[#5a6272]">Monthly Net</p>
            <p className="mt-1 text-xl font-bold text-[#1b809e]">{fmtGbp(calc.netMonthly)}</p>
            <p className="text-[11px] text-[#5a6272]">In your bank</p>
          </div>
          <div className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] p-3.5">
            <p className="text-[11px] font-bold uppercase text-[#5a6272]">Weekly Net</p>
            <p className="mt-1 text-xl font-bold text-[#2c3e50]">{fmtGbp(calc.netWeekly)}</p>
            <p className="text-[11px] text-[#5a6272]">52 weeks / yr</p>
          </div>
          <div className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] p-3.5">
            <p className="text-[11px] font-bold uppercase text-[#5a6272]">Personal Allowance</p>
            <p className="mt-1 text-xl font-bold text-[#2c3e50]">{fmtGbp(calc.personalAllowance)}</p>
            <p className="text-[11px] text-[#5a6272]">Tax-free slice</p>
          </div>
          <div className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] p-3.5">
            <p className="text-[11px] font-bold uppercase text-[#5a6272]">Total Tax + NI</p>
            <p className="mt-1 text-xl font-bold text-[#f2690d]">{fmtGbp(calc.totalTax)}</p>
            <p className="text-[11px] text-[#5a6272]">{calc.effectiveRate.toFixed(1)}% effective</p>
          </div>
        </div>
      </header>

      <AdSlot slotId="prog-uk-top" format="horizontal" />

      <div className="mb-8 grid gap-6 lg:grid-cols-12">
        <section className="sat-card p-6 lg:col-span-7">
          <h2 className="text-lg font-bold text-[#2c3e50]">2026/27 HMRC PAYE Breakdown ({fmtGross})</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#dee2e6] text-[11px] uppercase text-[#5a6272]">
                  <th className="py-2">Component</th>
                  <th className="py-2 text-right">Annual</th>
                  <th className="py-2 text-right">Monthly</th>
                  <th className="py-2 text-right">Weekly</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eff3f7]">
                <tr className="font-semibold text-[#2c3e50]">
                  <td className="py-2.5">Gross Salary</td>
                  <td className="py-2.5 text-right">{fmtGbp(amount)}</td>
                  <td className="py-2.5 text-right">{fmtGbp(amount / 12)}</td>
                  <td className="py-2.5 text-right">{fmtGbp(amount / 52)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-[#5a6272]">UK Income Tax ({calc.marginalRate}% marginal)</td>
                  <td className="py-2.5 text-right text-[#d9480f]">-{fmtGbp(calc.incomeTax)}</td>
                  <td className="py-2.5 text-right text-[#5a6272]">-{fmtGbp(calc.incomeTax / 12)}</td>
                  <td className="py-2.5 text-right text-[#5a6272]">-{fmtGbp(calc.incomeTax / 52)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-[#5a6272]">Class 1 National Insurance</td>
                  <td className="py-2.5 text-right text-[#d9480f]">-{fmtGbp(calc.nationalInsurance)}</td>
                  <td className="py-2.5 text-right text-[#5a6272]">-{fmtGbp(calc.nationalInsurance / 12)}</td>
                  <td className="py-2.5 text-right text-[#5a6272]">-{fmtGbp(calc.nationalInsurance / 52)}</td>
                </tr>
                <tr className="bg-[#eaf4fa]/60 font-bold text-[#1b809e]">
                  <td className="py-3 pl-2">Estimated Take-Home Pay</td>
                  <td className="py-3 text-right">{fmtGbp(calc.netAnnual)}</td>
                  <td className="py-3 text-right">{fmtGbp(calc.netMonthly)}</td>
                  <td className="py-3 pr-2 text-right">{fmtGbp(calc.netWeekly)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <aside className="sat-card p-6 lg:col-span-5">
          <h2 className="text-lg font-bold text-[#2c3e50]">What {fmtGross} Means in London</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#5a6272]">{londonReality}</p>
          <p className="mt-3 text-xs leading-relaxed text-[#5a6272]">
            Contracting via Sole Trader (Self Assessment) or a UK Limited Company? Switch modes in the interactive
            calculator below to compare PAYE vs Ltd dividends instantly.
          </p>
        </aside>
      </div>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-bold text-[#2c3e50]">
          Interactive UK PAYE / Sole Trader / Ltd Calculator (Pre-loaded with {fmtGross})
        </h2>
        <GlobalTaxCalculator country={uk} initialGross={amount} initialRegionId="england" />
      </section>

      <section className="sat-card mb-8 p-6">
        <h2 className="text-lg font-bold text-[#2c3e50]">UK Salary FAQs</h2>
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
        <h2 className="text-sm font-bold text-[#2c3e50]">Other London / UK Salary Breakdowns</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {LONDON_SALARY_TIERS.filter((t) => t !== amount).map((tier) => (
            <Link
              key={tier}
              href={`/global/uk/salary/${tier}-london`}
              className="rounded border border-[#dee2e6] bg-[#f3f7fb] px-3 py-1.5 text-xs font-semibold text-[#2c3e50] hover:border-[#1b809e] hover:text-[#1b809e]"
            >
              {fmtGbp(tier)} in London
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
