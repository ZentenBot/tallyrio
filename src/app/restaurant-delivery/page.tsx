import type { Metadata } from "next";
import RestaurantDeliveryCalculator from "@/components/calculators/RestaurantDeliveryCalculator";
import AdSlot from "@/components/AdSlot";
import EditorialSection from "@/components/EditorialSection";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Uber Eats, DoorDash & Deliveroo Commission Calculator (2026) — Plus Deliverect ROI",
  description:
    "Free 2026 restaurant delivery fee calculator for US ($), UK (£ + 20% VAT), Canada (C$ + GST/HST/QST & BC 20% cap), and Australia (A$ + 10% GST). Calculate Uber Eats, DoorDash, SkipTheDishes, Deliveroo, Just Eat fees, Deliverect ROI & break-even menu markup.",
  keywords: [
    "uber eats commission calculator",
    "doordash commission calculator",
    "deliveroo commission calculator uk",
    "skipthedishes commission calculator canada",
    "restaurant delivery fee calculator",
    "deliverect pricing calculator",
    "menu markup calculator uber eats",
    "just eat commission calculator uk",
    "uber eats fees australia gst",
  ],
  alternates: { canonical: "/restaurant-delivery" },
};

export default function RestaurantDeliveryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        eyebrowEn="Restaurant & Cloud Kitchen Suite"
        eyebrowFr="Restauration & Livraison"
        eyebrowEs="Restaurantes y Delivery"
        titleEn="Restaurant Delivery Commission & Deliverect ROI Calculator"
        titleFr="Calculateur de Commissions Uber Eats, DoorDash & Deliveroo"
        titleEs="Calculadora de Comisiones Uber Eats y DoorDash"
        descEn="Calculate exact per-order profit, break-even menu markup, UK VAT / AU GST commission impact, Deliverect POS middleware ROI, and annual savings from shifting repeat orders to direct ordering."
        descFr="Calculez vos marges nettes par commande, majorations menu, impact TVA et ROI Deliverect sur Uber Eats, DoorDash, Deliveroo et Just Eat."
        descEs="Calcula el margen neto por pedido, ajuste de precios de menú y ahorros de pedidos directos en Uber Eats y DoorDash."
      />

      <AdSlot slotId="rest-top" format="horizontal" />
      <RestaurantDeliveryCalculator />
      <AdSlot slotId="rest-mid" format="in-article" />

      {/* 2026 Quick Rate Table for SEO */}
      <section className="mt-10 rounded-xl border border-[#dee2e6] bg-white p-6">
        <h2 className="text-lg font-bold text-[#2c3e50]">
          2026 Restaurant Delivery App Commission Rates (US, UK, Canada &amp; Australia)
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-[#eff3f7] text-[#2c3e50]">
              <tr>
                <th className="px-3 py-2.5 font-bold">Region</th>
                <th className="px-3 py-2.5 font-bold">Platform</th>
                <th className="px-3 py-2.5 font-bold">Platform Delivery</th>
                <th className="px-3 py-2.5 font-bold">Self-Delivery / Pickup</th>
                <th className="px-3 py-2.5 font-bold">Tax / Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[#5a6272]">
              <tr>
                <td className="px-3 py-2.5 font-semibold text-[#2c3e50]">🇺🇸 US</td>
                <td className="px-3 py-2.5">DoorDash</td>
                <td className="px-3 py-2.5">Basic 15% &middot; Plus 25% &middot; Premier 30%</td>
                <td className="px-3 py-2.5">Pickup 6%</td>
                <td className="px-3 py-2.5">Card processing included</td>
              </tr>
              <tr>
                <td className="px-3 py-2.5 font-semibold text-[#2c3e50]">🇺🇸 US</td>
                <td className="px-3 py-2.5">Uber Eats</td>
                <td className="px-3 py-2.5">Lite 20% &middot; Plus 25% (30% Uber One) &middot; Premium 30%</td>
                <td className="px-3 py-2.5">Pickup 7%–10%</td>
                <td className="px-3 py-2.5">Lite starts at 15% in select capped cities</td>
              </tr>
              <tr>
                <td className="px-3 py-2.5 font-semibold text-[#2c3e50]">🇬🇧 UK</td>
                <td className="px-3 py-2.5">Uber Eats / Deliveroo / Just Eat</td>
                <td className="px-3 py-2.5">25%–35% + 20% VAT</td>
                <td className="px-3 py-2.5">12%–15% + 20% VAT</td>
                <td className="px-3 py-2.5">UK VAT applies to commission invoice</td>
              </tr>
              <tr>
                <td className="px-3 py-2.5 font-semibold text-[#2c3e50]">🇨🇦 Canada</td>
                <td className="px-3 py-2.5">SkipTheDishes / Uber Eats / DoorDash</td>
                <td className="px-3 py-2.5">15%–30% + GST/HST (BC capped 20%)</td>
                <td className="px-3 py-2.5">Self 15% &middot; Pickup 6%–10%</td>
                <td className="px-3 py-2.5">5% GST – 15% HST/QST on commission</td>
              </tr>
              <tr>
                <td className="px-3 py-2.5 font-semibold text-[#2c3e50]">🇦🇺 AU</td>
                <td className="px-3 py-2.5">Uber Eats AU / DoorDash AU</td>
                <td className="px-3 py-2.5">30% (+10% GST on Uber Eats)</td>
                <td className="px-3 py-2.5">15%–16% (Pickup 8%)</td>
                <td className="px-3 py-2.5">Menulog exited late 2025</td>
              </tr>
              <tr>
                <td className="px-3 py-2.5 font-semibold text-[#2c3e50]">🌐 Global</td>
                <td className="px-3 py-2.5">Deliverect (POS Middleware)</td>
                <td className="px-3 py-2.5">0% commission (Flat ~$70–$200+/mo/site)</td>
                <td className="px-3 py-2.5">Syncs all apps to POS/KDS</td>
                <td className="px-3 py-2.5">Saves manual order re-keying labor</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <EditorialSection
        title="Restaurant Delivery Commission & Deliverect Calculator"
        urlPath="/restaurant-delivery"
        category="ecommerce"
        methodology={[
          "Calculates exact net payout after base marketplace commission, regional VAT/GST on commission (20% UK VAT, 10% AU GST), in-app promotional ad spend, food COGS, and packaging.",
          "Menu Markup Reverse Formula: Required App Price = (In-Store Price + Fixed Fee + Packaging) / (1 − Total Commission & Ad Rate).",
          "Deliverect Middleware ROI compares the flat monthly software fee against weekly staff hours saved from eliminating manual tablet-to-POS order re-entry.",
          "Direct Ordering Savings compares your current aggregator cost against a standard direct card checkout (~1.75%–2.9% + fixed fee).",
        ]}
        workedExample={{
          heading: "Example: $38 Order on Uber Eats US Premium (30%) vs Menu Markup",
          points: [
            "At 30% commission ($11.40) + 4% ads ($1.52) + 30% food cost ($11.40) + $1.25 packaging, true net profit drops to $12.43 before kitchen labor and rent.",
            "Simply adding 30% to your $38 menu price ($49.40) is NOT enough because Uber Eats takes 30% of the higher listed price. Using the break-even markup formula shows the true required app price.",
          ],
        }}
        faqs={[
          {
            q: "Does Deliverect reduce Uber Eats or DoorDash commission fees?",
            a: "No. Deliverect is POS integration middleware that charges a flat monthly fee per location (typically $70–$200+/month) to route orders straight to your kitchen POS. It pays for itself by saving staff re-keying hours and eliminating manual order errors, not by lowering marketplace commissions.",
          },
          {
            q: "Why does UK Uber Eats or Deliveroo take more than 30% in cash flow?",
            a: "In the UK, 20% VAT is added to the delivery platform's commission invoice. A 30% commission plus 20% VAT equals 36% of the order value deducted upfront (though VAT-registered restaurants can reclaim input VAT on their VAT return).",
          },
          {
            q: "How much should I mark up my DoorDash, Uber Eats, or Deliveroo menu prices?",
            a: "Divide your target in-store price by (1 minus the total commission rate). For a 30% commission, $20 / (1 − 0.30) = $28.57 — a 42.9% markup, not 30%. In the UK (30% + 20% VAT = 36% cash impact), break-even markup is even higher (~56%) unless input VAT is reclaimed.",
          },
          {
            q: "DoorDash vs Uber Eats vs Grubhub: which charges less for pickup orders in 2026?",
            a: "In the US, DoorDash charges a flat 6% commission on pickup orders across Basic, Plus, and Premier tiers. Uber Eats charges 7% for pickup when in-store menu pricing is validated (or 10% if marked up), while Grubhub pickup typically runs ~10% plus processing.",
          },
          {
            q: "Deliverect vs Otter vs Chowly: is POS middleware worth it for small restaurants?",
            a: "Deliverect, Otter, and Chowly all charge flat monthly per-location fees (~$70–$200+/mo) rather than taking a percentage of sales. If your kitchen processes 150+ weekly app orders across 2–3 tablets, eliminating manual POS re-keying typically saves 5–10 staff hours/week—easily paying back the monthly fee.",
          },
        ]}
      />
    </div>
  );
}
