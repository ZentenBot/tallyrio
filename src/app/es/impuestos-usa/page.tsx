import type { Metadata } from "next";
import Link from "next/link";
import TaxCalculator from "@/components/calculators/TaxCalculator";
import AdSlot from "@/components/AdSlot";
import EditorialSection from "@/components/EditorialSection";

export const metadata: Metadata = {
  title: "Calculadora de Impuestos 1099 y Freelance USA 2026 (Todos los Estados)",
  description:
    "Calcula tus impuestos 1099-NEC, Self-Employment Tax (15.3%), impuestos federales, estatales y pagos trimestrales al IRS en los 50 estados de Estados Unidos.",
  alternates: {
    canonical: "/es/impuestos-usa",
    languages: {
      en: "/tax",
      es: "/es/impuestos-usa",
    },
  },
};

export default function EsImpuestosUsaPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="text-[#5a6272]">
          <Link href="/es" className="hover:text-[#1b809e]">Inicio (ES)</Link> /{" "}
          <span className="font-semibold text-[#2c3e50]">Impuestos 1099 USA</span>
        </div>
        <Link href="/tax" className="font-semibold text-[#1b809e] hover:underline">
          View in English &rarr;
        </Link>
      </div>

      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-[#1b809e]">
          Contratistas 1099, LLC &amp; Negocios USA &middot; USD ($)
        </span>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#2c3e50] sm:text-3xl">
          🧾 Calculadora de Impuestos 1099 y Negocios en USA (2026)
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[#5a6272]">
          Calcula cuánto apartar para el IRS cada trimestre si trabajas por cuenta propia (Uber, DoorDash, construcción, consultoría o LLC) en California, Texas, Florida, Nueva York y los 50 estados.
        </p>
      </div>

      <AdSlot slotId="es-tax-top" format="horizontal" />
      <TaxCalculator initialStateSlug="california" />
      <AdSlot slotId="es-tax-mid" format="in-article" />

      <EditorialSection
        title="Calculadora de Impuestos 1099 y Negocios en USA (2026)"
        urlPath="/es/impuestos-usa"
        category="tax"
        methodology={[
          "Calcula el Self-Employment Tax (15.3% sobre el 92.35% de la ganancia neta 1099) más la deducción del 50% del impuesto de trabajo por cuenta propia.",
          "Aplica la deducción estándar federal, la deducción QBI del 20% para negocios elegibles y las tasas estatales de los 50 estados.",
          "Estima tus pagos trimestrales estimados (Form 1040-ES) y compara si una LLC con elección S-Corp reduce tu carga fiscal.",
        ]}
        workedExample={{
          heading: "Regla práctica para contratistas 1099 en USA",
          points: [
            "Descuenta siempre tus gastos deducibles (millaje, equipo, software, oficina en casa) antes de calcular el impuesto.",
            "Aparta entre 25% y 30% de tu ganancia neta en una cuenta separada para los pagos trimestrales al IRS.",
          ],
        }}
        faqs={[
          {
            q: "¿Cuánto se paga de impuestos con formulario 1099 en Estados Unidos?",
            a: "Como trabajador independiente 1099 pagas 15.3% de Self-Employment Tax (Seguro Social y Medicare) más tu tramo de impuesto federal y el impuesto de tu estado.",
          },
          {
            q: "¿Cuándo se hacen los pagos trimestrales al IRS?",
            a: "Normalmente el 15 de abril, 15 de junio, 15 de septiembre y 15 de enero del año siguiente.",
          },
        ]}
      />
    </div>
  );
}
