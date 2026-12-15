"use client";

import { useEffect, useMemo, useState } from "react";
import DonutChart from "@/components/DonutChart";
import CalculatorToolbar from "@/components/CalculatorToolbar";
import { Sparkles, ArrowLeftRight, Layers } from "lucide-react";

type RegionKey = "us" | "uk" | "ca" | "au";

interface JurisdictionOption {
  id: string;
  name: string;
  taxPct: number;
  taxName: string;
  capPct?: number;
  note?: string;
}

interface DeliveryPreset {
  id: string;
  region: RegionKey;
  name: string;
  commissionPct: number;
  taxableCommission: boolean;
  fixedFee: number;
  notes: string;
}

const JURISDICTIONS: Record<RegionKey, JurisdictionOption[]> = {
  us: [
    { id: "us-std", name: "Standard US State (No Fee Cap)", taxPct: 0, taxName: "No VAT/GST" },
    {
      id: "us-cap",
      name: "Fee-Capped City (NYC / SF / Seattle / Portland — 15%–20%)",
      taxPct: 0,
      taxName: "Local Fee Cap",
      capPct: 20,
      note: "Local ordinance caps standard delivery commission (typically 15% delivery + 5% marketing).",
    },
  ],
  uk: [
    { id: "uk-std", name: "United Kingdom (England / Scotland / Wales / NI — 20% VAT)", taxPct: 20, taxName: "UK VAT (20%)" },
  ],
  ca: [
    { id: "ca-on", name: "Ontario (13% HST)", taxPct: 13, taxName: "Ontario HST (13%)" },
    {
      id: "ca-bc",
      name: "British Columbia (5% GST · 20% Delivery Cap)",
      taxPct: 5,
      taxName: "BC GST (5%)",
      capPct: 20,
      note: "BC permanently caps third-party food delivery commission at 20%.",
    },
    { id: "ca-ab", name: "Alberta (5% GST)", taxPct: 5, taxName: "Alberta GST (5%)" },
    { id: "ca-qc", name: "Québec (14.975% GST + QST)", taxPct: 14.975, taxName: "Québec GST+QST (14.975%)" },
    {
      id: "ca-ns",
      name: "Nova Scotia (14% HST — 2025/26 Rate)",
      taxPct: 14,
      taxName: "Nova Scotia HST (14%)",
      note: "Nova Scotia reduced HST from 15% to 14% effective April 1, 2025.",
    },
    { id: "ca-atl", name: "NB / NL / PEI (15% HST)", taxPct: 15, taxName: "Atlantic HST (15%)" },
    { id: "ca-mb-sk", name: "Manitoba / Saskatchewan (5% GST)", taxPct: 5, taxName: "Federal GST (5%)" },
  ],
  au: [
    { id: "au-std", name: "Australia (NSW / VIC / QLD / WA / SA — 10% GST)", taxPct: 10, taxName: "Australia GST (10%)" },
  ],
};

const REGIONS: Record<
  RegionKey,
  { label: string; flag: string; currency: string; code: string; defaultAov: number; directCardPct: number; directCardFixed: number; defaultDeliverect: number; defaultWage: number }
> = {
  us: { label: "United States (USD)", flag: "🇺🇸", currency: "$", code: "USD", defaultAov: 38, directCardPct: 2.9, directCardFixed: 0.3, defaultDeliverect: 129, defaultWage: 18 },
  uk: { label: "United Kingdom (GBP)", flag: "🇬🇧", currency: "£", code: "GBP", defaultAov: 28, directCardPct: 1.9, directCardFixed: 0.2, defaultDeliverect: 99, defaultWage: 13 },
  ca: { label: "Canada (CAD)", flag: "🇨🇦", currency: "C$", code: "CAD", defaultAov: 42, directCardPct: 2.9, directCardFixed: 0.3, defaultDeliverect: 175, defaultWage: 18 },
  au: { label: "Australia (AUD)", flag: "🇦🇺", currency: "A$", code: "AUD", defaultAov: 44, directCardPct: 1.75, directCardFixed: 0.3, defaultDeliverect: 169, defaultWage: 26 },
};

const PRESETS: DeliveryPreset[] = [
  // US
  { id: "us-ubereats-premium", region: "us", name: "Uber Eats Premium / Uber One (30%)", commissionPct: 30, taxableCommission: false, fixedFee: 0, notes: "Top placement + Uber One eligibility (30% US delivery)." },
  { id: "us-ubereats-plus", region: "us", name: "Uber Eats Plus (25%)", commissionPct: 25, taxableCommission: false, fixedFee: 0, notes: "Standard 25% US delivery (30% on Uber One orders)." },
  { id: "us-ubereats-lite", region: "us", name: "Uber Eats Lite (20%)", commissionPct: 20, taxableCommission: false, fixedFee: 0, notes: "20% base US delivery tier (15% in select capped cities)." },
  { id: "us-doordash-premier", region: "us", name: "DoorDash Premier (30%)", commissionPct: 30, taxableCommission: false, fixedFee: 0, notes: "Max delivery radius + DashPass + marketing support." },
  { id: "us-doordash-plus", region: "us", name: "DoorDash Plus (25%)", commissionPct: 25, taxableCommission: false, fixedFee: 0, notes: "Mid-tier visibility + DashPass access." },
  { id: "us-doordash-basic", region: "us", name: "DoorDash Basic (15%)", commissionPct: 15, taxableCommission: false, fixedFee: 0, notes: "Lowest delivery tier; customers pay higher delivery fee." },
  { id: "us-grubhub", region: "us", name: "Grubhub Delivery (25% + 3.05%)", commissionPct: 28.05, taxableCommission: false, fixedFee: 0.3, notes: "Mid-tier commission (~25%) + ~3.05% + $0.30 processing." },
  // UK
  { id: "uk-ubereats", region: "uk", name: "Uber Eats UK (30% + VAT)", commissionPct: 30, taxableCommission: true, fixedFee: 0, notes: "30% commission + 20% UK VAT on commission (= 36% cash impact if non-reclaimed)." },
  { id: "uk-ubereats-one", region: "uk", name: "Uber Eats UK — Uber One (33% + VAT)", commissionPct: 33, taxableCommission: true, fixedFee: 0, notes: "33% Uber One member orders + 20% VAT." },
  { id: "uk-deliveroo", region: "uk", name: "Deliveroo UK (30% + VAT)", commissionPct: 30, taxableCommission: true, fixedFee: 0, notes: "Typical 25%–35% platform rider rate + 20% UK VAT." },
  { id: "uk-justeat", region: "uk", name: "Just Eat UK (29% + VAT)", commissionPct: 29, taxableCommission: true, fixedFee: 0.5, notes: "28%–30% platform delivery + £0.50 admin + 20% UK VAT." },
  { id: "uk-self", region: "uk", name: "UK Self-Delivery / Pickup (13% + VAT)", commissionPct: 13, taxableCommission: true, fixedFee: 0, notes: "Marketplace+ / own-driver tier (12%–15% + VAT)." },
  // Canada
  { id: "ca-skip", region: "ca", name: "SkipTheDishes Canada (25% + GST/HST)", commissionPct: 25, taxableCommission: true, fixedFee: 0, notes: "Canada's flagship delivery app (~20%–30% by province; BC permanently capped at 20%)." },
  { id: "ca-ubereats-premium", region: "ca", name: "Uber Eats Canada Premium (30% + GST/HST)", commissionPct: 30, taxableCommission: true, fixedFee: 0, notes: "Top placement + Uber One eligibility across Canada." },
  { id: "ca-ubereats-plus", region: "ca", name: "Uber Eats Canada Plus (25% + GST/HST)", commissionPct: 25, taxableCommission: true, fixedFee: 0, notes: "Mid-tier Uber Eats Canada delivery plan + provincial GST/HST/QST." },
  { id: "ca-doordash-premier", region: "ca", name: "DoorDash Canada Premier (30% + GST/HST)", commissionPct: 30, taxableCommission: true, fixedFee: 0, notes: "Full DoorDash Canada courier tier + DashPass coverage." },
  { id: "ca-doordash-basic", region: "ca", name: "DoorDash Canada Basic (15% + GST/HST)", commissionPct: 15, taxableCommission: true, fixedFee: 0, notes: "Entry delivery tier in Canada (higher customer delivery fee)." },
  { id: "ca-self", region: "ca", name: "Canada Self-Delivery / Pickup (15% + GST/HST)", commissionPct: 15, taxableCommission: true, fixedFee: 0, notes: "Own-driver delivery (~15%) or pickup (6%–10%) across Canadian provinces." },
  // Australia
  { id: "au-ubereats", region: "au", name: "Uber Eats Australia (30% + GST)", commissionPct: 30, taxableCommission: true, fixedFee: 0, notes: "30% marketplace delivery + 10% GST (= 33% cash impact)." },
  { id: "au-doordash", region: "au", name: "DoorDash Australia (30%)", commissionPct: 30, taxableCommission: false, fixedFee: 0, notes: "Standard 30% platform courier tier in Australia." },
  { id: "au-self", region: "au", name: "AU Self-Delivery (16% + GST)", commissionPct: 16, taxableCommission: true, fixedFee: 0, notes: "Restaurant's own drivers on Uber Eats AU / DoorDash AU." },
];

export default function RestaurantDeliveryCalculator() {
  const [region, setRegion] = useState<RegionKey>("us");
  const [jurisdictionId, setJurisdictionId] = useState("us-std");
  const [presetId, setPresetId] = useState("us-ubereats-premium");
  const [customCommission, setCustomCommission] = useState(30);
  const [includeCommissionTax, setIncludeCommissionTax] = useState(true);

  const [aov, setAov] = useState(38);
  const [monthlyOrders, setMonthlyOrders] = useState(600);
  const [foodCostPct, setFoodCostPct] = useState(30);
  const [packagingPerOrder, setPackagingPerOrder] = useState(1.25);
  const [promoAdsPct, setPromoAdsPct] = useState(4);

  const [useDeliverect, setUseDeliverect] = useState(true);
  const [deliverectMonthlyFee, setDeliverectMonthlyFee] = useState(129);
  const [staffHoursSavedPerWeek, setStaffHoursSavedPerWeek] = useState(6);
  const [staffHourlyWage, setStaffHourlyWage] = useState(18);

  const [reverseMode, setReverseMode] = useState(false);
  const [directShiftPct, setDirectShiftPct] = useState(35);

  // Hydrate shared URL query parameters
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const r = p.get("region") as RegionKey | null;
    if (r && (r === "us" || r === "uk" || r === "ca" || r === "au")) {
      setRegion(r);
      const firstJ = JURISDICTIONS[r][0];
      const jParam = p.get("jurisdiction");
      const matchedJ = JURISDICTIONS[r].find((j) => j.id === jParam) || firstJ;
      setJurisdictionId(matchedJ.id);
      const presetParam = p.get("preset");
      const matchedP = PRESETS.find((x) => x.region === r && x.id === presetParam) || PRESETS.find((x) => x.region === r)!;
      setPresetId(matchedP.id);
      setCustomCommission(matchedJ.capPct ? Math.min(matchedP.commissionPct, matchedJ.capPct) : matchedP.commissionPct);
      setDeliverectMonthlyFee(REGIONS[r].defaultDeliverect);
      setStaffHourlyWage(REGIONS[r].defaultWage);
    }
    const rawAov = Number(p.get("aov"));
    if (p.get("aov") !== null && Number.isFinite(rawAov) && rawAov > 0 && rawAov <= 5000) setAov(rawAov);
    const rawOrd = Number(p.get("orders"));
    if (p.get("orders") !== null && Number.isFinite(rawOrd) && rawOrd > 0 && rawOrd <= 100000) setMonthlyOrders(rawOrd);
  }, []);

  const reg = REGIONS[region];
  const jurisdictionList = JURISDICTIONS[region];
  const activeJurisdiction = useMemo(
    () => jurisdictionList.find((j) => j.id === jurisdictionId) || jurisdictionList[0],
    [jurisdictionList, jurisdictionId]
  );
  const regionPresets = useMemo(() => PRESETS.filter((p) => p.region === region), [region]);
  const activePreset = useMemo(
    () => regionPresets.find((p) => p.id === presetId) || regionPresets[0],
    [regionPresets, presetId]
  );

  const handleRegionChange = (next: RegionKey) => {
    setRegion(next);
    const firstJ = JURISDICTIONS[next][0];
    setJurisdictionId(firstJ.id);
    const firstP = PRESETS.find((p) => p.region === next)!;
    setPresetId(firstP.id);
    setCustomCommission(firstJ.capPct ? Math.min(firstP.commissionPct, firstJ.capPct) : firstP.commissionPct);
    setAov(REGIONS[next].defaultAov);
    setDeliverectMonthlyFee(REGIONS[next].defaultDeliverect);
    setStaffHourlyWage(REGIONS[next].defaultWage);
  };

  const handleJurisdictionChange = (nextId: string) => {
    setJurisdictionId(nextId);
    const nextJ = jurisdictionList.find((j) => j.id === nextId);
    if (nextJ?.capPct && customCommission > nextJ.capPct) {
      setCustomCommission(nextJ.capPct);
    } else if (!nextJ?.capPct) {
      setCustomCommission(activePreset.commissionPct);
    }
  };

  const handlePresetChange = (id: string) => {
    setPresetId(id);
    const p = regionPresets.find((x) => x.id === id);
    if (p) {
      setCustomCommission(activeJurisdiction.capPct ? Math.min(p.commissionPct, activeJurisdiction.capPct) : p.commissionPct);
    }
  };

  const appliedTaxPct = activePreset.taxableCommission ? activeJurisdiction.taxPct : 0;

  const effectiveCommissionRate = useMemo(() => {
    const taxMult = includeCommissionTax && appliedTaxPct > 0 ? 1 + appliedTaxPct / 100 : 1;
    return (customCommission / 100) * taxMult;
  }, [customCommission, includeCommissionTax, appliedTaxPct]);

  const metrics = useMemo(() => {
    const baseCommission = aov * (customCommission / 100);
    const commissionTax = includeCommissionTax && appliedTaxPct > 0 ? baseCommission * (appliedTaxPct / 100) : 0;
    const totalCommissionPerOrder = baseCommission + commissionTax + activePreset.fixedFee;
    const promoPerOrder = aov * (promoAdsPct / 100);
    const foodCostPerOrder = aov * (foodCostPct / 100);

    const netPayoutPerOrder = Math.max(0, aov - totalCommissionPerOrder - promoPerOrder);
    const trueProfitPerOrder = aov - totalCommissionPerOrder - promoPerOrder - foodCostPerOrder - packagingPerOrder;
    const netMarginPct = aov > 0 ? (trueProfitPerOrder / aov) * 100 : 0;

    const monthlyGross = aov * monthlyOrders;
    const monthlyCommissionTotal = (totalCommissionPerOrder + promoPerOrder) * monthlyOrders;
    const deliverectCost = useDeliverect ? deliverectMonthlyFee : 0;
    const monthlyLaborSaved = useDeliverect ? staffHoursSavedPerWeek * 4.33 * staffHourlyWage : 0;
    const deliverectNetBenefit = monthlyLaborSaved - deliverectCost;

    const monthlyNetProfit = trueProfitPerOrder * monthlyOrders - deliverectCost;

    const totalExtractRate = Math.min(0.85, effectiveCommissionRate + promoAdsPct / 100);
    const requiredAppPrice =
      totalExtractRate < 0.9 ? (aov + activePreset.fixedFee + packagingPerOrder) / (1 - totalExtractRate) : aov;
    const requiredMarkupPct = aov > 0 ? ((requiredAppPrice - aov) / aov) * 100 : 0;

    const shiftedOrders = monthlyOrders * (directShiftPct / 100);
    const directFeePerOrder = aov * (reg.directCardPct / 100) + reg.directCardFixed;
    const monthlySavingsDirect = shiftedOrders * Math.max(0, totalCommissionPerOrder + promoPerOrder - directFeePerOrder);

    return {
      baseCommission,
      commissionTax,
      totalCommissionPerOrder,
      promoPerOrder,
      foodCostPerOrder,
      netPayoutPerOrder,
      trueProfitPerOrder,
      netMarginPct,
      monthlyGross,
      monthlyCommissionTotal,
      deliverectCost,
      monthlyLaborSaved,
      deliverectNetBenefit,
      monthlyNetProfit,
      requiredAppPrice,
      requiredMarkupPct,
      monthlySavingsDirect,
      annualSavingsDirect: monthlySavingsDirect * 12,
    };
  }, [
    aov,
    customCommission,
    includeCommissionTax,
    appliedTaxPct,
    activePreset,
    promoAdsPct,
    foodCostPct,
    packagingPerOrder,
    monthlyOrders,
    useDeliverect,
    deliverectMonthlyFee,
    staffHoursSavedPerWeek,
    staffHourlyWage,
    effectiveCommissionRate,
    directShiftPct,
    reg,
  ]);

  const c = reg.currency;
  const fmtMoney = (v: number, dec = 2) =>
    `${v < 0 ? "-" : ""}${c}${Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec })}`;
  const fmtInt = (v: number) => `${v < 0 ? "-" : ""}${c}${Math.round(Math.abs(v)).toLocaleString("en-US")}`;

  const csvRows = [
    { metric: "Region & Jurisdiction", value: `${reg.label} — ${activeJurisdiction.name}` },
    { metric: "Platform", value: activePreset.name },
    { metric: "Average Order Value (AOV)", value: fmtMoney(aov) },
    { metric: "Monthly Delivery Orders", value: `${monthlyOrders}` },
    { metric: "Commission + Tax per Order", value: fmtMoney(metrics.totalCommissionPerOrder) },
    { metric: "Food Cost + Packaging per Order", value: fmtMoney(metrics.foodCostPerOrder + packagingPerOrder) },
    { metric: "True Net Profit per Order", value: fmtMoney(metrics.trueProfitPerOrder) },
    { metric: "Net Margin %", value: `${metrics.netMarginPct.toFixed(1)}%` },
    { metric: "Required App Menu Price (Break-Even Markup)", value: `${fmtMoney(metrics.requiredAppPrice)} (+${metrics.requiredMarkupPct.toFixed(1)}%)` },
    { metric: "Monthly App Fees Paid", value: fmtInt(metrics.monthlyCommissionTotal) },
    { metric: "Deliverect Monthly Fee", value: fmtInt(metrics.deliverectCost) },
    { metric: "Monthly Net Profit (After Fees & Software)", value: fmtInt(metrics.monthlyNetProfit) },
    { metric: `Annual Savings (${directShiftPct}% Direct Ordering)`, value: fmtInt(metrics.annualSavingsDirect) },
  ];

  return (
    <div className="space-y-6">
      {/* Top Region & Mode Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(["us", "uk", "ca", "au"] as RegionKey[]).map((rk) => (
            <button
              key={rk}
              type="button"
              onClick={() => handleRegionChange(rk)}
              className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                region === rk
                  ? "bg-[#1b809e] text-white shadow-xs"
                  : "bg-white text-[#2c3e50] ring-1 ring-[#dee2e6] hover:ring-[#1b809e]"
              }`}
            >
              {REGIONS[rk].flag} {rk.toUpperCase()} ({REGIONS[rk].currency})
            </button>
          ))}

          <button
            type="button"
            onClick={() => setReverseMode((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
              reverseMode
                ? "bg-[#f2690d] text-white shadow-xs"
                : "bg-white text-[#2c3e50] ring-1 ring-[#dee2e6] hover:ring-[#f2690d]"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {reverseMode ? "Menu Markup Reverse: ON" : "Menu Markup Reverse Mode"}
          </button>
        </div>

        <CalculatorToolbar
          calculatorId="restaurant-delivery"
          calculatorTitle={`${activePreset.name} Delivery Fee & Profit`}
          shareQuery={{ region, jurisdiction: jurisdictionId, preset: presetId, aov, orders: monthlyOrders }}
          csvRows={csvRows}
          embedPath="/restaurant-delivery"
        />
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* LEFT INPUT RAIL */}
        <aside className="min-w-0 space-y-4 rounded-lg border border-[#dee2e6] bg-[#eff3f7] p-4 sm:p-5 lg:sticky lg:top-20 lg:col-span-5">
          <div>
            <h2 className="text-lg font-bold text-[#2c3e50]">
              {reg.flag} Restaurant Delivery{" "}
              <span className="border-b-2 border-[#f2690d] pb-0.5">Fee Engine</span>
            </h2>
            <p className="mt-1 text-[11px] text-[#5a6272]">2026 Rules &middot; {activeJurisdiction.taxName}</p>
          </div>

          {/* Province / State / Jurisdiction Selector */}
          <div className="rounded-lg border border-[#dee2e6] bg-white p-3.5 space-y-2.5">
            <label className="block text-xs font-bold text-[#2c3e50]">
              {region === "ca" ? "Canadian Province (2026 GST/HST/QST)" : region === "us" ? "US Jurisdiction / Fee Cap Rule" : "Tax Jurisdiction (2026)"}
            </label>
            <select
              value={jurisdictionId}
              onChange={(e) => handleJurisdictionChange(e.target.value)}
              className="w-full rounded-md border border-[#ced4da] bg-white px-3 py-2 text-xs font-semibold text-[#2c3e50]"
            >
              {jurisdictionList.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.name}
                </option>
              ))}
            </select>
            {activeJurisdiction.note && (
              <p className="rounded bg-[#f3f9fb] px-2.5 py-1.5 text-[11px] text-[#1b809e] font-medium">
                {activeJurisdiction.note}
              </p>
            )}

            <label className="block pt-1 text-xs font-bold text-[#2c3e50]">Delivery Platform &amp; Tier</label>
            <select
              value={presetId}
              onChange={(e) => handlePresetChange(e.target.value)}
              className="w-full rounded-md border border-[#ced4da] bg-white px-3 py-2 text-sm font-semibold text-[#2c3e50]"
            >
              {regionPresets.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            <p className="text-[11px] text-[#5a6272]">{activePreset.notes}</p>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <label className="block text-[11px] font-bold text-[#2c3e50]">Commission Rate (%)</label>
                <input
                  type="number"
                  min={0}
                  max={50}
                  step={0.5}
                  value={customCommission}
                  onChange={(e) => setCustomCommission(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-md border border-[#ced4da] px-2.5 py-1.5 text-sm font-bold text-[#2c3e50]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#2c3e50]">In-App Ads / Promo (%)</label>
                <input
                  type="number"
                  min={0}
                  max={30}
                  step={0.5}
                  value={promoAdsPct}
                  onChange={(e) => setPromoAdsPct(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-md border border-[#ced4da] px-2.5 py-1.5 text-sm font-bold text-[#2c3e50]"
                />
              </div>
            </div>

            {appliedTaxPct > 0 && (
              <label className="flex items-center gap-2 pt-1 text-xs font-medium text-[#2c3e50]">
                <input
                  type="checkbox"
                  checked={includeCommissionTax}
                  onChange={(e) => setIncludeCommissionTax(e.target.checked)}
                  className="h-4 w-4 rounded border-[#ced4da] accent-[#1b809e]"
                />
                Include {activeJurisdiction.taxName} on platform commission
              </label>
            )}
          </div>

          {/* Order Volume & Unit Economics */}
          <div className="rounded-lg border border-[#dee2e6] bg-white p-3.5 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#2c3e50]">
                  {reverseMode ? `In-Store Price (${c})` : `Avg Order Value (${c})`}
                </label>
                <input
                  type="number"
                  min={1}
                  step={1}
                  value={aov}
                  onChange={(e) => setAov(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 text-sm font-bold text-[#2c3e50]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#2c3e50]">Monthly App Orders</label>
                <input
                  type="number"
                  min={1}
                  step={25}
                  value={monthlyOrders}
                  onChange={(e) => setMonthlyOrders(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 text-sm font-bold text-[#2c3e50]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#2c3e50]">Food Cost / COGS (%)</label>
                <input
                  type="number"
                  min={0}
                  max={80}
                  step={1}
                  value={foodCostPct}
                  onChange={(e) => setFoodCostPct(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 text-sm font-bold text-[#2c3e50]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#2c3e50]">Packaging / Order ({c})</label>
                <input
                  type="number"
                  min={0}
                  step={0.25}
                  value={packagingPerOrder}
                  onChange={(e) => setPackagingPerOrder(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 text-sm font-bold text-[#2c3e50]"
                />
              </div>
            </div>
          </div>

          {/* Deliverect POS Middleware Module */}
          <div className="rounded-lg border border-[#dee2e6] bg-white p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2c3e50]">
                <Layers className="h-3.5 w-3.5 text-[#1b809e]" />
                Deliverect / POS Middleware
              </span>
              <input
                type="checkbox"
                checked={useDeliverect}
                onChange={(e) => setUseDeliverect(e.target.checked)}
                className="h-4 w-4 accent-[#1b809e]"
              />
            </div>
            <p className="text-[11px] text-[#5a6272]">
              Deliverect charges a flat monthly software fee (0% extra commission) to push orders straight into your POS and save staff re-keying labor.
            </p>
            {useDeliverect && (
              <div className="grid grid-cols-3 gap-2 pt-1">
                <div>
                  <label className="block text-[10px] font-bold text-[#5a6272]">Fee / mo ({c})</label>
                  <input
                    type="number"
                    min={0}
                    value={deliverectMonthlyFee}
                    onChange={(e) => setDeliverectMonthlyFee(Math.max(0, Number(e.target.value)))}
                    className="mt-1 w-full rounded border border-[#ced4da] px-2 py-1 text-xs font-bold text-[#2c3e50]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-[#5a6272]">Hrs Saved/wk</label>
                  <input
                    type="number"
                    min={0}
                    max={40}
                    value={staffHoursSavedPerWeek}
                    onChange={(e) => setStaffHoursSavedPerWeek(Math.max(0, Number(e.target.value)))}
                    className="mt-1 w-full rounded border border-[#ced4da] px-2 py-1 text-xs font-bold text-[#2c3e50]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-[#5a6272]">Wage/hr ({c})</label>
                  <input
                    type="number"
                    min={0}
                    value={staffHourlyWage}
                    onChange={(e) => setStaffHourlyWage(Math.max(0, Number(e.target.value)))}
                    className="mt-1 w-full rounded border border-[#ced4da] px-2 py-1 text-xs font-bold text-[#2c3e50]"
                  />
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* RIGHT RESULTS CANVAS */}
        <div className="min-w-0 space-y-5 lg:col-span-7">
          {/* Menu Markup Callout Banner */}
          <div
            className={`rounded-xl border p-5 ${
              reverseMode
                ? "border-[#f2690d] bg-[#fff7f2]"
                : "border-[#1b809e]/30 bg-[#f3f9fb]"
            }`}
          >
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#1b809e]">
              Menu Markup Break-Even Price
            </p>
            <p className="mt-1 text-2xl font-extrabold text-[#2c3e50]">
              {fmtMoney(metrics.requiredAppPrice)}{" "}
              <span className="text-sm font-bold text-[#f2690d]">
                (+{metrics.requiredMarkupPct.toFixed(1)}% markup)
              </span>
            </p>
            <p className="mt-1 text-xs text-[#5a6272]">
              List your {fmtMoney(aov)} in-store order at <strong>{fmtMoney(metrics.requiredAppPrice)}</strong> on{" "}
              {activePreset.name.split(" (")[0]} to absorb commission, tax, ads, and packaging without losing profit.
            </p>
          </div>

          {/* KPI Strip */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-[#dee2e6] bg-white p-4">
              <p className="text-[11px] font-bold uppercase text-[#5a6272]">True Profit / Order</p>
              <p className={`mt-1 text-2xl font-extrabold ${metrics.trueProfitPerOrder >= 0 ? "text-[#1b809e]" : "text-red-600"}`}>
                {fmtMoney(metrics.trueProfitPerOrder)}
              </p>
              <p className="mt-0.5 text-[11px] text-[#5a6272]">{metrics.netMarginPct.toFixed(1)}% net margin</p>
            </div>

            <div className="rounded-lg border border-[#dee2e6] bg-white p-4">
              <p className="text-[11px] font-bold uppercase text-[#5a6272]">Monthly App Fees Lost</p>
              <p className="mt-1 text-2xl font-extrabold text-[#f2690d]">{fmtInt(metrics.monthlyCommissionTotal)}</p>
              <p className="mt-0.5 text-[11px] text-[#5a6272]">{fmtInt(metrics.monthlyCommissionTotal * 12)} / year</p>
            </div>

            <div className="rounded-lg border border-[#dee2e6] bg-white p-4">
              <p className="text-[11px] font-bold uppercase text-[#5a6272]">Monthly Net Profit</p>
              <p className={`mt-1 text-2xl font-extrabold ${metrics.monthlyNetProfit >= 0 ? "text-emerald-700" : "text-red-600"}`}>
                {fmtInt(metrics.monthlyNetProfit)}
              </p>
              <p className="mt-0.5 text-[11px] text-[#5a6272]">On {fmtInt(metrics.monthlyGross)} gross app sales</p>
            </div>
          </div>

          {/* Donut + Per-Order Breakdown */}
          <div className="rounded-xl border border-[#dee2e6] bg-white p-5">
            <div className="grid items-center gap-6 md:grid-cols-12">
              <div className="md:col-span-5">
                <DonutChart
                  currency={c}
                  centerValue={`${metrics.netMarginPct.toFixed(1)}%`}
                  centerLabel="Net Margin"
                  segments={[
                    { label: "True Profit", value: Math.max(0, metrics.trueProfitPerOrder), color: "#1b809e" },
                    { label: "Platform Fees + Ads", value: metrics.totalCommissionPerOrder + metrics.promoPerOrder, color: "#f2690d" },
                    { label: "Food + Packaging", value: metrics.foodCostPerOrder + packagingPerOrder, color: "#64748b" },
                  ]}
                />
              </div>

              <div className="space-y-2 text-xs md:col-span-7">
                <h3 className="text-sm font-bold text-[#2c3e50]">Per-Order Unit Economics ({fmtMoney(aov)})</h3>
                <div className="flex justify-between border-b border-slate-100 py-1.5">
                  <span className="text-[#5a6272]">Base Platform Commission ({customCommission}%)</span>
                  <span className="font-bold text-red-600">−{fmtMoney(metrics.baseCommission)}</span>
                </div>
                {metrics.commissionTax > 0 && (
                  <div className="flex justify-between border-b border-slate-100 py-1.5">
                    <span className="text-[#5a6272]">{activeJurisdiction.taxName} on Commission</span>
                    <span className="font-bold text-red-600">−{fmtMoney(metrics.commissionTax)}</span>
                  </div>
                )}
                <div className="flex justify-between border-b border-slate-100 py-1.5">
                  <span className="text-[#5a6272]">In-App Ads &amp; Promos ({promoAdsPct}%)</span>
                  <span className="font-bold text-red-600">−{fmtMoney(metrics.promoPerOrder)}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 py-1.5">
                  <span className="text-[#5a6272]">Food Cost ({foodCostPct}%) + Packaging</span>
                  <span className="font-bold text-[#2c3e50]">−{fmtMoney(metrics.foodCostPerOrder + packagingPerOrder)}</span>
                </div>
                <div className="flex justify-between pt-1.5 text-sm font-extrabold">
                  <span className="text-[#2c3e50]">True Net Profit / Order</span>
                  <span className={metrics.trueProfitPerOrder >= 0 ? "text-[#1b809e]" : "text-red-600"}>
                    {fmtMoney(metrics.trueProfitPerOrder)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Deliverect ROI + Direct Ordering Savings */}
          <div className="grid gap-4 md:grid-cols-2">
            {useDeliverect && (
              <div className="rounded-xl border border-[#dee2e6] bg-white p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#1b809e]">Deliverect Middleware ROI</h3>
                <div className="mt-2.5 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#5a6272]">Monthly Subscription</span>
                    <span className="font-bold text-red-600">−{fmtInt(metrics.deliverectCost)}/mo</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5a6272]">Staff Labor Saved ({staffHoursSavedPerWeek}h/wk)</span>
                    <span className="font-bold text-emerald-700">+{fmtInt(metrics.monthlyLaborSaved)}/mo</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-100 pt-1.5 font-extrabold">
                    <span className="text-[#2c3e50]">Net Middleware Impact</span>
                    <span className={metrics.deliverectNetBenefit >= 0 ? "text-emerald-700" : "text-red-600"}>
                      {metrics.deliverectNetBenefit >= 0 ? "+" : ""}
                      {fmtInt(metrics.deliverectNetBenefit)}/mo
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div className="rounded-xl border border-[#a8d5b0] bg-[#f8fcf9] p-4">
              <div className="flex items-center justify-between">
                <h3 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800">
                  <ArrowLeftRight className="h-3.5 w-3.5" />
                  Direct Ordering Savings
                </h3>
                <span className="text-xs font-bold text-emerald-800">{directShiftPct}% shifted</span>
              </div>
              <input
                type="range"
                min={10}
                max={80}
                step={5}
                value={directShiftPct}
                onChange={(e) => setDirectShiftPct(Number(e.target.value))}
                className="mt-2 w-full"
              />
              <p className="mt-2 text-xs text-[#2c3e50]">
                Converting <strong>{directShiftPct}%</strong> of repeat app customers to your own direct checkout (
                {reg.directCardPct}% + {c}{reg.directCardFixed}) saves{" "}
                <strong className="text-emerald-700">{fmtInt(metrics.monthlySavingsDirect)}/mo</strong> (
                <strong>{fmtInt(metrics.annualSavingsDirect)}/yr</strong>).
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
