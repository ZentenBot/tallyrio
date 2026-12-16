import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { GLOBAL_COUNTRIES, getGlobalCountry } from "@/data/globalCountries";
import GlobalTaxCalculator from "@/components/calculators/GlobalTaxCalculator";
import AdSlot from "@/components/AdSlot";
import EditorialSection from "@/components/EditorialSection";
import PageHeader from "@/components/PageHeader";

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
    alternates: {
      canonical: `/global/${cfg.slug}`,
      ...(cfg.slug === "canada"
        ? {
            languages: {
              en: "/global/canada",
              fr: "/fr/impot-canada",
            },
          }
        : {}),
    },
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

      <PageHeader
        eyebrowEn={`${cfg.taxYearLabel} · ${cfg.currencyCode}`}
        eyebrowFr={`${cfg.taxYearLabel} · ${cfg.currencyCode}`}
        titleEn={`${cfg.flag} ${cfg.headline}`}
        titleFr={`${cfg.flag} ${cfg.headlineFr}`}
        descEn={cfg.shortDesc}
        descFr={cfg.shortDescFr}
      />

      <AdSlot slotId={`global-${cfg.slug}-top`} format="horizontal" />
      <GlobalTaxCalculator country={cfg} />
      <AdSlot slotId={`global-${cfg.slug}-mid`} format="in-article" />

      {cfg.slug === "uk" && (
        <section className="sat-card my-8 p-6">
          <h2 className="text-base font-bold text-[#2c3e50]">Popular UK After-Tax Salary Breakdowns (2026/27)</h2>
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            {[30000, 35000, 40000, 50000, 60000].map((amt) => (
              <Link
                key={`uk-plain-${amt}`}
                href={`/uk/${amt}-after-tax`}
                className="rounded border border-[#1b809e]/40 bg-[#f3f9fb] px-3 py-1.5 font-bold text-[#1b809e] hover:bg-[#1b809e] hover:text-white transition"
              >
                {amt} after tax UK
              </Link>
            ))}
            {[35000, 45000, 55000, 65000, 80000, 100000, 125000].map((amt) => (
              <Link
                key={amt}
                href={`/global/uk/salary/${amt}-london`}
                className="rounded border border-[#dee2e6] bg-[#f3f7fb] px-3 py-1.5 font-semibold text-[#2c3e50] hover:border-[#1b809e] hover:text-[#1b809e]"
              >
                £{amt.toLocaleString("en-US")} in London
              </Link>
            ))}
          </div>
        </section>
      )}

      {cfg.slug === "australia" && (
        <section className="sat-card my-8 p-6">
          <h2 className="text-base font-bold text-[#2c3e50]">Popular Sydney (NSW) Salary After-Tax Breakdowns</h2>
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            {[70000, 85000, 100000, 120000, 150000, 180000].map((amt) => (
              <Link
                key={amt}
                href={`/global/australia/salary/${amt}-sydney`}
                className="rounded border border-[#dee2e6] bg-[#f3f7fb] px-3 py-1.5 font-semibold text-[#2c3e50] hover:border-[#1b809e] hover:text-[#1b809e]"
              >
                A${amt.toLocaleString("en-US")} in Sydney
              </Link>
            ))}
          </div>
        </section>
      )}

      {cfg.slug === "canada" && (
        <section className="sat-card my-8 p-6 space-y-4">
          <div>
            <h2 className="text-base font-bold text-[#2c3e50]">Popular British Columbia (Vancouver) Salary Breakdowns</h2>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              {[60000, 75000, 85000, 100000, 120000, 150000].map((amt) => (
                <Link
                  key={amt}
                  href={`/global/canada/salary/${amt}-bc`}
                  className="rounded border border-[#dee2e6] bg-[#f3f7fb] px-3 py-1.5 font-semibold text-[#2c3e50] hover:border-[#1b809e] hover:text-[#1b809e]"
                >
                  C${amt.toLocaleString("en-US")} in BC
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-base font-bold text-[#2c3e50]">Popular Ontario (Toronto) Salary Breakdowns</h2>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              {[60000, 75000, 85000, 100000, 120000, 150000].map((amt) => (
                <Link
                  key={amt}
                  href={`/global/canada/salary/${amt}-ontario`}
                  className="rounded border border-[#dee2e6] bg-[#f3f7fb] px-3 py-1.5 font-semibold text-[#2c3e50] hover:border-[#1b809e] hover:text-[#1b809e]"
                >
                  C${amt.toLocaleString("en-US")} in Ontario
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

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
          cfg.slug === "canada"
            ? {
                q: "Can I switch TallyRio to French (Français) for Québec?",
                a: "Yes! Use the EN / FR / ES switcher in the top navigation bar or visit /fr/impot-canada for dedicated French Québec & Canada tax estimates.",
              }
            : cfg.slug === "uk"
            ? {
                q: "Does this UK calculator support both PAYE and Self-Employed NI?",
                a: "Yes. Switch between Salaried (PAYE — Class 1 NI at 8% / 2%), Sole Trader (Self Assessment — Class 4 NI at 6% / 2%), and Ltd Director modes right at the top of the calculator.",
              }
            : {
                q: "What is the 2026–27 Australia Superannuation Guarantee rate?",
                a: "The statutory Australian Superannuation Guarantee increased to 12% from 1 July 2025 (applying to 2025–26 and 2026–27). Employers pay 12% on top of standard PAYG base salaries.",
              },
        ]}
      />
    </div>
  );
}
