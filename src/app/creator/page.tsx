import type { Metadata } from "next";
import CreatorCalculator from "@/components/calculators/CreatorCalculator";
import AdSlot from "@/components/AdSlot";
import EditorialSection from "@/components/EditorialSection";

export const metadata: Metadata = {
  title: "Creator Earnings, Sponsorship Rate & Net Tax Calculator (YouTube, TikTok, Substack)",
  description:
    "Calculate realistic monthly and annual creator income by platform and niche RPM, estimate brand sponsorship rates, and plan your after-tax take-home pay.",
};

export default function CreatorPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-teal-700">Creator Economy Suite</span>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Creator Earnings, Sponsor Rate &amp; Net Tax Calculator
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          Model realistic Tier-1 AdSense/platform payouts, brand sponsorship pricing, and tax reserves across YouTube Long-Form, Shorts, TikTok, Instagram Reels, and Substack.
        </p>
      </div>

      <AdSlot slotId="creator-top" format="horizontal" />
      <CreatorCalculator />
      <AdSlot slotId="creator-mid" format="in-article" />

      <EditorialSection
        title="Creator Earnings, Sponsor Rate & Net Tax Calculator"
        urlPath="/creator"
        category="creator"
        methodology={[
          "Effective RPM adjusts each platform's baseline US/Tier-1 payout by your content niche multiplier (Finance & SaaS earn 2x–3x more per 1,000 views than Gaming).",
          "Brand Sponsorship estimates apply typical US integration CPM benchmarks scaled by your monthly reach and deal volume.",
          "Tax Reserve automatically subtracts your selected self-employment + income tax percentage so you see true spendable take-home pay.",
        ]}
        workedExample={{
          heading: "Example: 250,000 Monthly YouTube Views in Personal Finance",
          points: [
            "At a ~$16.50 US Finance RPM, AdSense alone generates ~$4,125/month.",
            "Adding 2 mid-roll brand integrations can add $3,000–$6,000+/month on top of AdSense.",
            "Setting aside 28% for quarterly taxes ensures zero surprises in April.",
          ],
        }}
        faqs={[
          {
            q: "Why does niche matter more than total views for creator income?",
            a: "Advertisers in Personal Finance, B2B SaaS, and Insurance bid $20–$60 CPM to reach buyers, whereas general entertainment or gaming niches often pay $2–$5 CPM.",
          },
          {
            q: "How should creators price a YouTube or newsletter sponsorship?",
            a: "Most US creators price dedicated integrations at $20–$40 per 1,000 average views (or per 1,000 active newsletter opens) depending on audience purchasing power.",
          },
        ]}
      />
    </div>
  );
}
