import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Tax, Salary & E-Commerce Comparisons (2026) — TallyRio",
  description:
    "Side-by-side 2026 financial comparisons with exact math: California vs Texas salary, New York vs Florida take-home pay, W-2 vs 1099 contractor taxes, and Amazon FBA vs Shopify profit.",
  alternates: { canonical: "/compare" },
};

const COMPARISONS = [
  {
    slug: "california-vs-texas-salary",
    badge: "US Relocation",
    title: "California vs Texas Salary After Tax (2026)",
    desc: "Exact take-home pay comparison across $60k, $85k, $100k, $150k, and $200k—plus property tax and rent reality.",
  },
  {
    slug: "new-york-vs-florida-salary",
    badge: "East Coast Move",
    title: "New York vs Florida Take-Home Pay (2026)",
    desc: "How much you actually save moving from NY (and NYC local tax) to 0% state tax Florida across 5 salary brackets.",
  },
  {
    slug: "w2-vs-1099-tax",
    badge: "Career & Tax",
    title: "W-2 Employee vs 1099 Contractor Tax (2026)",
    desc: "The real self-employment tax math, QBI 20% deduction, and the exact 1099 rate premium you need to match a W-2 offer.",
  },
  {
    slug: "amazon-fba-vs-shopify",
    badge: "E-Commerce",
    title: "Amazon FBA vs Shopify Real Profit & Fees (2026)",
    desc: "True unit economics on $25, $50, and $100 products—comparing 15% referral + FBA pick-and-pack vs Shopify + paid ads.",
  },
];

export default function CompareIndexPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-[#1b809e]">
          Side-by-Side Financial Benchmarks
        </span>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#2c3e50] sm:text-3xl">
          2026 Salary, Tax &amp; E-Commerce Comparisons
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#5a6272]">
          Real numbers calculated from 2026 IRS brackets, state tax schedules, and marketplace fee tables—paired with interactive calculators.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {COMPARISONS.map((c) => (
          <Link
            key={c.slug}
            href={`/compare/${c.slug}`}
            className="sat-card group flex flex-col justify-between p-6 transition hover:border-[#1b809e]"
          >
            <div>
              <span className="rounded bg-[#eaf4fa] px-2.5 py-0.5 text-[11px] font-bold text-[#1b809e]">
                {c.badge}
              </span>
              <h2 className="mt-3 text-lg font-bold text-[#2c3e50] group-hover:text-[#1b809e]">
                {c.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#5a6272]">{c.desc}</p>
            </div>
            <div className="mt-4 flex items-center gap-1 border-t border-[#eff3f7] pt-3 text-xs font-bold text-[#1b809e] group-hover:text-[#f2690d]">
              See Full Comparison <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
