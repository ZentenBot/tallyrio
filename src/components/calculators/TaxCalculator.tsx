"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { US_STATES, USStateData } from "@/data/usStates";
import { computeFederalTax2026, computeStateTax2026, US_2026_CONSTANTS } from "@/lib/usTax2026";
import DonutChart from "@/components/DonutChart";
import CalculatorToolbar from "@/components/CalculatorToolbar";
import { clearScenarios, loadScenarios, saveScenario, SavedScenario } from "@/lib/history";
import { Plus, Minus, Calculator, History, Trash2, ChevronDown, ChevronUp } from "lucide-react";

type PeriodKey = "year" | "month" | "biweekly" | "week" | "day" | "hour";
type UsIncomeType = "w2" | "1099" | "business";

const PERIOD_DIVISORS: Record<PeriodKey, { label: string; short: string; div: number }> = {
  year: { label: "per year", short: "Year", div: 1 },
  month: { label: "per month", short: "Month", div: 12 },
  biweekly: { label: "biweekly", short: "Biweekly", div: 26 },
  week: { label: "per week", short: "Week", div: 52 },
  day: { label: "per day", short: "Day", div: 260 },
  hour: { label: "per hour", short: "Hour", div: 2080 },
};

const US_INCOME_TYPES: { id: UsIncomeType; label: string; badge: string; desc: string }[] = [
  { id: "w2", label: "Salaried (W-2)", badge: "W-2 Employee", desc: "Standard 7.65% employee FICA (employer pays other half)" },
  { id: "1099", label: "Freelance (1099)", badge: "1099 / Sch C", desc: "15.3% Self-Employment tax + business expenses + 20% QBI" },
  { id: "business", label: "Business (LLC/S-Corp)", badge: "Business / S-Corp", desc: "Expenses + 60/40 salary/distribution FICA optimization" },
];

interface TaxCalcInput {
  annualGross: number;
  expenses: number;
  filing: "single" | "married";
  stateSlug: string;
  incomeType: UsIncomeType;
}

function computeUsTax(
  gross: number,
  expenses: number,
  filing: "single" | "married",
  state: USStateData,
  incomeType: UsIncomeType
) {
  const effectiveExpenses = incomeType === "w2" ? 0 : expenses;
  const netProfit = Math.max(0, gross - effectiveExpenses);
  const ssCap = 184500;

  let ssTax = 0;
  let medicareTax = 0;
  let halfSeDeduction = 0;
  let qbiDeduction = 0;

  if (incomeType === "w2") {
    // Salaried W-2 Employee: 6.2% Social Security + 1.45% Medicare
    ssTax = Math.min(netProfit, ssCap) * 0.062;
    medicareTax = netProfit * 0.0145 + Math.max(0, netProfit - 200000) * 0.009;
  } else if (incomeType === "1099") {
    // 1099 Self-Employed (Schedule C): 15.3% SE tax on 92.35% net profit
    const seTaxable = netProfit * 0.9235;
    ssTax = Math.min(seTaxable, ssCap) * 0.124;
    medicareTax = seTaxable * 0.029;
    halfSeDeduction = (ssTax + medicareTax) * 0.5;
    qbiDeduction = Math.max(0, (netProfit - halfSeDeduction) * 0.2);
  } else {
    // Business / S-Corp Estimate: 60% reasonable W-2 salary subject to 15.3% payroll FICA, 40% distribution exempt from FICA
    const reasonableSalary = netProfit * 0.6;
    ssTax = Math.min(reasonableSalary, ssCap) * 0.124;
    medicareTax = reasonableSalary * 0.029;
    halfSeDeduction = (ssTax + medicareTax) * 0.5;
    qbiDeduction = Math.max(0, (netProfit - reasonableSalary) * 0.2);
  }

  const seTax = ssTax + medicareTax;
  const standardDeduction = US_2026_CONSTANTS.standardDeduction[filing];
  const federalTaxable = Math.max(0, netProfit - halfSeDeduction - standardDeduction - qbiDeduction);
  const { tax: federalTax } = computeFederalTax2026(federalTaxable, filing);
  const stateTax = computeStateTax2026(Math.max(0, netProfit - halfSeDeduction), state, filing);

  const totalTax = federalTax + seTax + stateTax;
  const takeHome = Math.max(0, netProfit - totalTax);
  const effectiveRate = netProfit > 0 ? (totalTax / netProfit) * 100 : 0;

  return {
    netProfit,
    federalTax,
    ssTax,
    medicareTax,
    seTax,
    stateTax,
    totalTax,
    takeHome,
    quarterlyPayment: totalTax / 4,
    effectiveRate,
  };
}

export default function TaxCalculator({ initialStateSlug = "california" }: { initialStateSlug?: string }) {
  const [incomeType, setIncomeType] = useState<UsIncomeType>("1099");
  const [inputPeriod, setInputPeriod] = useState<PeriodKey>("year");
  const [inputAmount, setInputAmount] = useState(100000);
  const [expenses, setExpenses] = useState(10000);
  const [filing, setFiling] = useState<"single" | "married">("single");
  const [stateSlug, setStateSlug] = useState(initialStateSlug);
  const [moreOpen, setMoreOpen] = useState(false);
  const [reverseMode, setReverseMode] = useState(false);

  const [activeTab, setActiveTab] = useState<"summary" | "breakdown">("summary");
  const [resultPeriod, setResultPeriod] = useState<PeriodKey>("month");
  const [showAllStatesTable, setShowAllStatesTable] = useState(false);
  const [history, setHistory] = useState<SavedScenario<TaxCalcInput>[]>([]);

  useEffect(() => {
    setHistory(loadScenarios<TaxCalcInput>("us-tax"));
    const params = new URLSearchParams(window.location.search);
    if (params.get("gross")) {
      setInputPeriod("year");
      setInputAmount(Number(params.get("gross")) || 100000);
    }
    if (params.get("exp")) setExpenses(Number(params.get("exp")) || 10000);
    if (params.get("state")) setStateSlug(params.get("state") || initialStateSlug);
    if (params.get("filing") === "married") setFiling("married");
    const t = params.get("type");
    if (t === "w2" || t === "1099" || t === "business") setIncomeType(t);
  }, [initialStateSlug]);

  const stateA = useMemo(() => US_STATES.find((s) => s.slug === stateSlug) || US_STATES[0], [stateSlug]);
  const incomeMeta = US_INCOME_TYPES.find((i) => i.id === incomeType) || US_INCOME_TYPES[0];
  const rawAnnualInput = inputAmount * PERIOD_DIVISORS[inputPeriod].div;

  const handleInputPeriodChange = (nextPeriod: PeriodKey) => {
    if (nextPeriod === inputPeriod) return;
    const nextAmt = Math.round(rawAnnualInput / PERIOD_DIVISORS[nextPeriod].div);
    setInputPeriod(nextPeriod);
    setInputAmount(nextAmt);
  };

  const sliderCfg = useMemo(() => {
    switch (inputPeriod) {
      case "month":
        return { min: 1000, max: 30000, step: 100 };
      case "biweekly":
        return { min: 500, max: 15000, step: 50 };
      case "week":
        return { min: 250, max: 7500, step: 25 };
      case "day":
        return { min: 50, max: 1500, step: 10 };
      case "hour":
        return { min: 10, max: 200, step: 1 };
      default:
        return { min: 20000, max: 350000, step: 2500 };
    }
  }, [inputPeriod]);

  const annualGross = useMemo(() => {
    if (!reverseMode) return rawAnnualInput;
    const exp = incomeType === "w2" ? 0 : expenses;
    let lo = rawAnnualInput + exp;
    let hi = (rawAnnualInput + exp) * 2.2 + 50000;
    for (let i = 0; i < 24; i++) {
      const mid = (lo + hi) / 2;
      const r = computeUsTax(mid, expenses, filing, stateA, incomeType);
      if (r.takeHome < rawAnnualInput) lo = mid;
      else hi = mid;
    }
    return Math.round((lo + hi) / 2);
  }, [reverseMode, rawAnnualInput, expenses, filing, stateA, incomeType]);

  const res = useMemo(
    () => computeUsTax(annualGross, expenses, filing, stateA, incomeType),
    [annualGross, expenses, filing, stateA, incomeType]
  );

  const div = PERIOD_DIVISORS[resultPeriod].div;
  const fmt = (val: number) => `$${Math.round(val / div).toLocaleString("en-US")}`;

  const stateComparisonRows = useMemo(() => {
    const list = showAllStatesTable
      ? US_STATES
      : US_STATES.filter((s) => ["california", "texas", "new-york", "florida", "washington", "illinois"].includes(s.slug) || s.slug === stateA.slug);

    return list.map((st) => {
      const r = computeUsTax(annualGross, expenses, filing, st, incomeType);
      return {
        state: st,
        takeHomePeriod: r.takeHome / div,
        diffPeriod: (r.takeHome - res.takeHome) / div,
        effectiveRate: r.effectiveRate,
      };
    });
  }, [showAllStatesTable, annualGross, expenses, filing, stateA, res.takeHome, div, incomeType]);

  const usMedianAnnual = 63795;
  const maxBar = Math.max(annualGross, usMedianAnnual, 1) * 1.1;

  const csvRows = [
    { metric: "Income Type", value: incomeMeta.badge },
    { metric: "State", value: stateA.name },
    { metric: "Annual Gross Income", value: `$${Math.round(annualGross).toLocaleString()}` },
    { metric: "Deductible Expenses", value: `$${incomeType === "w2" ? 0 : expenses.toLocaleString()}` },
    { metric: "Federal Income Tax", value: `$${Math.round(res.federalTax).toLocaleString()}` },
    { metric: "Social Security Tax", value: `$${Math.round(res.ssTax).toLocaleString()}` },
    { metric: "Medicare Tax", value: `$${Math.round(res.medicareTax).toLocaleString()}` },
    { metric: `${stateA.name} State Tax`, value: `$${Math.round(res.stateTax).toLocaleString()}` },
    { metric: "Total Annual Tax", value: `$${Math.round(res.totalTax).toLocaleString()}` },
    { metric: "Annual Take-Home Pay", value: `$${Math.round(res.takeHome).toLocaleString()}` },
    { metric: "Effective Tax Rate", value: `${res.effectiveRate.toFixed(1)}%` },
  ];

  const handleSave = () => {
    const updated = saveScenario<TaxCalcInput>("us-tax", {
      label: `${stateA.abbr} · ${incomeMeta.badge}`,
      summary: `Net: $${Math.round(res.takeHome / 12).toLocaleString()}/mo (${res.effectiveRate.toFixed(1)}% tax)`,
      data: { annualGross, expenses, filing, stateSlug, incomeType },
    });
    setHistory(updated);
  };

  return (
    <div className="space-y-6">
      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* LEFT RAIL */}
        <aside className="min-w-0 rounded-lg border border-[#dee2e6] bg-[#eff3f7] p-4 sm:p-5 lg:sticky lg:top-20 lg:col-span-4 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#2c3e50]">
              Tax Calculator{" "}
              <span className="border-b-2 border-[#f2690d] pb-0.5 text-[#2c3e50]">US</span>
            </h2>
            <div className="flex gap-1 text-[11px] font-semibold">
              <Link href="/global/uk" className="rounded bg-white px-1.5 py-0.5 text-[#5a6272] hover:text-[#1b809e] border border-[#dee2e6]">🇬🇧</Link>
              <Link href="/global/canada" className="rounded bg-white px-1.5 py-0.5 text-[#5a6272] hover:text-[#1b809e] border border-[#dee2e6]">🇨🇦</Link>
              <Link href="/global/australia" className="rounded bg-white px-1.5 py-0.5 text-[#5a6272] hover:text-[#1b809e] border border-[#dee2e6]">🇦🇺</Link>
            </div>
          </div>

          {/* Income Type Selector (Salaried W-2 vs Freelance 1099 vs Business LLC/S-Corp) */}
          <div className="rounded-lg border border-[#dee2e6] bg-white p-3 space-y-2">
            <label className="block text-xs font-bold text-[#2c3e50]">Income / Employment Type</label>
            <div className="grid grid-cols-3 gap-1 rounded-md bg-[#eff3f7] p-1">
              {US_INCOME_TYPES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setIncomeType(t.id)}
                  className={`rounded px-1.5 py-1.5 text-[11px] font-bold transition ${
                    incomeType === t.id
                      ? "bg-[#1b809e] text-white shadow-xs"
                      : "text-[#5a6272] hover:text-[#2c3e50]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-[#5a6272]">{incomeMeta.desc}</p>
          </div>

          {/* Salary + Period Inline Row */}
          <div className="rounded-lg border border-[#dee2e6] bg-white p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="gross-amt" className="text-xs font-bold text-[#2c3e50]">
                {reverseMode ? "Target take-home" : incomeType === "w2" ? "Enter gross salary" : "Enter gross revenue"}
              </label>
              <select
                value={inputPeriod}
                onChange={(e) => handleInputPeriodChange(e.target.value as PeriodKey)}
                className="rounded border border-[#dee2e6] bg-[#f3f7fb] px-2 py-1 text-xs font-semibold text-[#1b809e] focus:outline-none"
              >
                {Object.entries(PERIOD_DIVISORS).map(([k, v]) => (
                  <option key={k} value={k}>{v.label}</option>
                ))}
              </select>
            </div>

            {/* Quick Annual / Monthly / Biweekly / Hourly Switcher */}
            <div className="grid grid-cols-4 gap-1 rounded-md bg-[#eff3f7] p-1" role="group" aria-label="Income frequency">
              {(["year", "month", "biweekly", "hour"] as PeriodKey[]).map((pKey) => (
                <button
                  key={pKey}
                  type="button"
                  onClick={() => handleInputPeriodChange(pKey)}
                  className={`rounded px-1.5 py-1 text-[11px] font-bold transition ${
                    inputPeriod === pKey
                      ? "bg-[#1b809e] text-white shadow-xs"
                      : "text-[#5a6272] hover:text-[#2c3e50]"
                  }`}
                >
                  {pKey === "year" ? "Annual" : pKey === "month" ? "Monthly" : pKey === "biweekly" ? "Biweekly" : "Hourly"}
                </button>
              ))}
            </div>

            <div className="flex overflow-hidden rounded-md border border-[#ced4da] bg-white focus-within:border-[#1b809e] focus-within:ring-1 focus-within:ring-[#1b809e]">
              <span className="flex items-center border-r border-[#dee2e6] bg-[#f3f7fb] px-3 text-xs font-bold text-[#5a6272]">
                USD ($)
              </span>
              <input
                id="gross-amt"
                type="number"
                min={0}
                value={inputAmount}
                onChange={(e) => setInputAmount(Math.max(0, Number(e.target.value)))}
                className="w-full px-3 py-2 text-sm font-bold text-[#2c3e50] focus:outline-none"
              />
              <span className="flex items-center border-l border-[#dee2e6] bg-[#f8fafc] px-2.5 text-[11px] font-semibold text-[#5a6272]">
                /{PERIOD_DIVISORS[inputPeriod].short.toLowerCase()}
              </span>
            </div>

            <input
              type="range"
              min={sliderCfg.min}
              max={sliderCfg.max}
              step={sliderCfg.step}
              value={Math.min(sliderCfg.max, Math.max(sliderCfg.min, inputAmount))}
              onChange={(e) => setInputAmount(Number(e.target.value))}
              className="w-full"
            />

            {inputPeriod !== "year" && (
              <p className="text-[11px] text-[#5a6272]">
                Annualized for 2026 tax brackets:{" "}
                <strong className="text-[#2c3e50]">${Math.round(rawAnnualInput).toLocaleString("en-US")}/yr</strong>
              </p>
            )}
          </div>

          {/* State Selector */}
          <div className="rounded-lg border border-[#dee2e6] bg-white p-3.5">
            <label className="block text-xs font-bold text-[#2c3e50]">State (50 US States + DC)</label>
            <select
              value={stateSlug}
              onChange={(e) => setStateSlug(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-[#ced4da] bg-white px-3 py-2 text-sm font-medium text-[#2c3e50] focus:border-[#1b809e] focus:outline-none"
            >
              {US_STATES.map((st) => (
                <option key={st.slug} value={st.slug}>
                  {st.name} ({st.hasNoIncomeTax ? "0% State Tax" : `${st.stateIncomeTaxRate}%`})
                </option>
              ))}
            </select>
          </div>

          {/* Progressive Disclosure: More Options */}
          <button
            type="button"
            onClick={() => setMoreOpen((v) => !v)}
            className="flex w-full items-center justify-between rounded-lg border border-[#dee2e6] bg-white px-3.5 py-2.5 text-left transition hover:bg-[#f3f7fb]"
          >
            <div>
              <span className="flex items-center gap-1.5 text-xs font-bold text-[#2c3e50]">
                {moreOpen ? <Minus className="h-3.5 w-3.5 text-[#f2690d]" /> : <Plus className="h-3.5 w-3.5 text-[#f2690d]" />}
                {moreOpen ? "Hide Options" : "More Options"}
              </span>
              <span className="block text-[11px] text-[#8298ac]">
                filing status {incomeType !== "w2" ? "• business expenses" : "• deductions"}
              </span>
            </div>
            {moreOpen ? <ChevronUp className="h-4 w-4 text-[#8298ac]" /> : <ChevronDown className="h-4 w-4 text-[#8298ac]" />}
          </button>

          {moreOpen && (
            <div className="rounded-lg border border-[#dee2e6] bg-white p-3.5 space-y-3">
              {incomeType !== "w2" && (
                <div>
                  <div className="flex justify-between text-xs font-bold text-[#2c3e50]">
                    <label>Business Expenses ($/yr)</label>
                    <span className="text-[#1b809e]">${expenses.toLocaleString()}</span>
                  </div>
                  <input
                    type="number"
                    min={0}
                    step={500}
                    value={expenses}
                    onChange={(e) => setExpenses(Math.max(0, Number(e.target.value)))}
                    className="mt-1.5 w-full rounded-md border border-[#ced4da] px-3 py-1.5 text-sm text-[#2c3e50]"
                  />
                </div>
              )}
              <div>
                <label className="block text-xs font-bold text-[#2c3e50]">Filing Status</label>
                <select
                  value={filing}
                  onChange={(e) => setFiling(e.target.value as "single" | "married")}
                  className="mt-1.5 w-full rounded-md border border-[#ced4da] bg-white px-3 py-1.5 text-sm text-[#2c3e50]"
                >
                  <option value="single">Single</option>
                  <option value="married">Married Filing Jointly</option>
                </select>
              </div>
            </div>
          )}

          {/* Reverse Calculation Toggle */}
          <label className="flex cursor-pointer items-center justify-between rounded-lg border border-[#1b809e]/30 bg-[#f7fafc] px-3.5 py-2.5">
            <span className="text-xs font-semibold text-[#2c3e50]">Reverse calculation (net to gross)</span>
            <input
              type="checkbox"
              checked={reverseMode}
              onChange={(e) => setReverseMode(e.target.checked)}
              className="h-4 w-4 accent-[#1b809e]"
            />
          </label>

          <button
            type="button"
            onClick={handleSave}
            className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-[#2c3e50] bg-[#1b809e] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#18708c]"
          >
            <Calculator className="h-4 w-4" />
            Save Snapshot &amp; Compare
          </button>
        </aside>

        {/* RIGHT CANVAS */}
        <div className="min-w-0 space-y-6 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold text-[#2c3e50]">Your Take-Home Pay ({stateA.name})</h2>
              <p className="text-xs text-[#5a6272]">
                <strong>{incomeMeta.badge}</strong> &middot; Based on <strong>${Math.round(annualGross).toLocaleString()}/year</strong> gross &middot; 2026 IRS rates
              </p>
            </div>
            <CalculatorToolbar
              calculatorId="us-tax"
              calculatorTitle={`US ${incomeMeta.badge} Tax - ${stateA.name}`}
              shareQuery={{ gross: Math.round(annualGross), exp: expenses, state: stateSlug, filing, type: incomeType }}
              csvRows={csvRows}
              onSaveHistory={handleSave}
              embedPath={`/tax/${stateSlug}`}
            />
          </div>

          <div className="sat-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#eff3f7] pb-4">
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                <span className="rounded bg-[#1b809e] px-2.5 py-1 text-white">{incomeMeta.badge}</span>
                <span className="rounded bg-[#eaf4fa] px-2.5 py-1 text-[#1b809e]">{stateA.name}</span>
                <span className="rounded bg-[#eaf4fa] px-2.5 py-1 text-[#2c3e50]">
                  {filing === "married" ? "Married Joint" : "Single"}
                </span>
                {incomeType !== "w2" && (
                  <span className="rounded bg-[#eaf4fa] px-2.5 py-1 text-[#2c3e50]">
                    Expenses: ${expenses.toLocaleString()}
                  </span>
                )}
              </div>
              <span className="rounded-full bg-[#f2690d]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#c4550b]">
                2026 IRS Rates
              </span>
            </div>

            <div className="my-5 flex justify-center">
              <div className="inline-flex rounded-full bg-[#eff3f7] p-1 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setActiveTab("summary")}
                  className={`rounded-full px-5 py-1.5 transition ${
                    activeTab === "summary" ? "bg-[#1b809e] text-white shadow-sm" : "text-[#5a6272] hover:text-[#2c3e50]"
                  }`}
                >
                  Summary
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("breakdown")}
                  className={`rounded-full px-5 py-1.5 transition ${
                    activeTab === "breakdown" ? "bg-[#1b809e] text-white shadow-sm" : "text-[#5a6272] hover:text-[#2c3e50]"
                  }`}
                >
                  Tax breakdown
                </button>
              </div>
            </div>

            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-semibold text-[#5a6272]">Display pay period:</span>
              <select
                value={resultPeriod}
                onChange={(e) => setResultPeriod(e.target.value as PeriodKey)}
                className="rounded-md border border-[#dee2e6] bg-[#f3f7fb] px-3 py-1 text-xs font-bold text-[#1b809e] focus:outline-none"
              >
                {Object.entries(PERIOD_DIVISORS).map(([k, v]) => (
                  <option key={k} value={k}>{v.short}</option>
                ))}
              </select>
            </div>

            {activeTab === "summary" ? (
              <div className="grid items-center gap-6 md:grid-cols-12">
                <div className="md:col-span-6">
                  <DonutChart
                    centerValue={`${res.effectiveRate.toFixed(1)}%`}
                    centerLabel="Taxes"
                    segments={[
                      { label: "After Tax (Take-Home)", value: res.takeHome / div, color: "#1b809e" },
                      { label: "Total Tax Due", value: res.totalTax / div, color: "#f2690d" },
                    ]}
                  />
                </div>
                <div className="space-y-2.5 md:col-span-6">
                  <div className="flex items-center justify-between rounded-lg border border-[#dee2e6] px-4 py-3">
                    <span className="text-sm font-medium text-[#5a6272]">Before Tax ({PERIOD_DIVISORS[resultPeriod].short})</span>
                    <span className="text-base font-bold text-[#2c3e50]">{fmt(res.netProfit)}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-[#eaf4fa] px-4 py-3.5 ring-1 ring-[#1b809e]/25">
                    <span className="text-sm font-bold text-[#1b809e]">After Tax ({PERIOD_DIVISORS[resultPeriod].short})</span>
                    <span className="text-xl font-bold text-[#2c3e50]">{fmt(res.takeHome)}</span>
                  </div>
                  {incomeType !== "w2" && (
                    <div className="flex items-center justify-between rounded-lg bg-[#f3f7fb] px-4 py-2.5 text-xs">
                      <span className="font-medium text-[#5a6272]">Quarterly IRS Form 1040-ES</span>
                      <span className="font-bold text-[#f2690d]">${Math.round(res.quarterlyPayment).toLocaleString()} / qtr</span>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between border-b border-[#eff3f7] px-3 py-2.5">
                  <span className="flex items-center gap-2 font-semibold text-[#2c3e50]">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#2c3e50]" />
                    Before Tax ({incomeType === "w2" ? "Gross Salary" : "Net Business Profit"})
                  </span>
                  <span className="font-bold text-[#2c3e50]">{fmt(res.netProfit)}</span>
                </div>

                <div className="flex items-center justify-between px-3 pt-2">
                  <span className="flex items-center gap-2 font-bold text-[#f2690d]">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#f2690d]" />
                    Tax Due ({res.effectiveRate.toFixed(1)}% effective)
                  </span>
                  <span className="font-bold text-[#f2690d]">-{fmt(res.totalTax)}</span>
                </div>

                <div className="space-y-1.5 pl-7 pr-3 pb-2 text-xs text-[#5a6272]">
                  <div className="flex justify-between">
                    <span><span className="text-[#f2690d]">&rarr;</span> Federal Income Tax</span>
                    <span className="font-semibold text-[#2c3e50]">-{fmt(res.federalTax)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span><span className="text-[#f2690d]">&rarr;</span> Social Security ({incomeType === "w2" ? "6.2%" : "12.4%"})</span>
                    <span className="font-semibold text-[#2c3e50]">-{fmt(res.ssTax)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span><span className="text-[#f2690d]">&rarr;</span> Medicare ({incomeType === "w2" ? "1.45%" : "2.9%"})</span>
                    <span className="font-semibold text-[#2c3e50]">-{fmt(res.medicareTax)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span><span className="text-[#f2690d]">&rarr;</span> {stateA.name} State Tax</span>
                    <span className="font-semibold text-[#2c3e50]">-{fmt(res.stateTax)}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-lg bg-[#eaf4fa] px-4 py-3 font-bold text-[#2c3e50]">
                  <span className="flex items-center gap-2 text-[#1b809e]">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#1b809e]" />
                    After Tax (Take-Home)
                  </span>
                  <span className="text-lg">{fmt(res.takeHome)}</span>
                </div>
              </div>
            )}
          </div>

          <div className="sat-card p-6">
            <h3 className="text-base font-bold text-[#2c3e50]">Do You Earn a Good Income in the US?</h3>
            <p className="mt-1 text-xs text-[#5a6272]">
              Comparing your annual gross income against the U.S. median full-time earnings benchmark (BLS reference).
            </p>
            <div className="mt-4 space-y-3.5 text-xs">
              <div>
                <div className="mb-1 flex justify-between font-bold text-[#2c3e50]">
                  <span>Your Gross Income</span>
                  <span className="text-[#f2690d]">${Math.round(annualGross).toLocaleString()} / yr</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-[#eff3f7]">
                  <div
                    className="h-full rounded-full bg-[#f2690d] transition-all duration-300"
                    style={{ width: `${Math.min(100, (annualGross / maxBar) * 100)}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="mb-1 flex justify-between font-semibold text-[#5a6272]">
                  <span>US Median Annual Earnings</span>
                  <span className="text-[#1b809e]">${usMedianAnnual.toLocaleString()} / yr</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-[#eff3f7]">
                  <div
                    className="h-full rounded-full bg-[#1b809e] transition-all duration-300"
                    style={{ width: `${Math.min(100, (usMedianAnnual / maxBar) * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="sat-card overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dee2e6] px-6 py-4">
              <div>
                <h3 className="text-base font-bold text-[#2c3e50]">
                  Your Net Pay Across US States ({PERIOD_DIVISORS[resultPeriod].short})
                </h3>
                <p className="text-xs text-[#5a6272]">
                  {incomeMeta.badge} compared against {stateA.name}
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#f3f7fb] text-[#5a6272]">
                  <tr>
                    <th className="px-6 py-3 font-bold">State</th>
                    <th className="px-4 py-3 font-bold text-right">After Tax ({PERIOD_DIVISORS[resultPeriod].short})</th>
                    <th className="px-4 py-3 font-bold text-right">Eff. Tax</th>
                    <th className="px-6 py-3 font-bold text-right">Difference</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eff3f7]">
                  {stateComparisonRows.map((row) => {
                    const isCurrent = row.state.slug === stateA.slug;
                    const diffRounded = Math.round(row.diffPeriod);
                    return (
                      <tr key={row.state.slug} className={isCurrent ? "bg-[#eaf4fa] font-bold" : "hover:bg-[#f3f7fb]"}>
                        <td className="px-6 py-3 text-[#2c3e50]">
                          <Link href={`/tax/${row.state.slug}`} className="hover:text-[#1b809e] hover:underline">
                            {row.state.name} ({row.state.abbr})
                          </Link>
                        </td>
                        <td className="px-4 py-3 text-right font-bold text-[#2c3e50]">
                          ${Math.round(row.takeHomePeriod).toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-right text-[#5a6272]">{row.effectiveRate.toFixed(1)}%</td>
                        <td className="px-6 py-3 text-right">
                          {isCurrent ? (
                            <span className="rounded bg-white px-2 py-0.5 text-[11px] font-semibold text-[#1b809e] ring-1 ring-[#1b809e]/20">
                              Selected
                            </span>
                          ) : diffRounded >= 0 ? (
                            <span className="rounded bg-[#eaf7f1] px-2 py-0.5 text-[11px] font-bold text-[#0c9b69]">
                              ▲ +${diffRounded.toLocaleString()}
                            </span>
                          ) : (
                            <span className="rounded bg-[#fdecec] px-2 py-0.5 text-[11px] font-bold text-[#e42930]">
                              ▼ -${Math.abs(diffRounded).toLocaleString()}
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <button
              type="button"
              onClick={() => setShowAllStatesTable((v) => !v)}
              className="w-full border-t border-[#dee2e6] bg-[#f8fafc] py-3 text-xs font-bold text-[#1b809e] hover:bg-[#eff3f7] transition"
            >
              {showAllStatesTable ? "− Show fewer states" : `+ Show all ${US_STATES.length} US states`}
            </button>
          </div>

          {history.length > 0 && (
            <div className="no-print sat-card p-5">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-sm font-bold text-[#2c3e50]">
                  <History className="h-4 w-4 text-[#1b809e]" />
                  Recent Saved Snapshots
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    clearScenarios("us-tax");
                    setHistory([]);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#e42930] hover:underline"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Clear
                </button>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {history.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setReverseMode(false);
                      setInputPeriod("year");
                      setInputAmount(item.data.annualGross);
                      setExpenses(item.data.expenses);
                      setFiling(item.data.filing);
                      setStateSlug(item.data.stateSlug);
                      if (item.data.incomeType) setIncomeType(item.data.incomeType);
                    }}
                    className="rounded-lg border border-[#dee2e6] p-3 text-left hover:border-[#1b809e] hover:bg-[#eaf4fa]/50 transition"
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-[#2c3e50]">
                      <span>{item.label}</span>
                      <span className="font-normal text-[#8298ac]">{item.timestamp}</span>
                    </div>
                    <p className="mt-1 text-xs text-[#5a6272]">{item.summary}</p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
