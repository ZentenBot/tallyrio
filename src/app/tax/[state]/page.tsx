import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getStateBySlug, US_STATES } from "@/data/usStates";
import TaxCalculator from "@/components/calculators/TaxCalculator";
import AdSlot from "@/components/AdSlot";
import EditorialSection from "@/components/EditorialSection";

export function generateStaticParams() {
  return US_STATES.map((st) => ({ state: st.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string }>;
}): Promise<Metadata> {
  const { state: slug } = await params;
  const st = getStateBySlug(slug);
  if (!st) return { title: "State Not Found" };

  return {
    title: `${st.name} 1099 Freelance Tax Calculator (2026 Take-Home Pay)`,
    description: `Calculate ${st.name} (${st.abbr}) self-employment tax, federal income tax, ${
      st.hasNoIncomeTax ? "0% state income tax" : `${st.stateIncomeTaxRate}% state tax`
    }, and quarterly IRS payments. Compare ${st.name} against any US state side-by-side.`,
    alternates: {
      canonical: `/tax/${st.slug}`,
    },
  };
}

export default async function StateTaxPage({
  params,
}: {
  params: Promise<{ state: string }>;
}) {
  const { state: slug } = await params;
  const st = getStateBySlug(slug);
  if (!st) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-2 text-xs font-medium text-slate-500">
        <Link href="/" className="hover:text-teal-700">Home</Link> /{" "}
        <Link href="/tax" className="hover:text-teal-700">US Tax Calculators</Link> /{" "}
        <span className="text-slate-900">{st.name}</span>
      </div>

      <div className="mb-6">
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {st.name} ({st.abbr}) 1099 Freelance Tax &amp; Take-Home Calculator
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          {st.hasNoIncomeTax
            ? `${st.name} has 0% state personal income tax, letting 1099 contractors keep significantly more take-home pay while still paying Federal income and 15.3% self-employment taxes.`
            : `${st.name} applies an estimated ${st.stateIncomeTaxRate}% state income tax rate alongside Federal income tax and 15.3% self-employment tax. Compare ${st.name} side-by-side with no-tax states below.`}
        </p>
      </div>

      <AdSlot slotId={`tax-${st.slug}-top`} format="horizontal" />
      <TaxCalculator initialStateSlug={st.slug} />
      <AdSlot slotId={`tax-${st.slug}-mid`} format="in-article" />

      <EditorialSection
        title={`${st.name} 1099 Freelance Tax Calculator`}
        urlPath={`/tax/${st.slug}`}
        category="tax"
        methodology={[
          `Pre-configured with ${st.name}'s ${st.hasNoIncomeTax ? "0% state income tax policy" : `${st.stateIncomeTaxRate}% estimated state tax rate`} and Cost of Living Index (${st.costOfLivingIndex} vs US average of 100).`,
          "Includes full 2026-style Federal progressive brackets, 15.3% Self-Employment tax (Social Security + Medicare), 50% SE tax deduction, and 20% QBI deduction.",
          "Use the Compare 2 States toggle to see how relocating to or from " + st.name + " impacts your net annual take-home pay.",
        ]}
        workedExample={{
          heading: `${st.name} Quick Snapshot`,
          points: [
            `State Income Tax Status: ${st.hasNoIncomeTax ? "No State Personal Income Tax (0%)" : `~${st.stateIncomeTaxRate}% Estimated Rate`}.`,
            `Cost of Living Index: ${st.costOfLivingIndex} (US national average = 100).`,
            `Average Electricity Rate: ${st.electricityCentsKwh}¢/kWh (useful if deducting home office utilities).`,
            "Remember to pay quarterly estimated federal taxes on April 15, June 15, September 15, and January 15.",
          ],
        }}
        faqs={[
          {
            q: `Does ${st.name} charge state income tax on 1099 freelance income?`,
            a: st.hasNoIncomeTax
              ? `No. ${st.name} does not levy a state personal income tax on 1099 contractor earnings, though you still owe Federal income tax and Federal self-employment tax.`
              : `Yes. Freelancers in ${st.name} pay state income tax (estimated around ${st.stateIncomeTaxRate}% for typical contractor brackets) in addition to Federal taxes.`,
          },
          {
            q: `How do I compare ${st.name} taxes with Texas or Florida?`,
            a: `Keep the "Compare 2 States" button active above and select Texas or Florida in the State B dropdown to see exact annual dollar savings.`,
          },
        ]}
      />
    </div>
  );
}
