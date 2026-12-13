import type { Metadata } from "next";
import EcommerceCalculator from "@/components/calculators/EcommerceCalculator";
import AdSlot from "@/components/AdSlot";
import EditorialSection from "@/components/EditorialSection";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "E-Commerce Profit & Marketplace Fee Calculator (Amazon, Etsy, Shopify, TikTok)",
  description:
    "Calculate net profit per unit, profit margin, ROI, and break-even ROAS across Amazon FBA, Etsy, Shopify, TikTok Shop, eBay, Stripe, and PayPal with side-by-side comparison.",
  alternates: {
    canonical: "/ecommerce",
    languages: {
      en: "/ecommerce",
      fr: "/fr/ecommerce",
      es: "/es/ecommerce",
    },
  },
};

export default function EcommercePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        eyebrowEn="E-Commerce & Seller Suite"
        eyebrowFr="E-Commerce & Vendeurs"
        eyebrowEs="E-Commerce y Vendedores"
        titleEn="E-Commerce Profit & Marketplace Fee Calculator"
        titleFr="Calculateur de Marge & Frais E-Commerce"
        titleEs="Calculadora de Margen y Comisiones E-Commerce"
        descEn="Compare exact marketplace fees, payment processing charges, net profit margins, and break-even ad ROAS across Amazon FBA, Etsy, Shopify, TikTok Shop, eBay, Stripe, and PayPal."
        descFr="Comparez vos commissions plateformes, frais Stripe/PayPal, marges nettes et ROAS seuil sur Amazon FBA, Etsy, Shopify, TikTok Shop, eBay, Stripe et PayPal."
        descEs="Compara comisiones exactas de plataforma, cargos de pago, margen neto y ROAS de equilibrio en Amazon FBA, Etsy, Shopify, TikTok Shop, eBay, Stripe y PayPal."
      />

      <AdSlot slotId="ecom-top" format="horizontal" />
      <EcommerceCalculator />
      <AdSlot slotId="ecom-mid" format="in-article" />

      <EditorialSection
        title="E-Commerce Profit & Marketplace Fee Calculator"
        urlPath="/ecommerce"
        category="ecommerce"
        methodology={[
          "Applies each platform's published US referral fee percentage, payment gateway percentage, per-order fixed fee, and listing fee.",
          "Net Profit per Unit = Selling Price − (COGS + Shipping/FBA + Ad Spend/CPA + Total Platform Fees).",
          "Break-Even ROAS shows the minimum Return on Ad Spend required so your paid ads do not lose money on each sale.",
          "Use Reverse Pricing Mode to enter your target net profit per unit and instantly calculate the exact retail price required.",
        ]}
        workedExample={{
          heading: "Example: $39.99 Product on Amazon FBA vs Shopify",
          points: [
            "On Amazon FBA (15% referral = $6.00 + $4.75 fulfillment), marketplace & fulfillment take ~$10.75/unit.",
            "On Shopify Basic (2.9% + $0.30 = $1.46 payment fee), platform fees are much lower — though you drive your own ad traffic.",
            "Comparing both side-by-side reveals whether Amazon's organic traffic outweighs its higher referral fee for your product margin.",
          ],
        }}
        faqs={[
          {
            q: "What is a good break-even ROAS for e-commerce ads?",
            a: "A lower break-even ROAS (such as 1.5x to 2.2x) means healthier margins and easier scaling on Meta, Google, or TikTok ads. If your break-even ROAS is above 3.0x, consider raising price or lowering COGS.",
          },
          {
            q: "Does the Etsy fee include Etsy Payments and listing fees?",
            a: "Yes. Our Etsy preset automatically combines the 6.5% transaction fee, 3% + $0.25 Etsy Payments fee, and the $0.20 per-listing fee.",
          },
        ]}
      />
    </div>
  );
}
