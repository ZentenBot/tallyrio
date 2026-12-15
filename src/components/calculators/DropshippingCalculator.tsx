"use client";

import { useEffect, useMemo, useState } from "react";
import DonutChart from "@/components/DonutChart";
import CalculatorToolbar from "@/components/CalculatorToolbar";
import { Sparkles } from "lucide-react";

type DsRegion = "us" | "uk" | "ca" | "au";

interface DsJurisdiction {
  id: string;
  name: string;
  taxPct: number;
  taxLabel: string;
}

interface DsChannel {
  id: string;
  name: string;
  referralPct: number;
  paymentPct: Record<DsRegion, number>;
  fixedFee: Record<DsRegion, number>;
  listingFee: number;
  notes: string;
}

const DS_JURISDICTIONS: Record<DsRegion, DsJurisdiction[]> = {
  us: [{ id: "us-std", name: "United States (Sales Tax Buyer-Paid)", taxPct: 0, taxLabel: "Sales Tax (Buyer-Paid)" }],
  uk: [{ id: "uk-std", name: "United Kingdom (20% UK VAT Included)", taxPct: 20, taxLabel: "UK VAT (20%)" }],
  ca: [
    { id: "ca-on", name: "Ontario (13% HST)", taxPct: 13, taxLabel: "Ontario HST (13%)" },
    { id: "ca-bc", name: "British Columbia (5% GST)", taxPct: 5, taxLabel: "BC GST (5%)" },
    { id: "ca-ab", name: "Alberta (5% GST)", taxPct: 5, taxLabel: "Alberta GST (5%)" },
    { id: "ca-qc", name: "Québec (14.975% GST + QST)", taxPct: 14.975, taxLabel: "Québec GST+QST (14.975%)" },
    { id: "ca-ns", name: "Nova Scotia (14% HST — 2025/26 Rate)", taxPct: 14, taxLabel: "Nova Scotia HST (14%)" },
    { id: "ca-atl", name: "NB / NL / PEI (15% HST)", taxPct: 15, taxLabel: "Atlantic HST (15%)" },
  ],
  au: [{ id: "au-std", name: "Australia (10% AU GST Included)", taxPct: 10, taxLabel: "AU GST (10%)" }],
};

const DS_REGIONS: Record<DsRegion, { label: string; flag: string; currency: string }> = {
  us: { label: "United States (USD)", flag: "🇺🇸", currency: "$" },
  uk: { label: "United Kingdom (GBP)", flag: "🇬🇧", currency: "£" },
  ca: { label: "Canada (CAD)", flag: "🇨🇦", currency: "C$" },
  au: { label: "Australia (AUD)", flag: "🇦🇺", currency: "A$" },
};

const DS_CHANNELS: DsChannel[] = [
  {
    id: "shopify-ds",
    name: "Shopify Dropshipping (AliExpress / CJ / Zendrop)",
    referralPct: 0,
    paymentPct: { us: 2.9, uk: 2.0, ca: 2.9, au: 1.75 },
    fixedFee: { us: 0.3, uk: 0.25, ca: 0.3, au: 0.3 },
    listingFee: 0,
    notes: "0% marketplace referral; Shopify Payments processing only (you fund Meta/TikTok ads).",
  },
  {
    id: "etsy-pod",
    name: "Etsy Print-on-Demand (Printify / Printful)",
    referralPct: 6.5,
    paymentPct: { us: 3.0, uk: 4.0, ca: 3.0, au: 3.0 },
    fixedFee: { us: 0.25, uk: 0.2, ca: 0.25, au: 0.25 },
    listingFee: 0.2,
    notes: "6.5% Etsy transaction + regional Etsy Payments + listing fee on top of Printify/Printful COGS.",
  },
  {
    id: "tiktok-ds",
    name: "TikTok Shop Dropshipping",
    referralPct: 8.0,
    paymentPct: { us: 0, uk: 1.0, ca: 0, au: 0 },
    fixedFee: { us: 0, uk: 0, ca: 0, au: 0 },
    listingFee: 0,
    notes: "8% US / ~9% UK standard marketplace commission (payment processing included).",
  },
  {
    id: "ebay-ds",
    name: "eBay Dropshipping / Reselling",
    referralPct: 13.25,
    paymentPct: { us: 0, uk: 0, ca: 0, au: 0 },
    fixedFee: { us: 0.4, uk: 0.3, ca: 0.4, au: 0.4 },
    listingFee: 0,
    notes: "Standard final value fee (~13.25%) + per-order fixed charge.",
  },
  {
    id: "walmart-ds",
    name: "Walmart Marketplace (US / CA)",
    referralPct: 15.0,
    paymentPct: { us: 0, uk: 0, ca: 0, au: 0 },
    fixedFee: { us: 0, uk: 0, ca: 0, au: 0 },
    listingFee: 0,
    notes: "Standard 15% category referral fee with no monthly subscription.",
  },
];

export default function DropshippingCalculator() {
  const [region, setRegion] = useState<DsRegion>("us");
  const [jurisdictionId, setJurisdictionId] = useState("us-std");
  const [channelId, setChannelId] = useState("shopify-ds");
  const [includeVat, setIncludeVat] = useState(false);
  const [etsyOffsiteAdsPct, setEtsyOffsiteAdsPct] = useState<0 | 12 | 15>(0);

  const [price, setPrice] = useState(39.99);
  const [supplierCost, setSupplierCost] = useState(8.5);
  const [supplierShipping, setSupplierShipping] = useState(4.5);
  const [adCpa, setAdCpa] = useState(11.0);
  const [refundRatePct, setRefundRatePct] = useState(5);
  const [monthlyOrders, setMonthlyOrders] = useState(250);
  const [monthlyAppsOverhead, setMonthlyAppsOverhead] = useState(69);

  const [reverseMode, setReverseMode] = useState(false);
  const [targetProfitUnit, setTargetProfitUnit] = useState(12);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const r = p.get("region") as DsRegion | null;
    if (r && (r === "us" || r === "uk" || r === "ca" || r === "au")) {
      setRegion(r);
      const jParam = p.get("jurisdiction");
      const matchedJ = DS_JURISDICTIONS[r].find((j) => j.id === jParam) || DS_JURISDICTIONS[r][0];
      setJurisdictionId(matchedJ.id);
      setIncludeVat(r !== "us");
    }
    const ch = p.get("channel");
    if (ch && DS_CHANNELS.some((x) => x.id === ch)) setChannelId(ch);
    const pr = Number(p.get("price"));
    if (p.get("price") !== null && Number.isFinite(pr) && pr > 0 && pr <= 100000) setPrice(pr);
    const cg = Number(p.get("cogs"));
    if (p.get("cogs") !== null && Number.isFinite(cg) && cg >= 0 && cg <= 100000) setSupplierCost(cg);
  }, []);

  const reg = DS_REGIONS[region];
  const jurisdictionList = DS_JURISDICTIONS[region];
  const activeJurisdiction = useMemo(
    () => jurisdictionList.find((j) => j.id === jurisdictionId) || jurisdictionList[0],
    [jurisdictionList, jurisdictionId]
  );
  const channel = useMemo(() => DS_CHANNELS.find((ch) => ch.id === channelId) || DS_CHANNELS[0], [channelId]);

  const handleRegionChange = (next: DsRegion) => {
    setRegion(next);
    setJurisdictionId(DS_JURISDICTIONS[next][0].id);
    setIncludeVat(next !== "us");
  };

  const vatRate = includeVat ? activeJurisdiction.taxPct / 100 : 0;
  const offsiteExtra = channelId === "etsy-pod" ? etsyOffsiteAdsPct : 0;
  const totalFeePct = (channel.referralPct + channel.paymentPct[region] + offsiteExtra) / 100;
  const fixedFees = channel.fixedFee[region] + channel.listingFee;

  const effectivePrice = useMemo(() => {
    if (!reverseMode) return price;
    const vatShare = vatRate > 0 ? vatRate / (1 + vatRate) : 0;
    const refundShare = refundRatePct / 100;
    const netKeepRate = 1 - vatShare - totalFeePct - refundShare;
    const needed = supplierCost + supplierShipping + adCpa + fixedFees + targetProfitUnit;
    return netKeepRate > 0.08 ? Number((needed / netKeepRate).toFixed(2)) : price;
  }, [reverseMode, price, vatRate, totalFeePct, refundRatePct, supplierCost, supplierShipping, adCpa, fixedFees, targetProfitUnit]);

  const metrics = useMemo(() => {
    const vatAmount = vatRate > 0 ? effectivePrice * (vatRate / (1 + vatRate)) : 0;
    const platformFees = effectivePrice * totalFeePct + fixedFees;
    const refundReserve = effectivePrice * (refundRatePct / 100);
    const landedCost = supplierCost + supplierShipping;
    const profitBeforeAds = effectivePrice - vatAmount - platformFees - refundReserve - landedCost;
    const netProfitUnit = profitBeforeAds - adCpa;
    const marginPct = effectivePrice > 0 ? (netProfitUnit / effectivePrice) * 100 : 0;
    const breakEvenRoas = profitBeforeAds > 0 ? effectivePrice / profitBeforeAds : 0;
    const targetRoas20 = profitBeforeAds - effectivePrice * 0.2 > 0 ? effectivePrice / (profitBeforeAds - effectivePrice * 0.2) : 0;

    const monthlyRevenue = effectivePrice * monthlyOrders;
    const monthlyAdSpend = adCpa * monthlyOrders;
    const monthlyNetProfit = netProfitUnit * monthlyOrders - monthlyAppsOverhead;

    return {
      vatAmount,
      platformFees,
      refundReserve,
      landedCost,
      profitBeforeAds,
      netProfitUnit,
      marginPct,
      breakEvenRoas,
      targetRoas20,
      monthlyRevenue,
      monthlyAdSpend,
      monthlyNetProfit,
    };
  }, [effectivePrice, vatRate, totalFeePct, fixedFees, refundRatePct, supplierCost, supplierShipping, adCpa, monthlyOrders, monthlyAppsOverhead]);

  const c = reg.currency;
  const fmtMoney = (v: number, dec = 2) =>
    `${v < 0 ? "-" : ""}${c}${Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec })}`;
  const fmtInt = (v: number) => `${v < 0 ? "-" : ""}${c}${Math.round(Math.abs(v)).toLocaleString("en-US")}`;

  const csvRows = [
    { metric: "Region & Tax Jurisdiction", value: `${reg.label} — ${activeJurisdiction.name}` },
    { metric: "Channel / Model", value: channel.name },
    { metric: "Selling Price", value: fmtMoney(effectivePrice) },
    { metric: "Supplier COGS + Shipping", value: fmtMoney(metrics.landedCost) },
    { metric: "Platform + Payment Fees", value: fmtMoney(metrics.platformFees) },
    { metric: "Tax Included (VAT/GST/HST)", value: fmtMoney(metrics.vatAmount) },
    { metric: `Return / Refund Buffer (${refundRatePct}%)`, value: fmtMoney(metrics.refundReserve) },
    { metric: "Ad Spend / CPA", value: fmtMoney(adCpa) },
    { metric: "Net Profit per Order", value: fmtMoney(metrics.netProfitUnit) },
    { metric: "True Net Margin %", value: `${metrics.marginPct.toFixed(1)}%` },
    { metric: "Break-Even ROAS", value: metrics.breakEvenRoas > 0 ? `${metrics.breakEvenRoas.toFixed(2)}x` : "N/A" },
    { metric: `Monthly Net Profit (${monthlyOrders} orders)`, value: fmtInt(metrics.monthlyNetProfit) },
  ];

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(["us", "uk", "ca", "au"] as DsRegion[]).map((rk) => (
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
              {DS_REGIONS[rk].flag} {rk.toUpperCase()} ({DS_REGIONS[rk].currency})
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
            {reverseMode ? "Reverse Target Price: ON" : "Reverse Pricing Mode"}
          </button>
        </div>

        <CalculatorToolbar
          calculatorId="dropshipping"
          calculatorTitle={`${channel.name} Profit & ROAS`}
          shareQuery={{ region, jurisdiction: jurisdictionId, channel: channelId, price: effectivePrice, cogs: supplierCost }}
          csvRows={csvRows}
          embedPath="/dropshipping"
        />
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* LEFT INPUT RAIL */}
        <aside className="min-w-0 space-y-4 rounded-lg border border-[#dee2e6] bg-[#eff3f7] p-4 sm:p-5 lg:sticky lg:top-20 lg:col-span-5">
          <h2 className="text-lg font-bold text-[#2c3e50]">
            {reg.flag} Dropshipping &amp; POD{" "}
            <span className="border-b-2 border-[#f2690d] pb-0.5">Calculator</span>
          </h2>

          {/* Jurisdiction + Channel Preset */}
          <div className="rounded-lg border border-[#dee2e6] bg-white p-3.5 space-y-2.5">
            {jurisdictionList.length > 1 && (
              <div>
                <label className="block text-xs font-bold text-[#2c3e50]">
                  Canadian Province (2026 GST/HST/QST)
                </label>
                <select
                  value={jurisdictionId}
                  onChange={(e) => setJurisdictionId(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#ced4da] bg-white px-3 py-2 text-xs font-semibold text-[#2c3e50]"
                >
                  {jurisdictionList.map((j) => (
                    <option key={j.id} value={j.id}>
                      {j.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <label className="block text-xs font-bold text-[#2c3e50]">Store / Marketplace Model</label>
            <select
              value={channelId}
              onChange={(e) => setChannelId(e.target.value)}
              className="w-full rounded-md border border-[#ced4da] bg-white px-3 py-2 text-sm font-semibold text-[#2c3e50]"
            >
              {DS_CHANNELS.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  {ch.name}
                </option>
              ))}
            </select>
            <p className="text-[11px] text-[#5a6272]">{channel.notes}</p>

            {channelId === "etsy-pod" && (
              <div className="rounded bg-[#fff7f2] p-2.5 space-y-1.5 border border-[#f2690d]/25">
                <label className="block text-[11px] font-bold text-[#2c3e50]">Etsy Offsite Ads Attribution Fee</label>
                <div className="grid grid-cols-3 gap-1">
                  {([0, 12, 15] as const).map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => setEtsyOffsiteAdsPct(pct)}
                      className={`rounded px-2 py-1 text-[11px] font-bold transition ${
                        etsyOffsiteAdsPct === pct
                          ? "bg-[#f2690d] text-white"
                          : "bg-white text-[#5a6272] border border-[#dee2e6]"
                      }`}
                    >
                      {pct === 0 ? "None (0%)" : pct === 12 ? "12% (>$10k)" : "15% (<$10k)"}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeJurisdiction.taxPct > 0 && (
              <label className="flex items-center gap-2 pt-1 text-xs font-medium text-[#2c3e50]">
                <input
                  type="checkbox"
                  checked={includeVat}
                  onChange={(e) => setIncludeVat(e.target.checked)}
                  className="h-4 w-4 accent-[#1b809e]"
                />
                Deduct included {activeJurisdiction.taxLabel} from retail price
              </label>
            )}
          </div>

          {/* Pricing & Supplier Costs */}
          <div className="rounded-lg border border-[#dee2e6] bg-white p-3.5 space-y-3">
            {reverseMode ? (
              <div>
                <label className="block text-xs font-bold text-[#f2690d]">
                  Target Net Profit / Order ({c})
                </label>
                <input
                  type="number"
                  min={1}
                  step={1}
                  value={targetProfitUnit}
                  onChange={(e) => setTargetProfitUnit(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-md border border-[#f2690d] px-3 py-2 text-sm font-bold text-[#2c3e50]"
                />
                <p className="mt-1 text-[11px] text-[#5a6272]">
                  Required Retail Price: <strong className="text-[#2c3e50]">{fmtMoney(effectivePrice)}</strong>
                </p>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-bold text-[#2c3e50]">Retail Selling Price ({c})</label>
                <input
                  type="number"
                  min={0}
                  step={1}
                  value={price}
                  onChange={(e) => setPrice(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 text-sm font-bold text-[#2c3e50]"
                />
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#2c3e50]">Supplier COGS ({c})</label>
                <input
                  type="number"
                  min={0}
                  step={0.5}
                  value={supplierCost}
                  onChange={(e) => setSupplierCost(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 text-sm font-bold text-[#2c3e50]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#2c3e50]">Supplier Shipping ({c})</label>
                <input
                  type="number"
                  min={0}
                  step={0.5}
                  value={supplierShipping}
                  onChange={(e) => setSupplierShipping(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 text-sm font-bold text-[#2c3e50]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#2c3e50]">Ad Spend / CPA ({c})</label>
                <input
                  type="number"
                  min={0}
                  step={0.5}
                  value={adCpa}
                  onChange={(e) => setAdCpa(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 text-sm font-bold text-[#2c3e50]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#2c3e50]">Return / Refund (%)</label>
                <input
                  type="number"
                  min={0}
                  max={40}
                  step={1}
                  value={refundRatePct}
                  onChange={(e) => setRefundRatePct(Math.max(0, Number(e.target.value)))}
                  className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 text-sm font-bold text-[#2c3e50]"
                />
              </div>
            </div>
          </div>

          {/* Monthly Scale */}
          <div className="rounded-lg border border-[#dee2e6] bg-white p-3.5 grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#2c3e50]">Monthly Orders</label>
              <input
                type="number"
                min={1}
                step={25}
                value={monthlyOrders}
                onChange={(e) => setMonthlyOrders(Math.max(0, Number(e.target.value)))}
                className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 text-sm font-bold text-[#2c3e50]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#2c3e50]">Store + Apps/mo ({c})</label>
              <input
                type="number"
                min={0}
                step={10}
                value={monthlyAppsOverhead}
                onChange={(e) => setMonthlyAppsOverhead(Math.max(0, Number(e.target.value)))}
                className="mt-1 w-full rounded-md border border-[#ced4da] px-3 py-2 text-sm font-bold text-[#2c3e50]"
              />
            </div>
          </div>
        </aside>

        {/* RIGHT RESULTS CANVAS */}
        <div className="min-w-0 space-y-5 lg:col-span-7">
          {/* KPI Strip */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-[#dee2e6] bg-white p-4">
              <p className="text-[11px] font-bold uppercase text-[#5a6272]">Net Profit / Order</p>
              <p className={`mt-1 text-2xl font-extrabold ${metrics.netProfitUnit >= 0 ? "text-[#1b809e]" : "text-red-600"}`}>
                {fmtMoney(metrics.netProfitUnit)}
              </p>
              <p className="mt-0.5 text-[11px] text-[#5a6272]">{metrics.marginPct.toFixed(1)}% true margin</p>
            </div>

            <div className="rounded-lg border border-[#dee2e6] bg-white p-4">
              <p className="text-[11px] font-bold uppercase text-[#5a6272]">Break-Even ROAS</p>
              <p className="mt-1 text-2xl font-extrabold text-[#f2690d]">
                {metrics.breakEvenRoas > 0 ? `${metrics.breakEvenRoas.toFixed(2)}x` : "N/A"}
              </p>
              <p className="mt-0.5 text-[11px] text-[#5a6272]">
                {metrics.targetRoas20 > 0 ? `20% margin ROAS: ${metrics.targetRoas20.toFixed(2)}x` : "Raise price / lower COGS"}
              </p>
            </div>

            <div className="rounded-lg border border-[#dee2e6] bg-white p-4">
              <p className="text-[11px] font-bold uppercase text-[#5a6272]">Monthly Net Profit</p>
              <p className={`mt-1 text-2xl font-extrabold ${metrics.monthlyNetProfit >= 0 ? "text-emerald-700" : "text-red-600"}`}>
                {fmtInt(metrics.monthlyNetProfit)}
              </p>
              <p className="mt-0.5 text-[11px] text-[#5a6272]">{fmtInt(metrics.monthlyNetProfit * 12)} / year</p>
            </div>
          </div>

          {/* Donut + Cost Breakdown */}
          <div className="rounded-xl border border-[#dee2e6] bg-white p-5">
            <div className="grid items-center gap-6 md:grid-cols-12">
              <div className="md:col-span-5">
                <DonutChart
                  currency={c}
                  centerValue={`${metrics.marginPct.toFixed(1)}%`}
                  centerLabel="True Margin"
                  segments={[
                    { label: "Net Profit", value: Math.max(0, metrics.netProfitUnit), color: "#1b809e" },
                    { label: "Ad Spend (CPA)", value: adCpa, color: "#f2690d" },
                    { label: "COGS + Shipping", value: metrics.landedCost, color: "#64748b" },
                    { label: "Fees + Tax + Refunds", value: metrics.platformFees + metrics.vatAmount + metrics.refundReserve, color: "#cbd5e1" },
                  ]}
                />
              </div>

              <div className="space-y-2 text-xs md:col-span-7">
                <h3 className="text-sm font-bold text-[#2c3e50]">Per-Order Breakdown ({fmtMoney(effectivePrice)})</h3>
                <div className="flex justify-between border-b border-slate-100 py-1.5">
                  <span className="text-[#5a6272]">Supplier COGS + Shipping</span>
                  <span className="font-bold text-[#2c3e50]">−{fmtMoney(metrics.landedCost)}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 py-1.5">
                  <span className="text-[#5a6272]">
                    Platform &amp; Payment Fees{offsiteExtra > 0 ? ` (+${offsiteExtra}% Offsite Ads)` : ""}
                  </span>
                  <span className="font-bold text-red-600">−{fmtMoney(metrics.platformFees)}</span>
                </div>
                {metrics.vatAmount > 0 && (
                  <div className="flex justify-between border-b border-slate-100 py-1.5">
                    <span className="text-[#5a6272]">{activeJurisdiction.taxLabel} (Included)</span>
                    <span className="font-bold text-red-600">−{fmtMoney(metrics.vatAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between border-b border-slate-100 py-1.5">
                  <span className="text-[#5a6272]">Return / Refund Buffer ({refundRatePct}%)</span>
                  <span className="font-bold text-[#5a6272]">−{fmtMoney(metrics.refundReserve)}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 py-1.5">
                  <span className="text-[#5a6272]">Paid Ad Spend (CPA)</span>
                  <span className="font-bold text-[#f2690d]">−{fmtMoney(adCpa)}</span>
                </div>
                <div className="flex justify-between pt-1.5 text-sm font-extrabold">
                  <span className="text-[#2c3e50]">True Net Profit / Order</span>
                  <span className={metrics.netProfitUnit >= 0 ? "text-[#1b809e]" : "text-red-600"}>
                    {fmtMoney(metrics.netProfitUnit)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Monthly Cashflow Summary */}
          <div className="rounded-xl border border-[#a8d5b0] bg-[#f8fcf9] p-4 text-xs text-[#2c3e50]">
            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <span className="text-[#5a6272]">Monthly Revenue</span>
                <p className="text-base font-extrabold">{fmtInt(metrics.monthlyRevenue)}</p>
              </div>
              <div>
                <span className="text-[#5a6272]">Monthly Ad Spend</span>
                <p className="text-base font-extrabold text-[#f2690d]">{fmtInt(metrics.monthlyAdSpend)}</p>
              </div>
              <div>
                <span className="text-[#5a6272]">After {fmtInt(monthlyAppsOverhead)} Store/Apps</span>
                <p className={`text-base font-extrabold ${metrics.monthlyNetProfit >= 0 ? "text-emerald-700" : "text-red-600"}`}>
                  {fmtInt(metrics.monthlyNetProfit)}/mo
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
