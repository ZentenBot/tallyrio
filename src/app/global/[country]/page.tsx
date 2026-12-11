import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { GLOBAL_COUNTRIES, getGlobalCountry } from "@/data/globalCountries";
import GlobalTaxCalculator from "@/components/calculators/GlobalTaxCalculator";
import AdSlot from "@/components/AdSlot";
import EditorialSection from "@/components/EditorialSection";

export function generateStaticParams() {
  return GLOBAL_COUNTRIES.map((c) => ({ country: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string }>;
}): Promise<Metadata> {
  const { country: slug } = await params;
  const cfg = getGlobalCountry(slug);
  if (!cfg) return { title: "Country Not Found" };

  return {
    title: cfg.headline,
    description: cfg.shortDesc,
  };
}

export default async function GlobalCountryPage({
  params,
}: {
  params: Promise<{ country: string }>;
}) {
  const { country: slug } = await params;
  const cfg = getGlobalCountry(slug);
  if (!cfg) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-medium text-slate-500">
          <Link href="/" className="hover:text-teal-700">Home</Link> /{" "}
          <span className="text-slate-900">{cfg.flag} {cfg.name} Tax Calculator</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {GLOBAL_COUNTRIES.map((c) => (
            <Link
              key={c.slug}
              href={`/global/${c.slug}`}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                c.slug === cfg.slug
                  ? "bg-teal-700 text-white"
                  : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
              }`}
            >
              {c.flag} {c.name}
            </Link>
          ))}
          <Link
            href="/tax"
            className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
          >
            🇺🇸 USA (50 States)
          </Link>
        </div>
      </div>

      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
          {cfg.taxYearLabel} &middot; {cfg.currencyCode}
        </span>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {cfg.flag} {cfg.headline}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">{cfg.shortDesc}</p>
      </div>

      <AdSlot slotId={`global-${cfg.slug}-top`} format="horizontal" />
      <GlobalTaxCalculator country={cfg} />
      <AdSlot slotId={`global-${cfg.slug}-mid`} format="in-article" />

      <EditorialSection
        title={cfg.headline}
        urlPath={`/global/${cfg.slug}`}
        category="tax"
        methodology={cfg.notes}
        workedExample={{
          heading: `${cfg.name} Planning Tips for Freelancers & Sole Traders`,
          points: [
            `Track deductible home-office, software, equipment, and travel expenses before calculating net taxable profit in ${cfg.currencyCode}.`,
            "Set aside your estimated monthly tax reserve into a separate high-yield business savings account.",
            "Export a clean CSV or PDF summary above to review with your local accountant.",
          ],
        }}
        faqs={[
          {
            q: `Is this ${cfg.name} tax calculator free and private?`,
            a: `Yes. TallyRio runs 100% client-side in your browser — your ${cfg.currencyCode} income and expense figures are never uploaded to any server.`,
          },
          {
            q: `Can I switch TallyRio to French (Français)?`,
            a: "Yes! Use the EN / FR toggle in the top navigation bar at any time — ideal for French-speaking users in Canada (Québec), France, Belgium, and Switzerland.",
          },
        ]}
      />
    </div>
  );
}
