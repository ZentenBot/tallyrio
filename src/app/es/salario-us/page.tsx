import type { Metadata } from "next";
import Link from "next/link";
import UsSalaryCalculator from "@/components/calculators/UsSalaryCalculator";
import AdSlot from "@/components/AdSlot";
import EditorialSection from "@/components/EditorialSection";

export const metadata: Metadata = {
  title: "Calculadora de Salario Neto USA 2026 (50 Estados, W-2 y 401k)",
  description:
    "Calcula tu salario neto en Estados Unidos (California, Texas, Florida, Nueva York) después de impuestos federales, estatales, Seguro Social (FICA) y aportes 401(k).",
  alternates: {
    canonical: "/es/salario-us",
    languages: {
      en: "/us-salary",
      fr: "/fr/salaire-us",
      es: "/es/salario-us",
    },
  },
};

export default function EsSalarioUsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="text-[#5a6272]">
          <Link href="/es" className="hover:text-[#1b809e]">Inicio (ES)</Link> /{" "}
          <span className="font-semibold text-[#2c3e50]">Salario Neto USA</span>
        </div>
        <Link href="/us-salary" className="font-semibold text-[#1b809e] hover:underline">
          View in English &rarr;
        </Link>
      </div>

      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-[#1b809e]">
          Empleados W-2 en Estados Unidos &middot; USD ($)
        </span>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#2c3e50] sm:text-3xl">
          🇺🇸 Calculadora de Salario Neto en Estados Unidos (2026)
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[#5a6272]">
          Descubre cuánto dinero limpio recibirás al mes, a la quincena o por hora en los 50 estados de USA — incluyendo impuestos federales, estatales, FICA, seguro médico y 401(k).
        </p>
      </div>

      <AdSlot slotId="es-us-top" format="horizontal" />
      <UsSalaryCalculator />
      <AdSlot slotId="es-us-mid" format="in-article" />

      <EditorialSection
        title="Calculadora de Salario Neto en Estados Unidos (2026)"
        urlPath="/es/salario-us"
        category="tax"
        methodology={[
          "Aplica los tramos del impuesto federal sobre la renta 2026, Seguro Social (6.2%), Medicare (1.45%) y el impuesto estatal del estado elegido.",
          "Incluye deducciones antes de impuestos como 401(k) y primas de seguro médico (Health Insurance).",
          "Compara automáticamente tu pago neto en estados sin impuesto estatal (Texas, Florida, Nevada, Washington) frente a California o Nueva York.",
        ]}
        workedExample={{
          heading: "Ejemplo: Salario de $75,000 en Texas vs California",
          points: [
            "El impuesto federal y FICA (7.65%) son iguales en ambos estados.",
            "En Texas y Florida el impuesto estatal sobre el salario es 0%, mientras que en California puede superar el 6%–9.3%.",
            "Con el mismo sueldo bruto, un empleado en Texas o Florida conserva entre $3,500 y $5,500 netos adicionales al año.",
          ],
        }}
        faqs={[
          {
            q: "¿Qué estados de Estados Unidos no cobran impuesto estatal sobre el salario?",
            a: "Texas, Florida, Nevada, Washington, Alaska, Tennessee, Dakota del Sur, Wyoming y New Hampshire no cobran impuesto estatal sobre los ingresos salariales.",
          },
          {
            q: "¿Qué es el impuesto FICA en mi cheque de pago (paycheck)?",
            a: "FICA suma 7.65% de tu salario bruto: 6.2% para Seguro Social (Social Security) y 1.45% para Medicare.",
          },
        ]}
      />
    </div>
  );
}
