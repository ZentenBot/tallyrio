"use client";

import { useEffect, useMemo, useState } from "react";
import { ECOMMERCE_PLATFORMS, EcommercePlatform } from "@/data/platforms";
import DonutChart from "@/components/DonutChart";
import CalculatorToolbar from "@/components/CalculatorToolbar";
import { ArrowLeftRight, Sparkles } from "lucide-react";

function calcPlatform(
  platform: EcommercePlatform,
  price: number,
  cogs: number,
  shipping: number,
  adCost: number,
  units: number
) {
  const referralFee = price * (platform.referralFeePct / 100);
  const paymentFee = price * (platform.paymentFeePct / 100) + platform.fixedFeeUsd;
  const totalPlatformFee = referralFee + paymentFee + platform.listingFeeUsd;
  const totalCostPerUnit = cogs + shipping + adCost + totalPlatformFee;
  const netProfitPerUnit = price - totalCostPerUnit;
  const marginPct = price > 0 ? (netProfitPerUnit / price) * 100 : 0;
  const roiPct = cogs + shipping + adCost > 0 ? (netProfitPerUnit / (cogs + shipping + adCost)) * 100 : 0;
  const breakEvenRoas = price - (cogs + shipping + totalPlatformFee) > 0
    ? price / (price - (cogs + shipping + totalPlatformFee))
    : 0;

  return {
    totalPlatformFee,
    netProfitPerUnit,
    marginPct,
    roiPct,
    breakEvenRoas,
    monthlyRevenue: price * units,
    monthlyProfit: netProfitPerUnit * units,
  };
}

export default function EcommerceCalculator() {
  const [platformAId, setPlatformAId] = useState("amazon-fba");
  const [platformBId, setPlatformBId] = useState("shopify");
  const [price, setPrice] = useState(39.99);
  const [cogs, setCogs] = useState(9.5);
  const [shipping, setShipping] = useState(4.75);
  const [adCost, setAdCost] = useState(6.0);
  const [units, setUnits] = useState(300);
  const [compareMode, setCompareMode] = useState(true);
  const [reverseMode, setReverseMode] = useState(false);
  const [targetProfitUnit, setTargetProfitUnit] = useState(15);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const plat = p.get("platform");
    if (plat && ECOMMERCE_PLATFORMS.some((x) => x.id === plat)) setPlatformAId(plat);
    const pr = Number(p.get("price"));
    if (p.get("price") !== null && Number.isFinite(pr) && pr >= 0 && pr <= 100000) setPrice(pr);
    const cg = Number(p.get("cogs"));
    if (p.get("cogs") !== null && Number.isFinite(cg) && cg >= 0 && cg <= 100000) setCogs(cg);
  }, []);

  const platA = useMemo(() => ECOMMERCE_PLATFORMS.find((p) => p.id === platformAId) || ECOMMERCE_PLATFORMS[0], [platformAId]);
  const platB = useMemo(() => ECOMMERCE_PLATFORMS.find((p) => p.id === platformBId) || ECOMMERCE_PLATFORMS[2], [platformBId]);

  const effectivePrice = useMemo(() => {
    if (!reverseMode) return price;
    const feeRate = (platA.referralFeePct + platA.paymentFeePct) / 100;
    const fixed = cogs + shipping + adCost + platA.fixedFeeUsd + platA.listingFeeUsd + targetProfitUnit;
    return feeRate < 0.95 ? Number((fixed / (1 - feeRate)).toFixed(2)) : price;
  }, [reverseMode, price, platA, cogs, shipping, adCost, targetProfitUnit]);

  const resA = useMemo(
    () => calcPlatform(platA, effectivePrice, cogs, shipping, adCost, units),
    [platA, effectivePrice, cogs, shipping, adCost, units]
  );
  const resB = useMemo(
    () => calcPlatform(platB, effectivePrice, cogs, shipping, adCost, units),
    [platB, effectivePrice, cogs, shipping, adCost, units]
  );

  const monthlyDiff = resB.monthlyProfit - resA.monthlyProfit;

  const csvRows = [
    { metric: "Platform", value: platA.name },
    { metric: "Selling Price", value: `$${effectivePrice.toFixed(2)}` },
    { metric: "Product Cost (COGS)", value: `$${cogs.toFixed(2)}` },
    { metric: "Shipping / Fulfillment", value: `$${shipping.toFixed(2)}` },
    { metric: "Ad Spend / CPA", value: `$${adCost.toFixed(2)}` },
    { metric: "Marketplace + Payment Fees", value: `$${resA.totalPlatformFee.toFixed(2)}` },
    { metric: "Net Profit / Unit", value: `$${resA.netProfitPerUnit.toFixed(2)}` },
    { metric: "Profit Margin", value: `${resA.marginPct.toFixed(1)}%` },
    { metric: "Break-Even ROAS", value: `${resA.breakEvenRoas.toFixed(2)}x` },
    { metric: `Monthly Net Profit (${units} units)`, value: `$${Math.round(resA.monthlyProfit).toLocaleString()}` },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setReverseMode(false)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              !reverseMode ? "bg-teal-700 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200"
            }`}
          >
            Standard Margin Mode
          </button>
          <button
            type="button"
            onClick={() => setReverseMode(true)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              reverseMode ? "bg-blue-600 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Reverse Pricing Mode
          </button>
          <button
            type="button"
            onClick={() => setCompareMode((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              compareMode ? "bg-slate-900 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200"
            }`}
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
            Compare 2 Platforms
          </button>
        </div>

        <CalculatorToolbar
          calculatorId="ecommerce"
          calculatorTitle={`E-Commerce Profit Calculator - ${platA.name}`}
          shareQuery={{ platform: platformAId, price: effectivePrice, cogs }}
          csvRows={csvRows}
          onSaveHistory={() => {}}
          embedPath="/ecommerce"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700">Primary Marketplace / Payment Gateway</label>
            <select
              value={platformAId}
              onChange={(e) => {
                setPlatformAId(e.target.value);
                const found = ECOMMERCE_PLATFORMS.find((p) => p.id === e.target.value);
                if (found) setShipping(found.defaultFulfillmentUsd);
              }}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium"
            >
              {ECOMMERCE_PLATFORMS.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
            <p className="mt-1 text-[11px] text-slate-500">{platA.notes}</p>
          </div>

          {!reverseMode ? (
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <label>Selling Price (USD)</label>
                <span className="text-teal-700">${price.toFixed(2)}</span>
              </div>
              <input type="number" step="0.5" value={price} onChange={(e) => setPrice(Math.max(0, Number(e.target.value)))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
            </div>
          ) : (
            <div className="rounded-xl bg-blue-50 p-3.5 ring-1 ring-blue-200">
              <label className="block text-xs font-semibold text-blue-900">Target Net Profit Per Unit ($)</label>
              <input type="number" step="1" value={targetProfitUnit} onChange={(e) => setTargetProfitUnit(Math.max(0, Number(e.target.value)))} className="mt-1 w-full rounded-lg border border-blue-200 bg-white px-3 py-1.5 text-sm" />
              <p className="mt-1.5 text-xs text-blue-800">Recommended Retail Price: <strong>${effectivePrice.toFixed(2)}</strong></p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700">Product Cost / COGS ($)</label>
              <input type="number" step="0.5" value={cogs} onChange={(e) => setCogs(Math.max(0, Number(e.target.value)))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Shipping / FBA ($)</label>
              <input type="number" step="0.25" value={shipping} onChange={(e) => setShipping(Math.max(0, Number(e.target.value)))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700">Ad Spend / CPA ($)</label>
              <input type="number" step="0.5" value={adCost} onChange={(e) => setAdCost(Math.max(0, Number(e.target.value)))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Monthly Units Sold</label>
              <input type="number" step="10" value={units} onChange={(e) => setUnits(Math.max(1, Number(e.target.value)))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
            </div>
          </div>

          {compareMode && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <label className="block text-xs font-semibold text-slate-700">Compare Against Platform B</label>
              <select
                value={platformBId}
                onChange={(e) => setPlatformBId(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium"
              >
                {ECOMMERCE_PLATFORMS.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div className="space-y-5 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className={`rounded-2xl p-5 text-white shadow-sm ${resA.netProfitPerUnit >= 0 ? "bg-teal-700" : "bg-rose-600"}`}>
              <p className="text-xs font-medium opacity-90">Net Profit / Unit</p>
              <p className="mt-1 text-2xl font-extrabold">${resA.netProfitPerUnit.toFixed(2)}</p>
              <p className="mt-1 text-xs opacity-90">{resA.marginPct.toFixed(1)}% Net Margin</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-medium text-slate-500">Monthly Net Profit</p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">${Math.round(resA.monthlyProfit).toLocaleString()}</p>
              <p className="mt-1 text-xs text-slate-500">On ${Math.round(resA.monthlyRevenue).toLocaleString()} Rev</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-medium text-slate-500">Break-Even ROAS</p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">
                {resA.breakEvenRoas > 0 ? `${resA.breakEvenRoas.toFixed(2)}x` : "N/A"}
              </p>
              <p className="mt-1 text-xs text-slate-500">ROI: {resA.roiPct.toFixed(0)}%</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-sm font-bold text-slate-900">Per-Unit Economics ({platA.name})</h3>
            <DonutChart
              centerLabel="Price"
              centerValue={`$${effectivePrice.toFixed(2)}`}
              decimals={2}
              segments={[
                { label: "Net Profit", value: Math.max(0, resA.netProfitPerUnit), color: "#0f766e" },
                { label: "Product Cost (COGS)", value: cogs, color: "#334155" },
                { label: "Platform & Payment Fees", value: resA.totalPlatformFee, color: "#e11d48" },
                { label: "Shipping / Fulfillment", value: shipping, color: "#f59e0b" },
                { label: "Ad Spend / CPA", value: adCost, color: "#2563eb" },
              ]}
            />
          </div>

          {compareMode && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-emerald-950">
                  {platA.name} vs {platB.name}
                </h3>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-emerald-800 ring-1 ring-emerald-200">
                  {monthlyDiff >= 0
                    ? `${platB.name} nets +$${Math.round(monthlyDiff).toLocaleString()}/mo more`
                    : `${platA.name} nets +$${Math.round(Math.abs(monthlyDiff)).toLocaleString()}/mo more`}
                </span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl bg-white p-3.5 ring-1 ring-emerald-100">
                  <p className="font-bold text-slate-900">{platA.name}</p>
                  <p className="mt-1 text-slate-600">Fees/Unit: <strong>${resA.totalPlatformFee.toFixed(2)}</strong></p>
                  <p className="text-slate-600">Monthly Net: <strong className="text-teal-700">${Math.round(resA.monthlyProfit).toLocaleString()}</strong></p>
                </div>
                <div className="rounded-xl bg-white p-3.5 ring-1 ring-emerald-100">
                  <p className="font-bold text-slate-900">{platB.name}</p>
                  <p className="mt-1 text-slate-600">Fees/Unit: <strong>${resB.totalPlatformFee.toFixed(2)}</strong></p>
                  <p className="text-slate-600">Monthly Net: <strong className="text-teal-700">${Math.round(resB.monthlyProfit).toLocaleString()}</strong></p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
