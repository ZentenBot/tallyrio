import type { Metadata } from "next";
import Link from "next/link";
import EcommerceCalculator from "@/components/calculators/EcommerceCalculator";
import AdSlot from "@/components/AdSlot";
import EditorialSection from "@/components/EditorialSection";

export const metadata: Metadata = {
  title: "Calculateur de Marge & Frais E-Commerce 2026 (Amazon FBA, Shopify, Etsy, TikTok Shop)",
  description:
    "Calculez votre bénéfice net par produit, votre marge et votre ROAS de rentabilité sur Amazon FBA, Shopify, Etsy, TikTok Shop, eBay, Stripe et PayPal.",
  alternates: {
    canonical: "/fr/ecommerce",
    languages: {
      en: "/ecommerce",
      fr: "/fr/ecommerce",
      es: "/es/ecommerce",
    },
  },
};

export default function FrEcommercePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="text-[#5a6272]">
          <Link href="/fr" className="hover:text-[#1b809e]">Accueil (FR)</Link> /{" "}
          <span className="font-semibold text-[#2c3e50]">Marge E-Commerce</span>
        </div>
        <Link href="/ecommerce" className="font-semibold text-[#1b809e] hover:underline">
          View in English &rarr;
        </Link>
      </div>

      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-[#1b809e]">
          Vendeurs E-Commerce &amp; Dropshipping
        </span>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#2c3e50] sm:text-3xl">
          🛒 Calculateur de Marge &amp; Frais E-Commerce (2026)
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[#5a6272]">
          Comparez côte à côte vos commissions plateformes, frais Stripe/PayPal, coûts publicitaires (CPA) et votre ROAS seuil de rentabilité.
        </p>
      </div>

      <AdSlot slotId="fr-ecom-top" format="horizontal" />
      <EcommerceCalculator />
      <AdSlot slotId="fr-ecom-mid" format="in-article" />

      <EditorialSection
        title="Calculateur de Marge & Frais E-Commerce"
        urlPath="/fr/ecommerce"
        category="ecommerce"
        methodology={[
          "Intègre les commissions officielles d'Amazon FBA (15%), Etsy (6,5% + 3% + 0,45$), Shopify Payments (2,9% + 0,30$), TikTok Shop (8%) et PayPal.",
          "Calcule votre ROAS Seuil (Break-Even ROAS) pour savoir immédiatement si vos campagnes Meta, Google ou TikTok Ads sont rentables.",
          "Activez le mode Reverse Pricing pour déterminer le prix de vente exact à partir de votre objectif de bénéfice net.",
        ]}
        workedExample={{
          heading: "Conseil pour E-Commerçants Francophones",
          points: [
            "Visez un ROAS seuil inférieur à 2,0x afin de garder de la marge pour absorber la hausse des CPM publicitaires.",
            "Comparez toujours Amazon FBA vs Shopify sur votre produit avant d'investir dans le stock initial.",
          ],
        }}
        faqs={[
          {
            q: "Qu'est-ce que le Break-Even ROAS (ROAS seuil) ?",
            a: "C'est le retour sur dépenses publicitaires minimum nécessaire pour ne pas perdre d'argent sur une vente. Si votre ROAS seuil est de 1,8x et que vos pubs génèrent 2,5x, vous êtes rentable.",
          },
        ]}
      />
    </div>
  );
}
