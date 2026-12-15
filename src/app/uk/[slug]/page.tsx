import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGlobalCountry } from "@/data/globalCountries";
import GlobalTaxCalculator from "@/components/calculators/GlobalTaxCalculator";
import AdSlot from "@/components/AdSlot";
import EditorialSection from "@/components/EditorialSection";

const UK_AFTER_TAX_AMOUNTS = [30000, 35000, 40000, 50000, 60000] as const;

function parseUkAmount(slug: string): number | null {
  const match = slug.match(/^(\d+)-after-tax$/);
  if (!match) return null;
  const amt = Number(match[1]);
  return (UK_AFTER_TAX_AMOUNTS as readonly number[]).includes(amt) ? amt : null;
}

function calcUkPaye2026(gross: number) {
  const allowance = gross > 100000 ? Math.max(0, 12570 - (gross - 100000) * 0.5) : 12570;
  const taxable = Math.max(0, gross - allowance);
  const basic = Math.min(taxable, 37700) * 0.2;
  const higher = Math.min(Math.max(0, taxable - 37700), 74870) * 0.4;
  const additional = Math.max(0, taxable - 112570) * 0.45;
  const incomeTax = basic + higher + additional;
  const niLower = Math.max(0, Math.min(gross, 50270) - 12570) * 0.08;
  const niUpper = Math.max(0, gross - 50270) * 0.02;
  const nationalInsurance = niLower + niUpper;
  const totalTax = incomeTax + nationalInsurance;
  const takeHomeAnnual = Math.max(0, gross - totalTax);
  return {
    incomeTax,
    nationalInsurance,
    totalTax,
    takeHomeAnnual,
    takeHomeMonthly: takeHomeAnnual / 12,
    takeHomeWeekly: takeHomeAnnual / 52,
    effectiveRate: gross > 0 ? (totalTax / gross) * 100 : 0,
  };
}

export function generateStaticParams() {
  return UK_AFTER_TAX_AMOUNTS.map((amt) => ({ slug: `${amt}-after-tax` }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const amt = parseUkAmount(slug);
  if (!amt) return { title: "UK Salary Not Found" };

  const r = calcUkPaye2026(amt);
  const fmt = (n: number) => `£${Math.round(n).toLocaleString("en-GB")}`;

  return {
    title: `${amt} After Tax UK (2026/27) — Exact ${fmt(amt)} Take Home Pay`,
    description: `${amt} after tax in the UK (2026/27 HMRC) is ${fmt(r.takeHomeAnnual)} per year, or ${fmt(r.takeHomeMonthly)} per month (${fmt(r.takeHomeWeekly)}/week). Full Income Tax & Class 1 National Insurance breakdown.`,
    keywords: [
      `${amt} after tax`,
      `${amt} after tax uk`,
      `£${amt.toLocaleString("en-GB")} after tax`,
      `${amt} take home pay uk`,
      "take home pay calculator uk",
    ],
    alternates: { canonical: `/uk/${amt}-after-tax` },
  };
}

export default async function UkAfterTaxAmountPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const amt = parseUkAmount(slug);
  const ukCfg = getGlobalCountry("uk");
  if (!amt || !ukCfg) notFound();

  const r = calcUkPaye2026(amt);
  const fmt = (n: number) => `£${Math.round(n).toLocaleString("en-GB")}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-3 text-xs font-medium text-[#5a6272]">
        <Link href="/" className="hover:text-[#1b809e]">Home</Link> /{" "}
        <Link href="/global/uk" className="hover:text-[#1b809e]">Take Home Pay Calculator UK</Link> /{" "}
        <span className="text-[#2c3e50]">{amt} After Tax</span>
      </div>

      {/* Instant Answer Box (First 2 Lines for Featured Snippets) */}
      <div className="rounded-xl border border-[#1b809e]/30 bg-[#f3f9fb] p-6">
        <span className="inline-block rounded-full bg-white px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#1b809e] ring-1 ring-[#1b809e]/20">
          2026/27 HMRC PAYE &middot; England, Wales &amp; NI
        </span>
        <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#2c3e50] sm:text-3xl">
          {amt} After Tax UK (2026/27) — {fmt(amt)} Take Home Pay
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#2c3e50] sm:text-base">
          On a <strong>{fmt(amt)}</strong> salary in the UK for the 2026/27 tax year, your exact take-home pay is{" "}
          <strong className="text-[#1b809e]">{fmt(r.takeHomeAnnual)} per year</strong>, which is{" "}
          <strong className="text-[#1b809e]">{fmt(r.takeHomeMonthly)} per month</strong> or{" "}
          <strong>{fmt(r.takeHomeWeekly)} per week</strong>. You pay {fmt(r.incomeTax)} in Income Tax and{" "}
          {fmt(r.nationalInsurance)} in Class 1 National Insurance ({r.effectiveRate.toFixed(1)}% effective tax rate).
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-4">
          <div className="rounded-lg border border-[#dee2e6] bg-white p-3.5">
            <p className="text-[11px] font-bold uppercase text-[#5a6272]">Monthly Take-Home</p>
            <p className="mt-1 text-xl font-extrabold text-[#1b809e]">{fmt(r.takeHomeMonthly)}</p>
          </div>
          <div className="rounded-lg border border-[#dee2e6] bg-white p-3.5">
            <p className="text-[11px] font-bold uppercase text-[#5a6272]">Annual Take-Home</p>
            <p className="mt-1 text-xl font-extrabold text-[#2c3e50]">{fmt(r.takeHomeAnnual)}</p>
          </div>
          <div className="rounded-lg border border-[#dee2e6] bg-white p-3.5">
            <p className="text-[11px] font-bold uppercase text-[#5a6272]">UK Income Tax</p>
            <p className="mt-1 text-xl font-extrabold text-[#f2690d]">{fmt(r.incomeTax)}/yr</p>
          </div>
          <div className="rounded-lg border border-[#dee2e6] bg-white p-3.5">
            <p className="text-[11px] font-bold uppercase text-[#5a6272]">National Insurance</p>
            <p className="mt-1 text-xl font-extrabold text-[#5a6272]">{fmt(r.nationalInsurance)}/yr</p>
          </div>
        </div>
      </div>

      <AdSlot slotId={`uk-${amt}-top`} format="horizontal" />
      <div className="mt-6">
        <GlobalTaxCalculator country={ukCfg} initialGross={amt} />
      </div>
      <AdSlot slotId={`uk-${amt}-mid`} format="in-article" />

      {/* Internal Cross-Links to Other UK Amounts */}
      <section className="mt-8 rounded-xl border border-[#dee2e6] bg-white p-5">
        <h2 className="text-sm font-bold text-[#2c3e50]">Compare Other UK Salaries After Tax (2026/27)</h2>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          {UK_AFTER_TAX_AMOUNTS.map((other) => (
            <Link
              key={other}
              href={`/uk/${other}-after-tax`}
              className={`rounded-md border px-3 py-1.5 font-semibold transition ${
                other === amt
                  ? "border-[#1b809e] bg-[#1b809e] text-white"
                  : "border-[#dee2e6] bg-[#f3f7fb] text-[#2c3e50] hover:border-[#1b809e] hover:text-[#1b809e]"
              }`}
            >
              {other} after tax (£{other.toLocaleString("en-GB")})
            </Link>
          ))}
          <Link
            href="/global/uk"
            className="rounded-md border border-[#f2690d]/40 bg-[#fff7f2] px-3 py-1.5 font-semibold text-[#f2690d] hover:bg-[#f2690d] hover:text-white transition"
          >
            Full UK Take Home Pay Calculator &rarr;
          </Link>
        </div>
      </section>

      <EditorialSection
        title={`${amt} After Tax UK (2026/27)`}
        urlPath={`/uk/${amt}-after-tax`}
        category="tax"
        methodology={[
          `Applies the 2026/27 UK Personal Allowance of £12,570 (0% tax) before taxing income at 20% Basic Rate (£12,571–£50,270) and 40% Higher Rate (£50,271–£125,140).`,
          `Calculates Class 1 Employee National Insurance at 8% between £12,570 and £50,270 and 2% above £50,270.`,
          `Use the interactive calculator above to switch to Monthly/Hourly entry, Self-Employed (Class 4 NI), Scotland tax bands, or Ltd Director dividends.`,
        ]}
        workedExample={{
          heading: `Example: ${fmt(amt)} Salary Breakdown in the UK (2026/27)`,
          points: [
            `Personal Allowance: £12,570 tax-free (standard 1257L tax code).`,
            `UK Income Tax: ${fmt(r.incomeTax)}/year + Class 1 National Insurance: ${fmt(r.nationalInsurance)}/year.`,
            `Net Take-Home Pay: ${fmt(r.takeHomeAnnual)}/year (${fmt(r.takeHomeMonthly)}/month or ${fmt(r.takeHomeWeekly)}/week).`,
          ],
        }}
        faqs={[
          {
            q: `How much is ${amt} after tax per month in the UK?`,
            a: `For the 2026/27 HMRC tax year in England, Wales, and Northern Ireland, a ${fmt(amt)} salary gives you ${fmt(r.takeHomeMonthly)} per month (${fmt(r.takeHomeAnnual)} per year) after ${fmt(r.incomeTax)} Income Tax and ${fmt(r.nationalInsurance)} National Insurance.`,
          },
          {
            q: `How much is ${amt} a year per week after tax?`,
            a: `${fmt(amt)} per year equals ${fmt(r.takeHomeWeekly)} per week after tax and National Insurance (assuming standard 1257L tax code with no pension or student loan deductions).`,
          },
        ]}
      />
    </div>
  );
}
