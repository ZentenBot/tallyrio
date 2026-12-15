import type { Metadata } from "next";
import GreenRoiCalculator from "@/components/calculators/GreenRoiCalculator";
import AdSlot from "@/components/AdSlot";
import EditorialSection from "@/components/EditorialSection";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "EV Savings Calculator & Solar Payback Calculator (2026 — All 50 US States)",
  description:
    "Free EV savings calculator and solar payback calculator for 2026. Compare 5-year electric vehicle vs gas savings and home solar ROI with the 30% Federal Tax Credit across all 50 US states.",
  keywords: [
    "ev savings calculator",
    "solar payback calculator",
    "solar panel roi calculator",
    "electric car vs gas savings calculator",
  ],
  alternates: { canonical: "/green" },
};

export default function GreenPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        eyebrowEn="Green Energy & Mobility Suite"
        eyebrowFr="Énergie Solaire & Véhicules Électriques"
        eyebrowEs="Energía Solar y Autos Eléctricos"
        titleEn="EV Savings Calculator & Solar Payback ROI (50 US States)"
        titleFr="Calculateur Rentabilité Solaire & VE vs Essence"
        titleEs="Calculadora de Paneles Solares y Auto Eléctrico vs Gasolina (USA)"
        descEn="Pre-loaded with all 50 US states' average electricity rates, gas prices, peak sun hours, state solar rebates, and the 30% Federal Clean Energy Credit."
        descFr="Pré-chargé avec les tarifs d'électricité, prix de l'essence, heures d'ensoleillement, aides locales et le crédit fédéral de 30% dans les 50 États."
        descEs="Incluye tarifas eléctricas promedio, precio de gasolina, horas de sol, incentivos estatales y el crédito federal del 30% en los 50 estados de USA."
      />

      <AdSlot slotId="green-top" format="horizontal" />
      <GreenRoiCalculator />
      <AdSlot slotId="green-mid" format="in-article" />

      <EditorialSection
        title="US Solar Panel ROI & EV vs Gas Savings Calculator"
        urlPath="/green"
        category="green"
        methodology={[
          "Solar Net Cost subtracts the 30% Federal Investment Tax Credit (ITC) and estimated state-level solar incentives from your gross installed price.",
          "Annual Solar Production estimates kWh output using System Size (kW) × Local Peak Sun Hours × 365 × 0.80 real-world derate factor.",
          "EV vs Gas compares annual gasoline spend (Miles ÷ MPG × State Gas Price) against home EV charging (Miles ÷ mi/kWh × State Utility Rate) plus estimated annual maintenance savings.",
        ]}
        workedExample={{
          heading: "Example: 7 kW Home Solar in California",
          points: [
            "At $2.85/W, a 7 kW system costs $19,950 gross.",
            "The 30% Federal Tax Credit cuts $5,985 off the cost, plus state incentives reduce net cost further.",
            "With California's ~31.5¢/kWh utility rates, payback is typically under 5.5 years with $40,000+ in 25-year lifetime savings.",
          ],
        }}
        faqs={[
          {
            q: "How does the 30% Federal Solar Tax Credit (ITC) work?",
            a: "Under the Residential Clean Energy Credit, eligible US homeowners can claim 30% of total installed solar system cost directly against their federal income tax liability.",
          },
          {
            q: "Does an EV really save money in states with high electricity rates?",
            a: "Even in high-utility states like California, high gas prices ($4.50+/gal) and lower EV maintenance costs typically generate $1,000–$1,800 per year in savings — especially if paired with home solar.",
          },
        ]}
      />
    </div>
  );
}
