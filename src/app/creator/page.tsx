import type { Metadata } from "next";
import CreatorCalculator from "@/components/calculators/CreatorCalculator";
import AdSlot from "@/components/AdSlot";
import EditorialSection from "@/components/EditorialSection";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "YouTube Money Calculator & TikTok Money Calculator (2026 RPM & Sponsor Rates)",
  description:
    "Free YouTube money calculator and TikTok money calculator for 2026. Check how much YouTube pays per 1,000 views by niche RPM, estimate brand sponsorship rates, and calculate after-tax creator income.",
  keywords: [
    "youtube money calculator",
    "tiktok money calculator",
    "how much does youtube pay per 1000 views",
    "youtube rpm calculator",
    "creator earnings calculator",
  ],
  alternates: { canonical: "/creator" },
};

export default function CreatorPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        eyebrowEn="Creator Economy Suite"
        eyebrowFr="Économie des Créateurs"
        eyebrowEs="Economía de Creadores"
        titleEn="YouTube Money Calculator & TikTok Earnings Estimator (2026)"
        titleFr="Calculateur de Revenus Créateurs, Sponsors & Impôts"
        titleEs="Calculadora de Ingresos de Creadores, Patrocinios e Impuestos"
        descEn="Model realistic Tier-1 AdSense/platform payouts, brand sponsorship pricing, and tax reserves across YouTube Long-Form, Shorts, TikTok, Instagram Reels, and Substack."
        descFr="Estimez vos revenus AdSense/plateformes, tarifs de sponsoring et provisions fiscales sur YouTube, Shorts, TikTok, Instagram Reels et Substack."
        descEs="Estima tus ingresos de AdSense, tarifas de patrocinios y reserva fiscal en YouTube, Shorts, TikTok, Instagram Reels y Substack."
      />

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
