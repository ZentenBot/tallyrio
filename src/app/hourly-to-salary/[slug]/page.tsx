import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { US_STATES } from "@/data/usStates";
import { calculateUsSalaryStatic } from "@/data/salaryPages";
import HourlyToSalaryCalculator from "@/components/calculators/HourlyToSalaryCalculator";
import AdSlot from "@/components/AdSlot";
import EditorialSection from "@/components/EditorialSection";

const US_HOURLY_RATES = [15, 20, 25, 30, 35, 40] as const;

function parseHourlySlug(slug: string): number | null {
  const match = slug.match(/^(\d+)-an-hour$/);
  if (!match) return null;
  const rate = Number(match[1]);
  return (US_HOURLY_RATES as readonly number[]).includes(rate) ? rate : null;
}

export function generateStaticParams() {
  return US_HOURLY_RATES.map((rate) => ({ slug: `${rate}-an-hour` }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const rate = parseHourlySlug(slug);
  if (!rate) return { title: "Hourly Wage Not Found" };

  const grossAnnual = rate * 2080;
  const tx = US_STATES.find((s) => s.slug === "texas")!;
  const txRes = calculateUsSalaryStatic(grossAnnual, tx, "single", 0);
  const fmt = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

  return {
    title: `$${rate} an Hour Is How Much a Year? (2026 Gross & After-Tax Pay)`,
    description: `$${rate} an hour is ${fmt(grossAnnual)} a year before taxes (full-time 40 hrs/week). After 2026 Federal & FICA taxes in a 0%-tax state like Texas, take-home pay is ${fmt(txRes.netAnnual)}/year (${fmt(txRes.netMonthly)}/month).`,
    keywords: [
      `${rate} an hour is how much a year`,
      `$${rate} an hour is how much a year`,
      `${rate} dollars an hour is how much a year`,
      `${rate} an hour after tax`,
      "hourly to salary calculator",
    ],
    alternates: { canonical: `/hourly-to-salary/${rate}-an-hour` },
  };
}

export default async function UsHourlyRatePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const rate = parseHourlySlug(slug);
  if (!rate) notFound();

  const grossAnnual = rate * 2080;
  const grossMonthly = grossAnnual / 12;
  const grossBiweekly = grossAnnual / 26;

  const tx = US_STATES.find((s) => s.slug === "texas")!;
  const ca = US_STATES.find((s) => s.slug === "california")!;
  const ny = US_STATES.find((s) => s.slug === "new-york")!;

  const txRes = calculateUsSalaryStatic(grossAnnual, tx, "single", 0);
  const caRes = calculateUsSalaryStatic(grossAnnual, ca, "single", 0);
  const nyRes = calculateUsSalaryStatic(grossAnnual, ny, "single", 0);

  const fmt = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-3 text-xs font-medium text-[#5a6272]">
        <Link href="/" className="hover:text-[#1b809e]">Home</Link> /{" "}
        <Link href="/hourly-to-salary" className="hover:text-[#1b809e]">Hourly to Salary Calculator</Link> /{" "}
        <span className="text-[#2c3e50]">${rate} an Hour</span>
      </div>

      {/* Instant Direct Answer Box (First 2 Lines for Featured Snippets) */}
      <div className="rounded-xl border border-[#1b809e]/30 bg-[#f3f9fb] p-6">
        <span className="inline-block rounded-full bg-white px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#1b809e] ring-1 ring-[#1b809e]/20">
          2026 IRS Tax Rules &middot; 40 hrs/week (2,080 hrs/yr)
        </span>
        <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#2c3e50] sm:text-3xl">
          ${rate} an Hour Is How Much a Year? ({fmt(grossAnnual)} Gross / {fmt(txRes.netAnnual)} After Tax)
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#2c3e50] sm:text-base">
          If you make <strong>${rate} an hour</strong> working full-time (40 hours/week, 52 weeks), your annual salary
          is <strong className="text-[#1b809e]">{fmt(grossAnnual)} per year</strong> before taxes (
          <strong>{fmt(grossMonthly)}/month</strong> or <strong>{fmt(grossBiweekly)} bi-weekly</strong>). After 2026
          Federal and FICA taxes, a Single filer takes home{" "}
          <strong className="text-[#1b809e]">{fmt(txRes.netAnnual)}/year ({fmt(txRes.netMonthly)}/mo)</strong> in a 0%
          state-tax state like Texas or Florida, or <strong>{fmt(caRes.netAnnual)}/year</strong> in California.
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-4">
          <div className="rounded-lg border border-[#dee2e6] bg-white p-3.5">
            <p className="text-[11px] font-bold uppercase text-[#5a6272]">Annual Gross (2,080h)</p>
            <p className="mt-1 text-xl font-extrabold text-[#2c3e50]">{fmt(grossAnnual)}</p>
          </div>
          <div className="rounded-lg border border-[#dee2e6] bg-white p-3.5">
            <p className="text-[11px] font-bold uppercase text-[#5a6272]">Net in Texas / FL (0%)</p>
            <p className="mt-1 text-xl font-extrabold text-[#1b809e]">{fmt(txRes.netMonthly)}/mo</p>
            <p className="text-[11px] text-[#5a6272]">{fmt(txRes.netAnnual)}/yr</p>
          </div>
          <div className="rounded-lg border border-[#dee2e6] bg-white p-3.5">
            <p className="text-[11px] font-bold uppercase text-[#5a6272]">Net in California</p>
            <p className="mt-1 text-xl font-extrabold text-[#f2690d]">{fmt(caRes.netMonthly)}/mo</p>
            <p className="text-[11px] text-[#5a6272]">{fmt(caRes.netAnnual)}/yr</p>
          </div>
          <div className="rounded-lg border border-[#dee2e6] bg-white p-3.5">
            <p className="text-[11px] font-bold uppercase text-[#5a6272]">Net in New York</p>
            <p className="mt-1 text-xl font-extrabold text-[#5a6272]">{fmt(nyRes.netMonthly)}/mo</p>
            <p className="text-[11px] text-[#5a6272]">{fmt(nyRes.netAnnual)}/yr</p>
          </div>
        </div>
      </div>

      <AdSlot slotId={`hourly-${rate}-top`} format="horizontal" />
      <div className="mt-6">
        <HourlyToSalaryCalculator initialHourlyRate={rate} />
      </div>
      <AdSlot slotId={`hourly-${rate}-mid`} format="in-article" />

      {/* Cross-links */}
      <section className="mt-8 rounded-xl border border-[#dee2e6] bg-white p-5">
        <h2 className="text-sm font-bold text-[#2c3e50]">Compare Other US Hourly Wages to Annual Salary</h2>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          {US_HOURLY_RATES.map((other) => (
            <Link
              key={other}
              href={`/hourly-to-salary/${other}-an-hour`}
              className={`rounded-md border px-3 py-1.5 font-semibold transition ${
                other === rate
                  ? "border-[#1b809e] bg-[#1b809e] text-white"
                  : "border-[#dee2e6] bg-[#f3f7fb] text-[#2c3e50] hover:border-[#1b809e] hover:text-[#1b809e]"
              }`}
            >
              ${other} an hour = ${(other * 2080).toLocaleString("en-US")}/yr
            </Link>
          ))}
          <Link
            href="/us-salary"
            className="rounded-md border border-[#f2690d]/40 bg-[#fff7f2] px-3 py-1.5 font-semibold text-[#f2690d] hover:bg-[#f2690d] hover:text-white transition"
          >
            Full US Salary After Tax Calculator &rarr;
          </Link>
        </div>
      </section>

      <EditorialSection
        title={`$${rate} an Hour Is How Much a Year? (2026)`}
        urlPath={`/hourly-to-salary/${rate}-an-hour`}
        category="tax"
        methodology={[
          `Multiplies $${rate}/hour by 40 hours/week × 52 weeks (2,080 hours) = ${fmt(grossAnnual)} gross annual salary.`,
          `Applies 2026 IRS Federal brackets ($16,100 Single standard deduction), 7.65% FICA (6.2% Social Security + 1.45% Medicare), and your selected US state tax.`,
          `Adjust regular hours, 1.5x overtime hours, paid weeks, or filing status in the live calculator above.`,
        ]}
        workedExample={{
          heading: `Example: $${rate}/Hour Full-Time Paycheck Breakdown (2026)`,
          points: [
            `Gross Annual: $${rate} × 2,080 hours = ${fmt(grossAnnual)} (${fmt(grossMonthly)}/month or ${fmt(grossBiweekly)} bi-weekly).`,
            `In Texas/Florida (0% state tax), Single take-home pay is ${fmt(txRes.netAnnual)}/year (${fmt(txRes.netMonthly)}/month).`,
            `In California, state income tax lowers net pay to ${fmt(caRes.netAnnual)}/year (${fmt(caRes.netMonthly)}/month).`,
          ],
        }}
        faqs={[
          {
            q: `How much is $${rate} an hour per month after tax?`,
            a: `At 40 hours/week, $${rate}/hour is ${fmt(grossMonthly)}/month before taxes. After 2026 Federal and FICA taxes, monthly take-home pay is roughly ${fmt(txRes.netMonthly)} in Texas/Florida (0% state tax), ${fmt(caRes.netMonthly)} in California, and ${fmt(nyRes.netMonthly)} in New York.`,
          },
          {
            q: `How much is $${rate} an hour bi-weekly after tax?`,
            a: `Before taxes, $${rate}/hour equals ${fmt(grossBiweekly)} every two weeks (80 hours). After Federal and FICA taxes in a no-income-tax state like Texas, your bi-weekly paycheck is approximately ${fmt(txRes.netBiweekly)}.`,
          },
        ]}
      />
    </div>
  );
}
