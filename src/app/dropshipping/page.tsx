import type { Metadata } from "next";
import DropshippingCalculator from "@/components/calculators/DropshippingCalculator";
import AdSlot from "@/components/AdSlot";
import EditorialSection from "@/components/EditorialSection";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Dropshipping & Etsy POD Profit Calculator (2026) — Break-Even ROAS, UK VAT & Canada HST",
  description:
    "Free 2026 dropshipping profit margin & break-even ROAS calculator for Shopify (AliExpress/CJ/Zendrop), Etsy Printify/Printful POD (with Offsite Ads), TikTok Shop, eBay & Walmart across US ($), UK (£ + 20% VAT), Canada (C$ + GST/HST), and Australia (A$ + 10% GST).",
  keywords: [
    "dropshipping profit calculator",
    "shopify dropshipping profit calculator",
    "etsy printify profit calculator",
    "break even roas calculator dropshipping",
    "dropshipping calculator uk vat",
    "dropshipping profit calculator australia gst",
    "dropshipping profit calculator canada hst",
    "etsy offsite ads fee calculator",
  ],
  alternates: { canonical: "/dropshipping" },
};

export default function DropshippingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        eyebrowEn="Dropshipping & Print-on-Demand Suite"
        eyebrowFr="Dropshipping & Print-on-Demand"
        eyebrowEs="Dropshipping y Print-on-Demand"
        titleEn="Dropshipping & POD Profit Margin + Break-Even ROAS Calculator"
        titleFr="Calculateur de Marge Dropshipping & ROAS"
        titleEs="Calculadora de Margen Dropshipping y ROAS"
        descEn="Model true net profit per order, break-even ROAS, 20% margin target ROAS, return/refund buffers, and UK VAT / Australia GST across Shopify Dropshipping, Etsy Printify/Printful POD, TikTok Shop, eBay, and Walmart."
        descFr="Calculez votre bénéfice net réel, ROAS seuil, taux de retour et TVA/GST pour Shopify, Etsy POD, TikTok Shop et eBay."
        descEs="Calcula tu ganancia neta real, ROAS de equilibrio y devoluciones en Shopify, Etsy POD, TikTok Shop y eBay."
      />

      <AdSlot slotId="ds-top" format="horizontal" />
      <DropshippingCalculator />
      <AdSlot slotId="ds-mid" format="in-article" />

      <EditorialSection
        title="Dropshipping & Print-on-Demand Profit Calculator"
        urlPath="/dropshipping"
        category="ecommerce"
        methodology={[
          "Computes True Net Profit = Retail Price − (Supplier COGS + Supplier Shipping + Platform/Payment Fees + Included UK VAT/AU GST + Return/Refund Buffer + Paid Ad CPA).",
          "Break-Even ROAS = Retail Price / (Profit Before Ads). If your live Meta or TikTok ad ROAS stays above this number, every order generates positive cash flow.",
          "Target 20% Margin ROAS shows the ad efficiency needed to keep a healthy 20% net profit margin after all costs.",
          "Switch to Reverse Pricing Mode to enter your desired net profit per order and instantly compute the minimum retail price required.",
        ]}
        workedExample={{
          heading: "Example: $39.99 Shopify Dropshipping Product (US)",
          points: [
            "Supplier COGS ($8.50) + Shipping ($4.50) + Shopify Payments ($1.46) + 5% Refund Buffer ($2.00) leaves $23.53 before ads.",
            "Break-Even ROAS is $39.99 / $23.53 = 1.70x. At $11.00 Meta/TikTok CPA, you net $12.53/order (31.3% margin), or ~$3,064/month at 250 orders after $69 store/apps overhead.",
          ],
        }}
        faqs={[
          {
            q: "Why should dropshippers include a 5%–10% return/refund buffer?",
            a: "Lost packages, damaged AliExpress/CJ items, and chargebacks quietly erase 5% to 10% of gross revenue in dropshipping. Factoring a refund reserve upfront prevents scaling unprofitable ad sets.",
          },
          {
            q: "How do UK VAT (20%) and Australia GST (10%) affect dropshipping prices?",
            a: "In the UK and Australia, retail prices are typically VAT/GST-inclusive. When you sell a £40 product in the UK as a VAT-registered seller, £6.67 (1/6th of retail) goes to HMRC before you deduct COGS, fees, or ads.",
          },
          {
            q: "Can I use this for Etsy Printify or Printful Print-on-Demand?",
            a: "Yes. Select 'Etsy Print-on-Demand (Printify / Printful)' to automatically apply Etsy's 6.5% transaction fee, regional Etsy Payments fee (3% US/CA/AU or 4% UK), listing fee, and optional 12%/15% Etsy Offsite Ads fee on top of your Printify/Printful base and shipping costs.",
          },
          {
            q: "What is a good net profit margin and ROAS for dropshipping in 2026?",
            a: "Healthy dropshipping stores target 15% to 30% true net profit margin after COGS, shipping, payment fees, refunds, and ads. Most profitable Meta and TikTok ad accounts aim for a 2.5x–3.5x+ ROAS (comfortably above a 1.6x–2.0x break-even ROAS).",
          },
          {
            q: "When do dropshippers need to register for UK VAT, Australia GST, or Canada GST/HST?",
            a: "Standard registration thresholds are £90,000 taxable turnover in the UK (note: overseas sellers shipping into the UK or using UK fulfillment may have £0 threshold rules), A$75,000 in Australia, and C$30,000 over four consecutive quarters in Canada (Small Supplier rule). Always verify cross-border marketplace collection rules with a local accountant.",
          },
          {
            q: "AliExpress vs CJdropshipping vs Zendrop: how do supplier shipping fees impact break-even ROAS?",
            a: "Every extra $3–$5 in supplier shipping directly shrinks your pre-ad profit per order, pushing Break-Even ROAS up from ~1.6x to 2.0x+. Faster US/UK/AU local warehouse shipping (CJ/Zendrop) often costs slightly more per unit but cuts refund/chargeback rates in half.",
          },
        ]}
      />
    </div>
  );
}
