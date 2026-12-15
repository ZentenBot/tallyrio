"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { US_STATES, USStateData } from "@/data/usStates";
import { computeFederalTax2026, computeStateTax2026, US_2026_CONSTANTS } from "@/lib/usTax2026";
import DonutChart from "@/components/DonutChart";
import CalculatorToolbar from "@/components/CalculatorToolbar";
import { Plus, Minus, ChevronDown, ChevronUp } from "lucide-react";

type PeriodKey = "year" | "month" | "semimonthly" | "biweekly" | "week" | "day" | "hour";
type FilingStatus = "single" | "married" | "hoh";

function computeW2SalaryTax(
  annualGross: number,
  bonusAnnual: number,
  k401Pct: number,
  healthMonthly: number,
  filing: FilingStatus,
  state: USStateData
) {
  const totalGross = Math.max(0, annualGross + bonusAnnual);
  const k401Contribution = Math.min(US_2026_CONSTANTS.k401Limit, totalGross * (k401Pct / 100));
  const annualHealth = Math.max(0, healthMonthly * 12);
  const preTaxDeductions = k401Contribution + annualHealth;

  // FICA applies to gross minus Section 125 health (401k is still FICA-taxable)
  const ficaWages = Math.max(0, totalGross - annualHealth);
  const ssTax = Math.min(ficaWages, US_2026_CONSTANTS.ssWageCap) * 0.062;
  const medicareTax =
    ficaWages * 0.0145 + Math.max(0, ficaWages - (filing === "married" ? 250000 : 200000)) * 0.009;

  const standardDeduction = US_2026_CONSTANTS.standardDeduction[filing];
  const federalTaxable = Math.max(0, totalGross - preTaxDeductions - standardDeduction);
  const { tax: federalTax } = computeFederalTax2026(federalTaxable, filing);
  const stateTax = computeStateTax2026(Math.max(0, totalGross - preTaxDeductions), state, filing);

  const totalTax = federalTax + ssTax + medicareTax + stateTax;
  const takeHome = Math.max(0, totalGross - preTaxDeductions - totalTax);
  const effectiveTaxRate = totalGross > 0 ? (totalTax / totalGross) * 100 : 0;

  return {
    totalGross,
    k401Contribution,
    annualHealth,
    preTaxDeductions,
    federalTax,
    ssTax,
    medicareTax,
    stateTax,
    totalTax,
    takeHome,
    effectiveTaxRate,
  };
}

export default function UsSalaryCalculator({
  initialSalary = 85000,
  initialStateSlug = "california",
}: {
  initialSalary?: number;
  initialStateSlug?: string;
} = {}) {
  const [inputPeriod, setInputPeriod] = useState<PeriodKey>("year");
  const [inputAmount, setInputAmount] = useState(initialSalary);
  const [stateSlug, setStateSlug] = useState(initialStateSlug);
  const [filing, setFiling] = useState<FilingStatus>("single");
  const [hoursPerWeek, setHoursPerWeek] = useState(40);
  const [weeksPerYear, setWeeksPerYear] = useState(52);
  const [bonusPct, setBonusPct] = useState(0);
  const [k401Pct, setK401Pct] = useState(5);
  const [healthMonthly, setHealthMonthly] = useState(150);
  const [moreOpen, setMoreOpen] = useState(false);
  const [reverseMode, setReverseMode] = useState(false);

  const [activeTab, setActiveTab] = useState<"summary" | "breakdown">("summary");
  const [resultPeriod, setResultPeriod] = useState<PeriodKey>("month");
  const [showAllStates, setShowAllStates] = useState(false);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const rawSalary = p.get("salary");
    if (rawSalary !== null) {
      const parsed = Number(rawSalary);
      if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 10_000_000) {
        setInputPeriod("year");
        setInputAmount(parsed);
      }
    }
    const rawState = p.get("state");
    if (rawState && US_STATES.some((s) => s.slug === rawState)) {
      setStateSlug(rawState);
    }
  }, []);

  const periodDivisors = useMemo(
    (): Record<PeriodKey, { label: string; short: string; div: number }> => ({
      year: { label: "per year", short: "Year", div: 1 },
      month: { label: "per month", short: "Month", div: 12 },
      semimonthly: { label: "semimonthly", short: "Semimonthly", div: 24 },
      biweekly: { label: "biweekly", short: "Biweekly", div: 26 },
      week: { label: "per week", short: "Week", div: Math.max(1, weeksPerYear) },
      day: { label: "per day", short: "Day", div: Math.max(1, weeksPerYear * 5) },
      hour: { label: "per hour", short: "Hour", div: Math.max(1, weeksPerYear * hoursPerWeek) },
    }),
    [hoursPerWeek, weeksPerYear]
  );

  const stateA = useMemo(() => US_STATES.find((s) => s.slug === stateSlug) || US_STATES[0], [stateSlug]);
  const rawAnnualInput = inputAmount * periodDivisors[inputPeriod].div;

  const handleInputPeriodChange = (nextPeriod: PeriodKey) => {
    if (nextPeriod === inputPeriod) return;
    const nextAmt = Math.round(rawAnnualInput / periodDivisors[nextPeriod].div);
    setInputPeriod(nextPeriod);
    setInputAmount(nextAmt);
  };

  const sliderCfg = useMemo(() => {
    switch (inputPeriod) {
      case "month":
        return { min: 1000, max: 25000, step: 100 };
      case "semimonthly":
      case "biweekly":
        return { min: 500, max: 12500, step: 50 };
      case "week":
        return { min: 250, max: 6000, step: 25 };
      case "day":
        return { min: 50, max: 1200, step: 10 };
      case "hour":
        return { min: 10, max: 150, step: 1 };
      default:
        return { min: 20000, max: 300000, step: 2500 };
    }
  }, [inputPeriod]);

  const baseAnnualSalary = useMemo(() => {
    if (!reverseMode) return rawAnnualInput;
    let lo = rawAnnualInput;
    let hi = rawAnnualInput * 2.2 + 50000;
    for (let i = 0; i < 24; i++) {
      const mid = (lo + hi) / 2;
      const r = computeW2SalaryTax(mid, mid * (bonusPct / 100), k401Pct, healthMonthly, filing, stateA);
      if (r.takeHome < rawAnnualInput) lo = mid;
      else hi = mid;
    }
    return Math.round((lo + hi) / 2);
  }, [reverseMode, rawAnnualInput, bonusPct, k401Pct, healthMonthly, filing, stateA]);

  const bonusAnnual = baseAnnualSalary * (bonusPct / 100);
  const res = useMemo(
    () => computeW2SalaryTax(baseAnnualSalary, bonusAnnual, k401Pct, healthMonthly, filing, stateA),
    [baseAnnualSalary, bonusAnnual, k401Pct, healthMonthly, filing, stateA]
  );

  const div = periodDivisors[resultPeriod].div;
  const fmt = (val: number) => `$${Math.round(val / div).toLocaleString("en-US")}`;

  const stateComparisonRows = useMemo(() => {
    const list = showAllStates
      ? US_STATES
      : US_STATES.filter(
          (s) =>
            ["california", "texas", "new-york", "florida", "washington", "illinois"].includes(s.slug) ||
            s.slug === stateA.slug
        );
    return list.map((st) => {
      const r = computeW2SalaryTax(baseAnnualSalary, bonusAnnual, k401Pct, healthMonthly, filing, st);
      return {
        state: st,
        takeHomePeriod: r.takeHome / div,
        diffPeriod: (r.takeHome - res.takeHome) / div,
        effectiveRate: r.effectiveTaxRate,
      };
    });
  }, [showAllStates, baseAnnualSalary, bonusAnnual, k401Pct, healthMonthly, filing, stateA, res.takeHome, div]);

  const usMedian = 63795;
  const maxBar = Math.max(res.totalGross, usMedian, 1) * 1.1;

  const csvRows = [
    { metric: "State", value: stateA.name },
    { metric: "Annual Gross Salary (+ Bonus)", value: `$${Math.round(res.totalGross).toLocaleString()}` },
    { metric: `401(k) Contribution (${k401Pct}%)`, value: `$${Math.round(res.k401Contribution).toLocaleString()}` },
    { metric: "Health Insurance / HSA (Annual)", value: `$${Math.round(res.annualHealth).toLocaleString()}` },
    { metric: "Federal Income Tax", value: `$${Math.round(res.federalTax).toLocaleString()}` },
    { metric: "Social Security (6.2%)", value: `$${Math.round(res.ssTax).toLocaleString()}` },
    { metric: "Medicare (1.45%)", value: `$${Math.round(res.medicareTax).toLocaleString()}` },
    { metric: `${stateA.name} State Tax`, value: `$${Math.round(res.stateTax).toLocaleString()}` },
    { metric: "Total Annual Tax", value: `$${Math.round(res.totalTax).toLocaleString()}` },
    { metric: "Annual Take-Home Pay", value: `$${Math.round(res.takeHome).toLocaleString()}` },
    { metric: "Biweekly Paycheck (After Tax)", value: `$${Math.round(res.takeHome / 26).toLocaleString()}` },
    { metric: "Effective Tax Rate", value: `${res.effectiveTaxRate.toFixed(1)}%` },
  ];

  return (
    <div className="grid items-start gap-6 lg:grid-cols-12">
      {/* LEFT STICKY ICE-GRAY INPUT RAIL */}
      <aside className="min-w-0 rounded-lg border border-[#dee2e6] bg-[#eff3f7] p-4 sm:p-5 lg:sticky lg:top-20 lg:col-span-4 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#2c3e50]">
            Salary Calculator{" "}
            <span className="border-b-2 border-[#f2690d] pb-0.5">US</span>
          </h2>
          <Link href="/tax" className="rounded bg-white px-2 py-0.5 text-[11px] font-bold text-[#1b809e] border border-[#dee2e6] hover:border-[#1b809e]">
            1099 / LLC &rarr;
          </Link>
        </div>

        {/* Gross Salary + Period */}
        <div className="rounded-lg border border-[#dee2e6] bg-white p-3.5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="us-salary-amt" className="text-xs font-bold text-[#2c3e50]">
              {reverseMode ? "Target net salary" : "Enter gross salary"}
            </label>
            <select
              value={inputPeriod}
              onChange={(e) => handleInputPeriodChange(e.target.value as PeriodKey)}
              className="rounded border border-[#dee2e6] bg-[#f3f7fb] px-2 py-1 text-xs font-semibold text-[#1b809e]"
            >
              {Object.entries(periodDivisors).map(([k, v]) => (
                <option key={k} value={k}>{v.label}</option>
              ))}
            </select>
          </div>

          {/* Quick Annual / Monthly / Biweekly / Hourly Switcher */}
          <div className="grid grid-cols-4 gap-1 rounded-md bg-[#eff3f7] p-1" role="group" aria-label="Salary pay frequency">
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
              id="us-salary-amt"
              type="number"
              min={0}
              value={inputAmount}
              onChange={(e) => setInputAmount(Math.max(0, Number(e.target.value)))}
              className="w-full px-3 py-2 text-sm font-bold text-[#2c3e50] focus:outline-none"
            />
            <span className="flex items-center border-l border-[#dee2e6] bg-[#f8fafc] px-2.5 text-[11px] font-semibold text-[#5a6272]">
              /{periodDivisors[inputPeriod].short.toLowerCase()}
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
            className="mt-1.5 w-full rounded-md border border-[#ced4da] bg-white px-3 py-2 text-sm font-medium text-[#2c3e50]"
          >
            {US_STATES.map((st) => (
              <option key={st.slug} value={st.slug}>
                {st.name} ({st.hasNoIncomeTax ? "0% State Tax" : `${st.stateIncomeTaxRate}%`})
              </option>
            ))}
          </select>
        </div>

        {/* More Options (401k, Bonus, Health, Work Schedule, Filing Status) */}
        <button
          type="button"
          onClick={() => setMoreOpen((v) => !v)}
          className="flex w-full items-center justify-between rounded-lg border border-[#dee2e6] bg-white px-3.5 py-2.5 text-left hover:bg-[#f3f7fb] transition"
        >
          <div>
            <span className="flex items-center gap-1.5 text-xs font-bold text-[#2c3e50]">
              {moreOpen ? <Minus className="h-3.5 w-3.5 text-[#f2690d]" /> : <Plus className="h-3.5 w-3.5 text-[#f2690d]" />}
              {moreOpen ? "Hide Options" : "More Options"}
            </span>
            <span className="block text-[11px] text-[#8298ac]">
              401(k) &bull; bonus &bull; health &bull; hours/wk &bull; filing status
            </span>
          </div>
          {moreOpen ? <ChevronUp className="h-4 w-4 text-[#8298ac]" /> : <ChevronDown className="h-4 w-4 text-[#8298ac]" />}
        </button>

        {moreOpen && (
          <div className="rounded-lg border border-[#dee2e6] bg-white p-3.5 space-y-3 text-xs">
            <div>
              <label className="block font-bold text-[#2c3e50]">Filing Status</label>
              <select value={filing} onChange={(e) => setFiling(e.target.value as FilingStatus)} className="mt-1 w-full rounded border border-[#ced4da] bg-white px-2.5 py-1.5 text-sm">
                <option value="single">Single</option>
                <option value="married">Married Filing Jointly</option>
                <option value="hoh">Head of Household</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block font-bold text-[#2c3e50]">401(k) (%)</label>
                <input type="number" min={0} max={50} value={k401Pct} onChange={(e) => setK401Pct(Math.max(0, Number(e.target.value)))} className="mt-1 w-full rounded border border-[#ced4da] px-2.5 py-1.5 text-sm" />
              </div>
              <div>
                <label className="block font-bold text-[#2c3e50]">Annual Bonus (%)</label>
                <input type="number" min={0} max={100} value={bonusPct} onChange={(e) => setBonusPct(Math.max(0, Number(e.target.value)))} className="mt-1 w-full rounded border border-[#ced4da] px-2.5 py-1.5 text-sm" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block font-bold text-[#2c3e50]">Health ($/mo)</label>
                <input type="number" min={0} step={25} value={healthMonthly} onChange={(e) => setHealthMonthly(Math.max(0, Number(e.target.value)))} className="mt-1 w-full rounded border border-[#ced4da] px-2 py-1.5 text-sm" />
              </div>
              <div>
                <label className="block font-bold text-[#2c3e50]">Hrs/wk</label>
                <input type="number" min={1} max={80} value={hoursPerWeek} onChange={(e) => setHoursPerWeek(Math.max(1, Number(e.target.value)))} className="mt-1 w-full rounded border border-[#ced4da] px-2 py-1.5 text-sm" />
              </div>
              <div>
                <label className="block font-bold text-[#2c3e50]">Wks/yr</label>
                <input type="number" min={1} max={52} value={weeksPerYear} onChange={(e) => setWeeksPerYear(Math.max(1, Number(e.target.value)))} className="mt-1 w-full rounded border border-[#ced4da] px-2 py-1.5 text-sm" />
              </div>
            </div>
          </div>
        )}

        <label className="flex cursor-pointer items-center justify-between rounded-lg border border-[#1b809e]/30 bg-[#f7fafc] px-3.5 py-2.5">
          <span className="text-xs font-semibold text-[#2c3e50]">Reverse calculation (net to gross)</span>
          <input type="checkbox" checked={reverseMode} onChange={(e) => setReverseMode(e.target.checked)} className="h-4 w-4 accent-[#1b809e]" />
        </label>
      </aside>

      {/* RIGHT PURE-WHITE RESULTS CANVAS */}
      <div className="min-w-0 space-y-6 lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-[#2c3e50]">Your US Take-Home Salary ({stateA.name})</h2>
            <p className="text-xs text-[#5a6272]">
              Gross: <strong>${Math.round(res.totalGross).toLocaleString()}/year</strong> &middot; W-2 Paycheck Estimate (2026 IRS)
            </p>
          </div>
          <CalculatorToolbar
            calculatorId="us-salary"
            calculatorTitle={`US Salary Calculator - ${stateA.name}`}
            shareQuery={{ salary: Math.round(baseAnnualSalary), state: stateSlug }}
            csvRows={csvRows}
            onSaveHistory={undefined}
            embedPath="/us-salary"
          />
        </div>

        <div className="sat-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#eff3f7] pb-4">
            <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold">
              <span className="rounded bg-[#eaf4fa] px-2.5 py-1 text-[#1b809e]">{stateA.name}</span>
              <span className="rounded bg-[#eaf4fa] px-2.5 py-1 text-[#2c3e50]">{hoursPerWeek} hrs/week</span>
              <span className="rounded bg-[#eaf4fa] px-2.5 py-1 text-[#2c3e50]">401(k): {k401Pct}%</span>
              <span className="rounded bg-[#eaf4fa] px-2.5 py-1 text-[#2c3e50]">Bonus: {bonusPct}%</span>
            </div>
            <span className="rounded-full bg-[#f2690d]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#c4550b]">
              2026 W-2 Rates
            </span>
          </div>

          <div className="my-5 flex justify-center">
            <div className="inline-flex rounded-full bg-[#eff3f7] p-1 text-xs font-bold">
              <button type="button" onClick={() => setActiveTab("summary")} className={`rounded-full px-5 py-1.5 transition ${activeTab === "summary" ? "bg-[#1b809e] text-white" : "text-[#5a6272]"}`}>
                Summary
              </button>
              <button type="button" onClick={() => setActiveTab("breakdown")} className={`rounded-full px-5 py-1.5 transition ${activeTab === "breakdown" ? "bg-[#1b809e] text-white" : "text-[#5a6272]"}`}>
                Tax breakdown
              </button>
            </div>
          </div>

          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-semibold text-[#5a6272]">Display pay period:</span>
            <select value={resultPeriod} onChange={(e) => setResultPeriod(e.target.value as PeriodKey)} className="rounded-md border border-[#dee2e6] bg-[#f3f7fb] px-3 py-1 text-xs font-bold text-[#1b809e]">
              {Object.entries(periodDivisors).map(([k, v]) => (
                <option key={k} value={k}>{v.short}</option>
              ))}
            </select>
          </div>

          {activeTab === "summary" ? (
            <div className="grid items-center gap-6 md:grid-cols-12">
              <div className="md:col-span-6">
                <DonutChart
                  centerValue={`${res.effectiveTaxRate.toFixed(1)}%`}
                  centerLabel="Taxes"
                  segments={[
                    { label: "After Tax (Take-Home)", value: res.takeHome / div, color: "#1b809e" },
                    { label: "Total Taxes", value: res.totalTax / div, color: "#f2690d" },
                    { label: "401(k) & Health", value: res.preTaxDeductions / div, color: "#64748b" },
                  ]}
                />
              </div>
              <div className="space-y-2.5 md:col-span-6">
                <div className="flex items-center justify-between rounded-lg border border-[#dee2e6] px-4 py-3">
                  <span className="text-sm font-medium text-[#5a6272]">Before Tax ({periodDivisors[resultPeriod].short})</span>
                  <span className="text-base font-bold text-[#2c3e50]">{fmt(res.totalGross)}</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-[#eaf4fa] px-4 py-3.5 ring-1 ring-[#1b809e]/25">
                  <span className="text-sm font-bold text-[#1b809e]">After Tax ({periodDivisors[resultPeriod].short})</span>
                  <span className="text-xl font-bold text-[#2c3e50]">{fmt(res.takeHome)}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-lg bg-[#f3f7fb] px-3 py-2">
                    <span className="block text-[#5a6272]">Biweekly Paycheck</span>
                    <strong className="text-[#2c3e50]">${Math.round(res.takeHome / 26).toLocaleString()}</strong>
                  </div>
                  <div className="rounded-lg bg-[#f3f7fb] px-3 py-2">
                    <span className="block text-[#5a6272]">Hourly Net</span>
                    <strong className="text-[#2c3e50]">${(res.takeHome / (weeksPerYear * hoursPerWeek)).toFixed(2)}/hr</strong>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-2 text-sm">
              <div className="flex justify-between border-b border-[#eff3f7] px-3 py-2.5">
                <span className="font-semibold text-[#2c3e50]">Before Tax (Gross Salary + Bonus)</span>
                <span className="font-bold text-[#2c3e50]">{fmt(res.totalGross)}</span>
              </div>
              {res.preTaxDeductions > 0 && (
                <div className="flex justify-between px-3 py-1.5 text-xs text-[#5a6272]">
                  <span>Pre-Tax Deductions (401k + Health)</span>
                  <span className="font-semibold text-[#2c3e50]">-{fmt(res.preTaxDeductions)}</span>
                </div>
              )}
              <div className="flex justify-between px-3 pt-2 font-bold text-[#f2690d]">
                <span>Tax Due ({res.effectiveTaxRate.toFixed(1)}%)</span>
                <span>-{fmt(res.totalTax)}</span>
              </div>
              <div className="space-y-1.5 pl-7 pr-3 pb-2 text-xs text-[#5a6272]">
                <div className="flex justify-between"><span><span className="text-[#f2690d]">&rarr;</span> Federal Income Tax</span><span className="font-semibold text-[#2c3e50]">-{fmt(res.federalTax)}</span></div>
                <div className="flex justify-between"><span><span className="text-[#f2690d]">&rarr;</span> Social Security (6.2%)</span><span className="font-semibold text-[#2c3e50]">-{fmt(res.ssTax)}</span></div>
                <div className="flex justify-between"><span><span className="text-[#f2690d]">&rarr;</span> Medicare (1.45%)</span><span className="font-semibold text-[#2c3e50]">-{fmt(res.medicareTax)}</span></div>
                <div className="flex justify-between"><span><span className="text-[#f2690d]">&rarr;</span> {stateA.name} State Tax</span><span className="font-semibold text-[#2c3e50]">-{fmt(res.stateTax)}</span></div>
              </div>
              <div className="flex justify-between rounded-lg bg-[#eaf4fa] px-4 py-3 font-bold text-[#2c3e50]">
                <span className="text-[#1b809e]">After Tax (Take-Home)</span>
                <span className="text-lg">{fmt(res.takeHome)}</span>
              </div>
            </div>
          )}
        </div>

        {/* Benchmark Bar */}
        <div className="sat-card p-6">
          <h3 className="text-base font-bold text-[#2c3e50]">Do You Earn a Good Salary in the US?</h3>
          <div className="mt-4 space-y-3 text-xs">
            <div>
              <div className="mb-1 flex justify-between font-bold text-[#2c3e50]">
                <span>Your Gross Salary</span>
                <span className="text-[#f2690d]">${Math.round(res.totalGross).toLocaleString()} / yr</span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-[#eff3f7]">
                <div className="h-full rounded-full bg-[#f2690d]" style={{ width: `${Math.min(100, (res.totalGross / maxBar) * 100)}%` }} />
              </div>
            </div>
            <div>
              <div className="mb-1 flex justify-between font-semibold text-[#5a6272]">
                <span>US Median Salary (BLS)</span>
                <span className="text-[#1b809e]">${usMedian.toLocaleString()} / yr</span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-[#eff3f7]">
                <div className="h-full rounded-full bg-[#1b809e]" style={{ width: `${Math.min(100, (usMedian / maxBar) * 100)}%` }} />
              </div>
            </div>
          </div>
        </div>

        {/* Net Salary Across US States */}
        <div className="sat-card overflow-hidden">
          <div className="border-b border-[#dee2e6] px-6 py-4">
            <h3 className="text-base font-bold text-[#2c3e50]">
              Your Net Salary Across US States ({periodDivisors[resultPeriod].short})
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#f3f7fb] text-[#5a6272]">
                <tr>
                  <th className="px-6 py-3 font-bold">State</th>
                  <th className="px-4 py-3 font-bold text-right">After Tax</th>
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
                      <td className="px-6 py-3 text-[#2c3e50]">{row.state.name} ({row.state.abbr})</td>
                      <td className="px-4 py-3 text-right font-bold text-[#2c3e50]">${Math.round(row.takeHomePeriod).toLocaleString()}</td>
                      <td className="px-4 py-3 text-right text-[#5a6272]">{row.effectiveRate.toFixed(1)}%</td>
                      <td className="px-6 py-3 text-right">
                        {isCurrent ? (
                          <span className="rounded bg-white px-2 py-0.5 text-[11px] font-semibold text-[#1b809e] ring-1 ring-[#1b809e]/20">Selected</span>
                        ) : diffRounded >= 0 ? (
                          <span className="rounded bg-[#eaf7f1] px-2 py-0.5 text-[11px] font-bold text-[#0c9b69]">▲ +${diffRounded.toLocaleString()}</span>
                        ) : (
                          <span className="rounded bg-[#fdecec] px-2 py-0.5 text-[11px] font-bold text-[#e42930]">▼ -${Math.abs(diffRounded).toLocaleString()}</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <button type="button" onClick={() => setShowAllStates((v) => !v)} className="w-full border-t border-[#dee2e6] bg-[#f8fafc] py-3 text-xs font-bold text-[#1b809e] hover:bg-[#eff3f7]">
            {showAllStates ? "− Show fewer states" : `+ Show all ${US_STATES.length} US states`}
          </button>
        </div>
      </div>
    </div>
  );
}
