"use client";

import { useMemo, useState } from "react";
import { US_STATES } from "@/data/usStates";
import DonutChart from "@/components/DonutChart";
import CalculatorToolbar from "@/components/CalculatorToolbar";
import { Zap, Sun } from "lucide-react";

export default function GreenRoiCalculator() {
  const [tab, setTab] = useState<"solar" | "ev">("solar");
  const [stateSlug, setStateSlug] = useState("california");

  // Solar inputs
  const [monthlyBill, setMonthlyBill] = useState(220);
  const [systemSizeKw, setSystemSizeKw] = useState(7);
  const [costPerWatt, setCostPerWatt] = useState(2.85);

  // EV inputs
  const [annualMiles, setAnnualMiles] = useState(14000);
  const [gasMpg, setGasMpg] = useState(28);
  const [evMilesPerKwh, setEvMilesPerKwh] = useState(3.5);
  const [evPricePremium, setEvPricePremium] = useState(4500);

  const state = useMemo(() => US_STATES.find((s) => s.slug === stateSlug) || US_STATES[0], [stateSlug]);

  // Solar math
  const solar = useMemo(() => {
    const grossCost = systemSizeKw * 1000 * costPerWatt;
    const federalItc = grossCost * 0.3;
    const stateRebate = grossCost * (state.stateSolarRebatePct / 100);
    const netSystemCost = Math.max(0, grossCost - federalItc - stateRebate);
    const annualKwhProduced = systemSizeKw * state.peakSunHours * 365 * 0.8;
    const annualSavings = Math.min(monthlyBill * 12, annualKwhProduced * (state.electricityCentsKwh / 100));
    const paybackYears = annualSavings > 0 ? netSystemCost / annualSavings : 0;
    const savings25Yr = annualSavings * 25 * 1.15 - netSystemCost; // modest utility inflation factor
    return { grossCost, federalItc, stateRebate, netSystemCost, annualKwhProduced, annualSavings, paybackYears, savings25Yr };
  }, [systemSizeKw, costPerWatt, state, monthlyBill]);

  // EV vs Gas math
  const ev = useMemo(() => {
    const annualGasCost = (annualMiles / Math.max(1, gasMpg)) * state.gasPriceGallon;
    const annualEvChargeCost = (annualMiles / Math.max(1, evMilesPerKwh)) * (state.electricityCentsKwh / 100);
    const annualMaintenanceSavings = 450; // oil changes, brake wear, belts
    const annualTotalSavings = annualGasCost - annualEvChargeCost + annualMaintenanceSavings;
    const fiveYrSavings = annualTotalSavings * 5 - evPricePremium;
    return { annualGasCost, annualEvChargeCost, annualTotalSavings, fiveYrSavings };
  }, [annualMiles, gasMpg, evMilesPerKwh, evPricePremium, state]);

  const csvRows =
    tab === "solar"
      ? [
          { metric: "US State", value: state.name },
          { metric: "System Size", value: `${systemSizeKw} kW` },
          { metric: "Gross System Cost", value: `$${Math.round(solar.grossCost).toLocaleString()}` },
          { metric: "30% Federal Solar Tax Credit", value: `$${Math.round(solar.federalItc).toLocaleString()}` },
          { metric: `${state.name} State Incentive`, value: `$${Math.round(solar.stateRebate).toLocaleString()}` },
          { metric: "Net System Cost", value: `$${Math.round(solar.netSystemCost).toLocaleString()}` },
          { metric: "Est. Annual Bill Savings", value: `$${Math.round(solar.annualSavings).toLocaleString()}` },
          { metric: "Payback Period", value: `${solar.paybackYears.toFixed(1)} Years` },
          { metric: "25-Year Net Profit", value: `$${Math.round(solar.savings25Yr).toLocaleString()}` },
        ]
      : [
          { metric: "US State", value: state.name },
          { metric: "Annual Miles Driven", value: annualMiles.toLocaleString() },
          { metric: "Annual Gas Cost", value: `$${Math.round(ev.annualGasCost).toLocaleString()}` },
          { metric: "Annual EV Charging Cost", value: `$${Math.round(ev.annualEvChargeCost).toLocaleString()}` },
          { metric: "Annual Savings (Fuel + Maint)", value: `$${Math.round(ev.annualTotalSavings).toLocaleString()}` },
          { metric: "5-Year Net Savings (after EV premium)", value: `$${Math.round(ev.fiveYrSavings).toLocaleString()}` },
        ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab("solar")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition ${
              tab === "solar" ? "bg-teal-700 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200"
            }`}
          >
            <Sun className="h-4 w-4" />
            Solar Panel ROI &amp; 30% ITC
          </button>
          <button
            type="button"
            onClick={() => setTab("ev")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition ${
              tab === "ev" ? "bg-blue-600 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200"
            }`}
          >
            <Zap className="h-4 w-4" />
            EV vs Gas 5-Year Savings
          </button>
        </div>

        <CalculatorToolbar
          calculatorId="green-roi"
          calculatorTitle={tab === "solar" ? `Solar ROI - ${state.name}` : `EV vs Gas - ${state.name}`}
          shareQuery={{ tab, state: stateSlug }}
          csvRows={csvRows}
          onSaveHistory={() => {}}
          embedPath="/green"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700">Select US State (Auto-Loads Utility &amp; Gas Rates)</label>
            <select
              value={stateSlug}
              onChange={(e) => setStateSlug(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium"
            >
              {US_STATES.map((st) => (
                <option key={st.slug} value={st.slug}>
                  {st.name} ({st.electricityCentsKwh}¢/kWh · ${st.gasPriceGallon.toFixed(2)}/gal)
                </option>
              ))}
            </select>
          </div>

          {tab === "solar" ? (
            <>
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <label>Current Monthly Electric Bill</label>
                  <span className="text-teal-700">${monthlyBill}/mo</span>
                </div>
                <input type="range" min={60} max={700} step={10} value={monthlyBill} onChange={(e) => setMonthlyBill(Number(e.target.value))} className="mt-2 w-full" />
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <label>Solar System Size</label>
                  <span className="text-teal-700">{systemSizeKw} kW</span>
                </div>
                <input type="range" min={3} max={16} step={0.5} value={systemSizeKw} onChange={(e) => setSystemSizeKw(Number(e.target.value))} className="mt-2 w-full" />
              </div>
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <label>Installed Cost per Watt</label>
                  <span className="text-slate-600">${costPerWatt.toFixed(2)}/W</span>
                </div>
                <input type="range" min={2.1} max={3.8} step={0.05} value={costPerWatt} onChange={(e) => setCostPerWatt(Number(e.target.value))} className="mt-2 w-full" />
              </div>
              <div className="rounded-xl bg-amber-50 p-3 text-xs text-amber-900 ring-1 ring-amber-200">
                <strong>{state.name} Local Defaults:</strong> {state.peakSunHours} peak sun hrs/day &middot; {state.electricityCentsKwh}¢/kWh utility rate &middot; {state.stateSolarRebatePct}% state incentive + 30% Federal ITC.
              </div>
            </>
          ) : (
            <>
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <label>Annual Miles Driven</label>
                  <span className="text-blue-700">{annualMiles.toLocaleString()} mi/yr</span>
                </div>
                <input type="range" min={5000} max={35000} step={1000} value={annualMiles} onChange={(e) => setAnnualMiles(Number(e.target.value))} className="mt-2 w-full" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Gas Car MPG</label>
                  <input type="number" value={gasMpg} onChange={(e) => setGasMpg(Math.max(10, Number(e.target.value)))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">EV Efficiency (mi/kWh)</label>
                  <input type="number" step="0.1" value={evMilesPerKwh} onChange={(e) => setEvMilesPerKwh(Math.max(1.5, Number(e.target.value)))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">EV Upfront Price Premium (after Tax Credit, $)</label>
                <input type="number" step={500} value={evPricePremium} onChange={(e) => setEvPricePremium(Number(e.target.value))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              </div>
            </>
          )}
        </div>

        <div className="space-y-5 lg:col-span-7">
          {tab === "solar" ? (
            <>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-teal-700 p-5 text-white shadow-sm">
                  <p className="text-xs font-medium text-teal-100">Net Cost After Credits</p>
                  <p className="mt-1 text-2xl font-extrabold">${Math.round(solar.netSystemCost).toLocaleString()}</p>
                  <p className="mt-1 text-xs text-teal-100">Gross: ${Math.round(solar.grossCost).toLocaleString()}</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <p className="text-xs font-medium text-slate-500">Payback Period</p>
                  <p className="mt-1 text-2xl font-extrabold text-slate-900">{solar.paybackYears.toFixed(1)} Years</p>
                  <p className="mt-1 text-xs text-emerald-700">Saves ~${Math.round(solar.annualSavings).toLocaleString()}/yr</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <p className="text-xs font-medium text-slate-500">25-Yr Net Profit</p>
                  <p className="mt-1 text-2xl font-extrabold text-emerald-700">${Math.round(solar.savings25Yr).toLocaleString()}</p>
                  <p className="mt-1 text-xs text-slate-500">{Math.round(solar.annualKwhProduced).toLocaleString()} kWh/yr</p>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="mb-4 text-sm font-bold text-slate-900">Solar Cost &amp; Incentive Breakdown ({state.name})</h3>
                <DonutChart
                  centerLabel="Gross Cost"
                  centerValue={`$${Math.round(solar.grossCost).toLocaleString()}`}
                  segments={[
                    { label: "Your Net Out-of-Pocket", value: solar.netSystemCost, color: "#0f766e" },
                    { label: "30% Federal Tax Credit (ITC)", value: solar.federalItc, color: "#2563eb" },
                    { label: `${state.name} State Incentive`, value: solar.stateRebate, color: "#f59e0b" },
                  ]}
                />
              </div>
            </>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className={`rounded-2xl p-5 text-white shadow-sm ${ev.fiveYrSavings >= 0 ? "bg-blue-600" : "bg-rose-600"}`}>
                  <p className="text-xs font-medium opacity-90">5-Year Net EV Savings</p>
                  <p className="mt-1 text-2xl font-extrabold">${Math.round(ev.fiveYrSavings).toLocaleString()}</p>
                  <p className="mt-1 text-xs opacity-90">After upfront price diff</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <p className="text-xs font-medium text-slate-500">Annual Gas Cost</p>
                  <p className="mt-1 text-2xl font-extrabold text-rose-600">${Math.round(ev.annualGasCost).toLocaleString()}</p>
                  <p className="mt-1 text-xs text-slate-500">${state.gasPriceGallon.toFixed(2)}/gal in {state.abbr}</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <p className="text-xs font-medium text-slate-500">Annual EV Charging</p>
                  <p className="mt-1 text-2xl font-extrabold text-teal-700">${Math.round(ev.annualEvChargeCost).toLocaleString()}</p>
                  <p className="mt-1 text-xs text-slate-500">{state.electricityCentsKwh}¢/kWh home rate</p>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="mb-4 text-sm font-bold text-slate-900">Annual Driving Cost Comparison ({state.name})</h3>
                <DonutChart
                  centerLabel="Annual Save"
                  centerValue={`$${Math.round(ev.annualTotalSavings).toLocaleString()}`}
                  segments={[
                    { label: "Annual EV Home Charging", value: ev.annualEvChargeCost, color: "#0f766e" },
                    { label: "Annual Gas Spend Saved", value: Math.max(0, ev.annualGasCost - ev.annualEvChargeCost), color: "#2563eb" },
                    { label: "Est. Maintenance Saved", value: 450, color: "#10b981" },
                  ]}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
