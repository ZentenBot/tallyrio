import type { Metadata } from "next";
import Link from "next/link";
import EcommerceCalculator from "@/components/calculators/EcommerceCalculator";
import AdSlot from "@/components/AdSlot";
import EditorialSection from "@/components/EditorialSection";

export const metadata: Metadata = {
  title: "Calculadora de Margen y Comisiones E-Commerce 2026 (Amazon FBA, Shopify, Etsy)",
  description:
    "Calcula tu ganancia neta por producto, margen real y ROAS mínimo rentable en Amazon FBA, Shopify, Etsy, TikTok Shop, eBay, Stripe y PayPal.",
  alternates: {
    canonical: "/es/ecommerce",
    languages: {
      en: "/ecommerce",
      fr: "/fr/ecommerce",
      es: "/es/ecommerce",
    },
  },
};

export default function EsEcommercePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="text-[#5a6272]">
          <Link href="/es" className="hover:text-[#1b809e]">Inicio (ES)</Link> /{" "}
          <span className="font-semibold text-[#2c3e50]">Margen E-Commerce</span>
        </div>
        <Link href="/ecommerce" className="font-semibold text-[#1b809e] hover:underline">
          View in English &rarr;
        </Link>
      </div>

      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-[#1b809e]">
          Vendedores Amazon FBA, Shopify &amp; TikTok Shop
        </span>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#2c3e50] sm:text-3xl">
          🛒 Calculadora de Margen y Comisiones E-Commerce (2026)
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[#5a6272]">
          Compara lado a lado tus comisiones de plataforma, tarifas de Stripe/PayPal, costo por adquisición (CPA) y tu ROAS de punto de equilibrio antes de lanzar anuncios.
        </p>
      </div>

      <AdSlot slotId="es-ecom-top" format="horizontal" />
      <EcommerceCalculator />
      <AdSlot slotId="es-ecom-mid" format="in-article" />

      <EditorialSection
        title="Calculadora de Margen y Comisiones E-Commerce"
        urlPath="/es/ecommerce"
        category="ecommerce"
        methodology={[
          "Incluye comisiones actualizadas de Amazon FBA (15%), Etsy (6.5% + 3% + $0.45), Shopify Payments (2.9% + $0.30), TikTok Shop (8%) y PayPal.",
          "Calcula tu ROAS de Equilibrio (Break-Even ROAS) para saber exactamente si tus anuncios en Meta, Google o TikTok son rentables.",
          "Usa el modo de Precio Inverso para fijar el precio de venta ideal según la ganancia neta que deseas por unidad.",
        ]}
        workedExample={{
          heading: "Consejo para vendedores de E-Commerce",
          points: [
            "Busca un Break-Even ROAS menor a 2.0x para resistir aumentos de CPM en temporada alta.",
            "Compara Amazon FBA contra tu propia tienda Shopify para ver dónde conservas mayor margen neto.",
          ],
        }}
        faqs={[
          {
            q: "¿Qué es el Break-Even ROAS (ROAS de equilibrio)?",
            a: "Es el retorno mínimo sobre la inversión publicitaria necesario para cubrir el costo del producto, envío y comisiones sin perder dinero.",
          },
        ]}
      />
    </div>
  );
}
