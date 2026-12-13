import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGlobalCountry } from "@/data/globalCountries";
import {
  BC_SALARY_TIERS,
  ONTARIO_SALARY_TIERS,
  calculateBcSalary,
  calculateOntarioSalary,
} from "@/data/salaryPages";
import GlobalTaxCalculator from "@/components/calculators/GlobalTaxCalculator";
import AdSlot from "@/components/AdSlot";

type CanadaProvinceSlug = "bc" | "ontario";

function parseCanadaSlug(slug: string): { amount: number; province: CanadaProvinceSlug } | null {
  const m = slug.match(/^(\d+)-(bc|ontario)$/);
  if (!m) return null;
  const amount = Number(m[1]);
  const province = m[2] as CanadaProvinceSlug;
  const tiers = province === "bc" ? BC_SALARY_TIERS : ONTARIO_SALARY_TIERS;
  if (!tiers.includes(amount as (typeof BC_SALARY_TIERS)[number])) return null;
  return { amount, province };
}

export function generateStaticParams() {
  return [
    ...BC_SALARY_TIERS.map((amt) => ({ slug: `${amt}-bc` })),
    ...ONTARIO_SALARY_TIERS.map((amt) => ({ slug: `${amt}-ontario` })),
  ];
}

const fmtCad = (n: number) => `C$${Math.round(n).toLocaleString("en-US")}`;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const parsed = parseCanadaSlug(slug);
  if (!parsed) return { title: "Canada Salary Not Found" };

  const { amount, province } = parsed;
  const isBc = province === "bc";
  const calc = isBc ? calculateBcSalary(amount) : calculateOntarioSalary(amount);
  const provName = isBc ? "British Columbia" : "Ontario";
  const cityLabel = isBc ? "Vancouver" : "Toronto";

  return {
    title: `${fmtCad(amount)} After Tax in ${provName} (${cityLabel}, 2026) — Bi-Weekly & Monthly Pay`,
    description: `Making ${fmtCad(amount)} in ${provName} (${cityLabel}) leaves ${fmtCad(calc.netAnnual)}/year (${fmtCad(calc.netBiweekly)} bi-weekly or ${fmtCad(calc.netMonthly)}/month) after CRA federal tax, ${provName} provincial tax, CPP, and EI.`,
    alternates: {
      canonical: `/global/canada/salary/${slug}`,
    },
  };
}

export default async function CanadaProvinceSalaryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const parsed = parseCanadaSlug(slug);
  const canada = getGlobalCountry("canada");
  if (!parsed || !canada) notFound();

  const { amount, province } = parsed;
  const isBc = province === "bc";
  const calc = isBc ? calculateBcSalary(amount) : calculateOntarioSalary(amount);
  const provName = isBc ? "British Columbia" : "Ontario";
  const provShort = isBc ? "BC" : "Ontario";
  const cities = isBc ? "Vancouver, Surrey, Burnaby, or Victoria" : "Toronto, Mississauga, Ottawa, or Waterloo";
  const fmtGross = fmtCad(amount);

  const localReality = isBc
    ? amount <= 75000
      ? `On ${fmtGross} (${fmtCad(calc.netMonthly)}/month net), renters in Metro Vancouver often look toward Burnaby, New Westminster, Surrey, or Victoria where 1-bedroom rents sit closer to C$1,900–C$2,250/month rather than Downtown Vancouver's C$2,600+ average.`
      : amount <= 105000
      ? `${fmtGross} delivers ${fmtCad(calc.netBiweekly)} every two weeks in BC. Because British Columbia has one of the lowest provincial tax rates in Canada on the first C$100k, you actually keep slightly more take-home pay here than on the exact same salary in Ontario or Québec.`
      : `At ${fmtGross} (${fmtCad(calc.netMonthly)}/month net), you max out both CPP and EI contributions well before December—meaning your late-year paycheques get a noticeable automatic bump. Contributing 10% (${fmtCad(amount * 0.1)}) to an RRSP or FHSA can trigger roughly ${fmtCad(calc.rrsp10PctSavings)} in tax refunds.`
    : amount <= 75000
    ? `At ${fmtGross} (${fmtCad(calc.netMonthly)}/month net), GTA renters often balance Downtown Toronto rents (C$2,350+) against transit-connected areas like North York, Mississauga, Scarborough, or Ottawa where 1-bedroom flats run closer to C$1,900–C$2,150/month.`
    : amount <= 105000
    ? `${fmtGross} brings home ${fmtCad(calc.netBiweekly)} every two weeks in Ontario—comfortably above the Toronto full-time median. Using an FHSA (up to C$8,000/yr) or RRSP directly trims your combined Federal + Ontario tax bill.`
    : `At ${fmtGross} (${fmtCad(calc.netMonthly)}/month net), you max out annual CPP and EI mid-year so your autumn paycheques jump automatically. Putting 10% (${fmtCad(amount * 0.1)}) into an RRSP can generate roughly ${fmtCad(calc.rrsp10PctSavings)} in CRA tax savings.`;

  const faqs = [
    {
      q: `How much is ${fmtGross} after tax in ${provName} in 2026?`,
      a: `As a salaried T4 employee in ${provName}, ${fmtGross} gross leaves approximately ${fmtCad(calc.netAnnual)} per year after Federal CRA tax, ${provShort} provincial tax, CPP, and EI—equal to ${fmtCad(calc.netMonthly)}/month or ${fmtCad(calc.netBiweekly)} bi-weekly.`,
    },
    {
      q: `How much are CPP and EI deductions on ${fmtGross} in ${provShort}?`,
      a: `Employee CPP (5.95% on earnings above C$3,500 up to the C$71,300 ceiling) comes to ${fmtCad(calc.cpp)}/year, and EI (1.64% up to C$65,700) is ${fmtCad(calc.ei)}/year.`,
    },
    {
      q: `How can I reduce taxes on ${fmtGross} in ${provName}?`,
      a: `Contributing to an RRSP or First Home Savings Account (FHSA) deducts directly from your taxable income. A 10% RRSP contribution (${fmtCad(amount * 0.1)}) saves roughly ${fmtCad(calc.rrsp10PctSavings)} in combined Federal + ${provShort} tax.`,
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

  const otherProvince: CanadaProvinceSlug = isBc ? "ontario" : "bc";
  const otherLabel = isBc ? "Ontario (Toronto)" : "BC (Vancouver)";

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <nav className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[#5a6272]">
        <Link href="/" className="hover:text-[#1b809e]">Home</Link>
        <span>/</span>
        <Link href="/global/canada" className="hover:text-[#1b809e]">Canada Tax Calculator</Link>
        <span>/</span>
        <span className="font-semibold text-[#2c3e50]">{fmtGross} {provName}</span>
      </nav>

      <header className="sat-card mb-6 p-6">
        <span className="text-xs font-bold uppercase tracking-wider text-[#1b809e]">
          🇨🇦 {provName} ({isBc ? "Vancouver & Victoria" : "Toronto & Ottawa"}) &middot; 2026 CRA + {provShort} Paycheque
        </span>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#2c3e50] sm:text-3xl">
          {fmtGross} After Tax in {provName} (2026)
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#2c3e50] sm:text-base">
          If you make <strong>{fmtGross}</strong> as a T4 employee in {provName} ({cities}), your estimated net pay is{" "}
          <strong className="text-[#1b809e]">{fmtCad(calc.netAnnual)}/year</strong> — or{" "}
          <strong className="text-[#1b809e]">{fmtCad(calc.netBiweekly)} bi-weekly</strong> ({fmtCad(calc.netMonthly)}
          /month). Total deductions (Federal, {provShort} Provincial, CPP, and EI) are{" "}
          <strong>{fmtCad(calc.totalDeductions)}</strong> ({calc.effectiveRate.toFixed(1)}% effective rate).
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] p-3.5">
            <p className="text-[11px] font-bold uppercase text-[#5a6272]">Bi-Weekly Net</p>
            <p className="mt-1 text-xl font-bold text-[#1b809e]">{fmtCad(calc.netBiweekly)}</p>
            <p className="text-[11px] text-[#5a6272]">26 paycheques / yr</p>
          </div>
          <div className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] p-3.5">
            <p className="text-[11px] font-bold uppercase text-[#5a6272]">Monthly Net</p>
            <p className="mt-1 text-xl font-bold text-[#2c3e50]">{fmtCad(calc.netMonthly)}</p>
            <p className="text-[11px] text-[#5a6272]">12 months / yr</p>
          </div>
          <div className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] p-3.5">
            <p className="text-[11px] font-bold uppercase text-[#5a6272]">CPP + EI</p>
            <p className="mt-1 text-xl font-bold text-[#2c3e50]">{fmtCad(calc.cpp + calc.ei)}</p>
            <p className="text-[11px] text-[#5a6272]">Annual payroll</p>
          </div>
          <div className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] p-3.5">
            <p className="text-[11px] font-bold uppercase text-[#5a6272]">Total Tax &amp; Ded.</p>
            <p className="mt-1 text-xl font-bold text-[#f2690d]">{fmtCad(calc.totalDeductions)}</p>
            <p className="text-[11px] text-[#5a6272]">{calc.effectiveRate.toFixed(1)}% effective</p>
          </div>
        </div>
      </header>

      <AdSlot slotId={`prog-${province}-top`} format="horizontal" />

      <div className="mb-8 grid gap-6 lg:grid-cols-12">
        <section className="sat-card p-6 lg:col-span-7">
          <h2 className="text-lg font-bold text-[#2c3e50]">2026 {provShort} Paycheque Breakdown ({fmtGross})</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#dee2e6] text-[11px] uppercase text-[#5a6272]">
                  <th className="py-2">Deduction</th>
                  <th className="py-2 text-right">Annual</th>
                  <th className="py-2 text-right">Monthly</th>
                  <th className="py-2 text-right">Bi-Weekly</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eff3f7]">
                <tr className="font-semibold text-[#2c3e50]">
                  <td className="py-2.5">Gross Salary (T4)</td>
                  <td className="py-2.5 text-right">{fmtCad(amount)}</td>
                  <td className="py-2.5 text-right">{fmtCad(amount / 12)}</td>
                  <td className="py-2.5 text-right">{fmtCad(amount / 26)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-[#5a6272]">Federal Tax (CRA)</td>
                  <td className="py-2.5 text-right text-[#d9480f]">-{fmtCad(calc.federalTax)}</td>
                  <td className="py-2.5 text-right text-[#5a6272]">-{fmtCad(calc.federalTax / 12)}</td>
                  <td className="py-2.5 text-right text-[#5a6272]">-{fmtCad(calc.federalTax / 26)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-[#5a6272]">{provShort} Provincial Tax</td>
                  <td className="py-2.5 text-right text-[#d9480f]">-{fmtCad(calc.bcProvincialTax)}</td>
                  <td className="py-2.5 text-right text-[#5a6272]">-{fmtCad(calc.bcProvincialTax / 12)}</td>
                  <td className="py-2.5 text-right text-[#5a6272]">-{fmtCad(calc.bcProvincialTax / 26)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-[#5a6272]">CPP (5.95% Employee)</td>
                  <td className="py-2.5 text-right text-[#d9480f]">-{fmtCad(calc.cpp)}</td>
                  <td className="py-2.5 text-right text-[#5a6272]">-{fmtCad(calc.cpp / 12)}</td>
                  <td className="py-2.5 text-right text-[#5a6272]">-{fmtCad(calc.cpp / 26)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-[#5a6272]">EI Premium (1.64%)</td>
                  <td className="py-2.5 text-right text-[#d9480f]">-{fmtCad(calc.ei)}</td>
                  <td className="py-2.5 text-right text-[#5a6272]">-{fmtCad(calc.ei / 12)}</td>
                  <td className="py-2.5 text-right text-[#5a6272]">-{fmtCad(calc.ei / 26)}</td>
                </tr>
                <tr className="bg-[#eaf4fa]/60 font-bold text-[#1b809e]">
                  <td className="py-3 pl-2">Estimated Net Pay</td>
                  <td className="py-3 text-right">{fmtCad(calc.netAnnual)}</td>
                  <td className="py-3 text-right">{fmtCad(calc.netMonthly)}</td>
                  <td className="py-3 pr-2 text-right">{fmtCad(calc.netBiweekly)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <aside className="sat-card flex flex-col justify-between p-6 lg:col-span-5">
          <div>
            <h2 className="text-lg font-bold text-[#2c3e50]">
              Living on {fmtGross} in {isBc ? "Vancouver & BC" : "Toronto & Ontario"}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5a6272]">{localReality}</p>
          </div>
          <div className="mt-4 border-t border-[#eff3f7] pt-3">
            <Link
              href={`/global/canada/salary/${amount}-${otherProvince}`}
              className="rounded bg-[#eff3f7] px-3 py-1.5 text-xs font-bold text-[#1b809e] hover:bg-[#eaf4fa]"
            >
              Compare {fmtGross} in {otherLabel} &rarr;
            </Link>
          </div>
        </aside>
      </div>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-bold text-[#2c3e50]">
          Interactive {provShort} / Canada Tax Calculator (Pre-loaded with {fmtGross})
        </h2>
        <GlobalTaxCalculator country={canada} initialGross={amount} initialRegionId={province} />
      </section>

      <section className="sat-card mb-8 p-6">
        <h2 className="text-lg font-bold text-[#2c3e50]">{provName} Salary FAQs</h2>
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
        <h2 className="text-sm font-bold text-[#2c3e50]">Other {provName} Salary Breakdowns</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {BC_SALARY_TIERS.filter((t) => t !== amount).map((tier) => (
            <Link
              key={tier}
              href={`/global/canada/salary/${tier}-${province}`}
              className="rounded border border-[#dee2e6] bg-[#f3f7fb] px-3 py-1.5 text-xs font-semibold text-[#2c3e50] hover:border-[#1b809e] hover:text-[#1b809e]"
            >
              {fmtCad(tier)} in {provShort}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
