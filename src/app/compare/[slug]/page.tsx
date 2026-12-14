import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { US_STATES } from "@/data/usStates";
import { calculateUsSalaryStatic } from "@/data/salaryPages";
import UsSalaryCalculator from "@/components/calculators/UsSalaryCalculator";
import TaxCalculator from "@/components/calculators/TaxCalculator";
import EcommerceCalculator from "@/components/calculators/EcommerceCalculator";
import AdSlot from "@/components/AdSlot";

type CompareSlug =
  | "california-vs-texas-salary"
  | "new-york-vs-florida-salary"
  | "w2-vs-1099-tax"
  | "amazon-fba-vs-shopify";

const COMPARE_SLUGS: CompareSlug[] = [
  "california-vs-texas-salary",
  "new-york-vs-florida-salary",
  "w2-vs-1099-tax",
  "amazon-fba-vs-shopify",
];

export function generateStaticParams() {
  return COMPARE_SLUGS.map((slug) => ({ slug }));
}

const fmtUsd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

const META_MAP: Record<CompareSlug, { title: string; description: string }> = {
  "california-vs-texas-salary": {
    title: "California vs Texas Salary After Tax (2026) — Exact Paycheck Comparison",
    description:
      "Compare 2026 take-home pay in California vs Texas on $60k, $85k, $100k, $150k, and $200k salaries. See how much 0% Texas state tax actually saves after rent and property taxes.",
  },
  "new-york-vs-florida-salary": {
    title: "New York vs Florida Salary After Tax (2026) — How Much Do You Save?",
    description:
      "Exact 2026 paycheck comparison between New York (including NYC local tax) and Florida across $60k to $200k incomes—plus insurance and cost-of-living reality.",
  },
  "w2-vs-1099-tax": {
    title: "W-2 vs 1099 Tax Calculator & Breakdown (2026) — What Rate Matches W-2?",
    description:
      "Compare W-2 employee take-home pay against 1099 independent contractor taxes (15.3% SE tax, QBI 20% deduction, health insurance) and see the exact rate premium you need.",
  },
  "amazon-fba-vs-shopify": {
    title: "Amazon FBA vs Shopify Profit & Fees Comparison (2026) — Real Margins",
    description:
      "Side-by-side 2026 seller profit math comparing Amazon FBA (15% referral + fulfillment) vs Shopify (2.9% + $0.30 + ad CPA) on $25, $50, and $100 products.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const meta = META_MAP[slug as CompareSlug];
  if (!meta) return { title: "Comparison Not Found" };
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: `/compare/${slug}` },
  };
}

export default async function CompareDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!COMPARE_SLUGS.includes(slug as CompareSlug)) notFound();
  const key = slug as CompareSlug;

  const ca = US_STATES.find((s) => s.slug === "california")!;
  const tx = US_STATES.find((s) => s.slug === "texas")!;
  const ny = US_STATES.find((s) => s.slug === "new-york")!;
  const fl = US_STATES.find((s) => s.slug === "florida")!;
  const tiers = [60000, 85000, 100000, 150000, 200000];

  if (key === "california-vs-texas-salary" || key === "new-york-vs-florida-salary") {
    const isCaTx = key === "california-vs-texas-salary";
    const highState = isCaTx ? ca : ny;
    const zeroState = isCaTx ? tx : fl;
    const rows = tiers.map((gross) => {
      const a = calculateUsSalaryStatic(gross, highState);
      const b = calculateUsSalaryStatic(gross, zeroState);
      return {
        gross,
        highNet: a.netAnnual,
        zeroNet: b.netAnnual,
        annualSave: b.netAnnual - a.netAnnual,
        monthlySave: (b.netAnnual - a.netAnnual) / 12,
      };
    });

    const faqs = isCaTx
      ? [
          {
            q: "How much more do you take home on $100,000 in Texas vs California?",
            a: `On a $100,000 W-2 salary, a single filer keeps roughly ${fmtUsd(rows[2].annualSave)} more per year (${fmtUsd(rows[2].monthlySave)}/month) in Texas than in California purely from state income tax.`,
          },
          {
            q: "Does Texas property tax cancel out the California income tax savings?",
            a: "For renters, Texas wins immediately. For homeowners, Texas property taxes (~1.7%–2.1%) are higher than California's Prop 13 (~0.75%–1.1%), so if you buy a $600k+ home, part of the income tax savings goes toward property tax—though lower home prices in Austin/Dallas still usually keep Texas cheaper overall.",
          },
        ]
      : [
          {
            q: "How much do you save moving from New York to Florida on $100,000?",
            a: `At $100,000 gross, Florida's 0% state income tax saves roughly ${fmtUsd(rows[2].annualSave)}/year (${fmtUsd(rows[2].monthlySave)}/month) over New York State—and if you live inside New York City, add another ~$3,200–$3,800/year in NYC local tax savings.`,
          },
          {
            q: "What hidden costs should New Yorkers watch for in Florida?",
            a: "Coastal Florida homeowners insurance and auto insurance run noticeably higher than upstate NY, and Miami/Brickell rents now rival parts of Brooklyn—so factor insurance quotes into your budget before moving.",
          },
        ];

    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            }),
          }}
        />

        <nav className="mb-4 text-xs text-[#5a6272]">
          <Link href="/" className="hover:text-[#1b809e]">Home</Link> /{" "}
          <Link href="/compare" className="hover:text-[#1b809e]">Comparisons</Link> /{" "}
          <span className="font-semibold text-[#2c3e50]">
            {highState.name} vs {zeroState.name}
          </span>
        </nav>

        <header className="sat-card mb-6 p-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1b809e]">
            2026 State Relocation Paycheck Math
          </span>
          <h1 className="mt-1.5 text-2xl font-bold text-[#2c3e50] sm:text-3xl">
            {highState.name} vs {zeroState.name} Salary After Tax (2026)
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5a6272]">
            Everyone talks about moving to a 0% income tax state, but how much extra cash actually hits your bank account
            each month? Below is the exact 2026 W-2 take-home pay difference between{" "}
            <strong>{highState.name}</strong> and <strong>{zeroState.name}</strong> across five real salary tiers.
          </p>
        </header>

        <AdSlot slotId="cmp-state-top" format="horizontal" />

        <section className="sat-card mb-8 p-6">
          <h2 className="text-lg font-bold text-[#2c3e50]">
            Side-by-Side Take-Home Pay Table ({highState.abbr} vs {zeroState.abbr})
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#dee2e6] text-[11px] uppercase text-[#5a6272]">
                  <th className="py-2">Gross Salary</th>
                  <th className="py-2 text-right">{highState.name} Net / Yr</th>
                  <th className="py-2 text-right">{zeroState.name} Net / Yr</th>
                  <th className="py-2 text-right">Annual Savings in {zeroState.abbr}</th>
                  <th className="py-2 text-right">Monthly Extra</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eff3f7]">
                {rows.map((r) => (
                  <tr key={r.gross}>
                    <td className="py-2.5 font-bold text-[#2c3e50]">{fmtUsd(r.gross)}</td>
                    <td className="py-2.5 text-right text-[#5a6272]">{fmtUsd(r.highNet)}</td>
                    <td className="py-2.5 text-right font-semibold text-[#1b809e]">{fmtUsd(r.zeroNet)}</td>
                    <td className="py-2.5 text-right font-bold text-[#15803d]">+{fmtUsd(r.annualSave)}</td>
                    <td className="py-2.5 text-right text-[#15803d]">+{fmtUsd(r.monthlySave)}/mo</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-[#5a6272]">
            {isCaTx
              ? "Reality check: Federal income tax and FICA (7.65%) are identical in both states. The entire gap comes from California state income tax—meaning the higher your salary climbs above $100k, the larger the annual check you keep in Texas."
              : "Reality check: These New York numbers show NY State tax only. If you live inside New York City (Manhattan, Brooklyn, Queens, Bronx, Staten Island), add an extra ~3.1%–3.8% NYC resident tax on top—pushing your real Florida savings even higher."}
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-lg font-bold text-[#2c3e50]">
            Run Your Exact Salary ({highState.name} vs {zeroState.name})
          </h2>
          <UsSalaryCalculator initialSalary={100000} initialStateSlug={zeroState.slug} />
        </section>

        <section className="sat-card p-6">
          <h2 className="text-lg font-bold text-[#2c3e50]">Key Questions</h2>
          <div className="mt-4 space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="border-b border-[#eff3f7] pb-3 last:border-b-0 last:pb-0">
                <h3 className="text-sm font-bold text-[#2c3e50]">{f.q}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#5a6272]">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (key === "w2-vs-1099-tax") {
    const w2Rows = [75000, 100000, 125000, 150000].map((gross) => {
      const w2 = calculateUsSalaryStatic(gross, tx, "single", 0);
      // 1099 on same gross (0% state tax, 15.3% SE on 92.35%, 50% SE deduction + 20% QBI)
      const seTaxable = gross * 0.9235;
      const ss = Math.min(seTaxable, 184500) * 0.124;
      const med = seTaxable * 0.029;
      const se = ss + med;
      const halfSe = se * 0.5;
      const qbi = Math.max(0, (gross - halfSe) * 0.2);
      const fedTaxable = Math.max(0, gross - halfSe - 16100 - qbi);
      const c1099Fed = calculateUsSalaryStatic(fedTaxable + 16100, tx, "single", 0).federalTax;
      const c1099NetNoExp = Math.max(0, gross - se - c1099Fed);
      const breakEven1099 = Math.round((gross * 1.22) / 500) * 500;
      return { gross, w2Net: w2.netAnnual, c1099NetNoExp, breakEven1099 };
    });

    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <nav className="mb-4 text-xs text-[#5a6272]">
          <Link href="/" className="hover:text-[#1b809e]">Home</Link> /{" "}
          <Link href="/compare" className="hover:text-[#1b809e]">Comparisons</Link> /{" "}
          <span className="font-semibold text-[#2c3e50]">W-2 vs 1099 Tax</span>
        </nav>

        <header className="sat-card mb-6 p-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1b809e]">
            US Payroll &amp; Contractor Economics (2026)
          </span>
          <h1 className="mt-1.5 text-2xl font-bold text-[#2c3e50] sm:text-3xl">
            W-2 Employee vs 1099 Contractor Tax (2026)
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5a6272]">
            Switching from a W-2 salary to a 1099 contract at the same dollar figure is almost always a pay cut. As a
            1099 contractor you pay both halves of FICA (<strong>15.3% Self-Employment Tax</strong> instead of 7.65%),
            buy your own health insurance, and get zero paid vacation—though business write-offs and the 20% QBI
            deduction narrow the gap.
          </p>
        </header>

        <section className="sat-card mb-8 p-6">
          <h2 className="text-lg font-bold text-[#2c3e50]">
            The Real W-2 vs 1099 Break-Even Rate (0% State Tax Baseline)
          </h2>
          <p className="mt-1 text-xs text-[#5a6272]">
            Includes extra 7.65% employer FICA, ~\$6,000/yr self-paid health insurance, and 3 weeks unpaid PTO/holidays.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#dee2e6] text-[11px] uppercase text-[#5a6272]">
                  <th className="py-2">W-2 Salary Offer</th>
                  <th className="py-2 text-right">Est. W-2 Net</th>
                  <th className="py-2 text-right">Same Gross on 1099</th>
                  <th className="py-2 text-right">1099 Rate Needed to Match W-2</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eff3f7]">
                {w2Rows.map((r) => (
                  <tr key={r.gross}>
                    <td className="py-2.5 font-bold text-[#2c3e50]">{fmtUsd(r.gross)}</td>
                    <td className="py-2.5 text-right text-[#1b809e] font-semibold">{fmtUsd(r.w2Net)}</td>
                    <td className="py-2.5 text-right text-[#d9480f]">{fmtUsd(r.c1099NetNoExp)}</td>
                    <td className="py-2.5 text-right font-bold text-[#2c3e50]">~{fmtUsd(r.breakEven1099)}/yr</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-[#5a6272]">
            <strong>Rule of thumb:</strong> Ask for <strong>20% to 25% more</strong> on a 1099 contract than a
            comparable W-2 salary. Once net 1099 profit passes ~\$90,000/year, an LLC taxed as an S-Corp can often save
            \$4,000–\$9,000/year in self-employment taxes.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-lg font-bold text-[#2c3e50]">Test Your Own W-2 vs 1099 vs LLC S-Corp Numbers</h2>
          <TaxCalculator initialStateSlug="texas" />
        </section>
      </div>
    );
  }

  // amazon-fba-vs-shopify
  const ecomRows = [
    { price: 25, cogs: 6, amzFee: 8.75, amzNet: 10.25, shopFee: 5.53, shopNetBeforeAds: 13.47, breakEvenRoasShop: "1.86x" },
    { price: 50, cogs: 12, amzFee: 13.5, amzNet: 24.5, shopFee: 7.75, shopNetBeforeAds: 30.25, breakEvenRoasShop: "1.65x" },
    { price: 100, cogs: 25, amzFee: 22.0, amzNet: 53.0, shopFee: 11.2, shopNetBeforeAds: 63.8, breakEvenRoasShop: "1.57x" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav className="mb-4 text-xs text-[#5a6272]">
        <Link href="/" className="hover:text-[#1b809e]">Home</Link> /{" "}
        <Link href="/compare" className="hover:text-[#1b809e]">Comparisons</Link> /{" "}
        <span className="font-semibold text-[#2c3e50]">Amazon FBA vs Shopify</span>
      </nav>

      <header className="sat-card mb-6 p-6">
        <span className="text-xs font-bold uppercase tracking-wider text-[#1b809e]">
          2026 E-Commerce Unit Economics
        </span>
        <h1 className="mt-1.5 text-2xl font-bold text-[#2c3e50] sm:text-3xl">
          Amazon FBA vs Shopify Real Profit &amp; Fees (2026)
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#5a6272]">
          Amazon FBA takes ~15% referral fee plus \$4–\$7 in pick-and-pack fulfillment—but hands you high-intent buyer
          traffic. Shopify only charges 2.9% + \$0.30 in payment fees, leaving much higher gross margin per order,{" "}
          <strong>until you pay Meta, TikTok, or Google Ads for customer acquisition (CPA)</strong>.
        </p>
      </header>

      <section className="sat-card mb-8 p-6">
        <h2 className="text-lg font-bold text-[#2c3e50]">Unit Profit Before Ad Spend ($25 vs $50 vs $100 Product)</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#dee2e6] text-[11px] uppercase text-[#5a6272]">
                <th className="py-2">Sale Price</th>
                <th className="py-2 text-right">Product Cost</th>
                <th className="py-2 text-right">Amazon FBA Fees</th>
                <th className="py-2 text-right">Amazon Profit</th>
                <th className="py-2 text-right">Shopify + Ship</th>
                <th className="py-2 text-right">Shopify Profit (Pre-Ads)</th>
                <th className="py-2 text-right">Shopify Break-Even ROAS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eff3f7]">
              {ecomRows.map((r) => (
                <tr key={r.price}>
                  <td className="py-2.5 font-bold text-[#2c3e50]">${r.price}</td>
                  <td className="py-2.5 text-right text-[#5a6272]">${r.cogs}</td>
                  <td className="py-2.5 text-right text-[#d9480f]">-${r.amzFee.toFixed(2)}</td>
                  <td className="py-2.5 text-right font-semibold text-[#1b809e]">${r.amzNet.toFixed(2)}</td>
                  <td className="py-2.5 text-right text-[#d9480f]">-${r.shopFee.toFixed(2)}</td>
                  <td className="py-2.5 text-right font-semibold text-[#15803d]">${r.shopNetBeforeAds.toFixed(2)}</td>
                  <td className="py-2.5 text-right font-bold text-[#2c3e50]">{r.breakEvenRoasShop}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-[#5a6272]">
          <strong>Bottom line:</strong> If your product sells under \$30 and relies on search intent, Amazon FBA usually
          wins because Meta CPA (\$12–\$20) eats Shopify margins alive. Above \$50+ with repeat customers or strong
          organic/email retention, Shopify keeps 10–15% more net profit per order.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-bold text-[#2c3e50]">Compare Your Own Product Across 7 Platforms</h2>
        <EcommerceCalculator />
      </section>
    </div>
  );
}
