"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { US_STATES } from "@/data/usStates";
import { calculateUsSalaryStatic } from "@/data/salaryPages";
import DonutChart from "@/components/DonutChart";
import CalculatorToolbar from "@/components/CalculatorToolbar";

const QUICK_HOURLY_RATES = [18, 20, 25, 30, 35, 40, 50, 60, 75, 100];

export default function HourlyToSalaryCalculator({ initialHourlyRate = 35 }: { initialHourlyRate?: number } = {}) {
  const [hourlyRate, setHourlyRate] = useState(initialHourlyRate);
  const [hoursPerWeek, setHoursPerWeek] = useState(40);
  const [overtimeHours, setOvertimeHours] = useState(0);
  const [weeksPerYear, setWeeksPerYear] = useState(52);
  const [stateSlug, setStateSlug] = useState("texas");
  const [filing, setFiling] = useState<"single" | "married">("single");

  const state = useMemo(
    () => US_STATES.find((s) => s.slug === stateSlug) || US_STATES[0],
    [stateSlug]
  );

  const regularAnnual = hourlyRate * hoursPerWeek * weeksPerYear;
  const overtimeAnnual = hourlyRate * 1.5 * overtimeHours * weeksPerYear;
  const totalGrossAnnual = Math.max(0, regularAnnual + overtimeAnnual);

  const tax = useMemo(
    () => calculateUsSalaryStatic(totalGrossAnnual, state, filing, 0),
    [totalGrossAnnual, state, filing]
  );

  const totalHoursYear = Math.max(1, (hoursPerWeek + overtimeHours) * weeksPerYear);
  const netHourlyActual = tax.netAnnual / totalHoursYear;

  const fmt = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

  const csvRows = [
    { metric: "Hourly Rate", value: `$${hourlyRate.toFixed(2)}/hr` },
    { metric: "Hours / Week (Regular + OT)", value: `${hoursPerWeek} + ${overtimeHours} OT` },
    { metric: "State", value: state.name },
    { metric: "Annual Gross Salary", value: fmt(totalGrossAnnual) },
    { metric: "Federal Income Tax", value: fmt(tax.federalTax) },
    { metric: "FICA (SS + Medicare)", value: fmt(tax.ssTax + tax.medicareTax) },
    { metric: `${state.name} State Tax`, value: fmt(tax.stateTax) },
    { metric: "Annual Net Take-Home", value: fmt(tax.netAnnual) },
    { metric: "Monthly Net Take-Home", value: fmt(tax.netMonthly) },
    { metric: "Bi-Weekly Net Paycheck", value: fmt(tax.netBiweekly) },
    { metric: "Actual After-Tax Hourly", value: `$${netHourlyActual.toFixed(2)}/hr` },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <CalculatorToolbar
          calculatorId="hourly-to-salary"
          calculatorTitle={`$${hourlyRate}/hr After Tax in ${state.name}`}
          shareQuery={{ rate: hourlyRate, hrs: hoursPerWeek, state: stateSlug }}
          csvRows={csvRows}
          embedPath="/hourly-to-salary"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Inputs Rail */}
        <aside className="min-w-0 rounded-xl border border-[#dee2e6] bg-[#eff3f7] p-5 lg:col-span-5 space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#2c3e50]">
              Hourly Wage (USD $)
            </label>
            <input
              type="number"
              min={1}
              step={0.5}
              value={hourlyRate}
              onChange={(e) => setHourlyRate(Math.max(0, Number(e.target.value)))}
              className="mt-1.5 w-full rounded-lg border border-[#ced4da] bg-white px-3.5 py-2.5 text-lg font-bold text-[#2c3e50] focus:border-[#1b809e] focus:outline-none"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {[20, 25, 30, 35, 45, 60].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setHourlyRate(r)}
                  className={`rounded px-2.5 py-1 text-xs font-bold transition ${
                    hourlyRate === r
                      ? "bg-[#1b809e] text-white"
                      : "bg-white text-[#5a6272] border border-[#dee2e6] hover:border-[#1b809e]"
                  }`}
                >
                  ${r}/hr
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#2c3e50]">Regular Hrs / Week</label>
              <input
                type="number"
                min={1}
                max={80}
                value={hoursPerWeek}
                onChange={(e) => setHoursPerWeek(Math.max(1, Number(e.target.value)))}
                className="mt-1 w-full rounded-lg border border-[#ced4da] bg-white px-3 py-2 text-sm font-semibold text-[#2c3e50]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#2c3e50]">Overtime Hrs (1.5x)</label>
              <input
                type="number"
                min={0}
                max={40}
                value={overtimeHours}
                onChange={(e) => setOvertimeHours(Math.max(0, Number(e.target.value)))}
                className="mt-1 w-full rounded-lg border border-[#ced4da] bg-white px-3 py-2 text-sm font-semibold text-[#2c3e50]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#2c3e50]">Paid Weeks / Year</label>
              <input
                type="number"
                min={1}
                max={52}
                value={weeksPerYear}
                onChange={(e) => setWeeksPerYear(Math.min(52, Math.max(1, Number(e.target.value))))}
                className="mt-1 w-full rounded-lg border border-[#ced4da] bg-white px-3 py-2 text-sm font-semibold text-[#2c3e50]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#2c3e50]">Filing Status</label>
              <select
                value={filing}
                onChange={(e) => setFiling(e.target.value as "single" | "married")}
                className="mt-1 w-full rounded-lg border border-[#ced4da] bg-white px-3 py-2 text-sm font-semibold text-[#2c3e50]"
              >
                <option value="single">Single</option>
                <option value="married">Married Joint</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#2c3e50]">US State</label>
            <select
              value={stateSlug}
              onChange={(e) => setStateSlug(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#ced4da] bg-white px-3 py-2 text-sm font-semibold text-[#2c3e50]"
            >
              {US_STATES.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name} ({s.hasNoIncomeTax ? "0% State Tax" : `${s.stateIncomeTaxRate}%`})
                </option>
              ))}
            </select>
          </div>
        </aside>

        {/* Right Results Panel */}
        <div className="min-w-0 space-y-5 lg:col-span-7">
          <div className="sat-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#5a6272]">
                  Annual Gross: {fmt(totalGrossAnnual)} &middot; {state.name}
                </p>
                <p className="mt-1 text-3xl font-bold text-[#1b809e]">
                  {fmt(tax.netAnnual)} <span className="text-sm font-medium text-[#5a6272]">/ year net</span>
                </p>
                <p className="mt-1 text-xs text-[#5a6272]">
                  Real after-tax hourly rate: <strong className="text-[#2c3e50]">${netHourlyActual.toFixed(2)}/hr</strong>{" "}
                  ({tax.effectiveRate.toFixed(1)}% effective tax rate)
                </p>
              </div>
              <DonutChart
                centerValue={`${(100 - tax.effectiveRate).toFixed(0)}%`}
                centerLabel="Keep"
                segments={[
                  { label: "Take-Home", value: tax.netAnnual, color: "#1b809e" },
                  { label: "Federal", value: tax.federalTax, color: "#f2690d" },
                  { label: "FICA", value: tax.ssTax + tax.medicareTax, color: "#64748b" },
                  { label: "State", value: tax.stateTax, color: "#eab308" },
                ]}
              />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] p-3">
                <p className="text-[11px] font-bold uppercase text-[#5a6272]">Monthly Net</p>
                <p className="mt-0.5 text-lg font-bold text-[#2c3e50]">{fmt(tax.netMonthly)}</p>
              </div>
              <div className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] p-3">
                <p className="text-[11px] font-bold uppercase text-[#5a6272]">Bi-Weekly Net</p>
                <p className="mt-0.5 text-lg font-bold text-[#2c3e50]">{fmt(tax.netBiweekly)}</p>
              </div>
              <div className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] p-3">
                <p className="text-[11px] font-bold uppercase text-[#5a6272]">Weekly Net</p>
                <p className="mt-0.5 text-lg font-bold text-[#2c3e50]">{fmt(tax.netWeekly)}</p>
              </div>
              <div className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] p-3">
                <p className="text-[11px] font-bold uppercase text-[#5a6272]">Total Tax</p>
                <p className="mt-0.5 text-lg font-bold text-[#f2690d]">{fmt(tax.totalTax)}</p>
              </div>
            </div>
          </div>

          {/* Quick Conversion Reference Table */}
          <div className="sat-card p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-[#2c3e50]">
                Hourly to Annual Salary Table ({state.name}, 40 hrs/wk)
              </h2>
              <Link href="/us-salary" className="text-xs font-bold text-[#1b809e] hover:text-[#f2690d]">
                Full W-2 + 401(k) Calculator &rarr;
              </Link>
            </div>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#dee2e6] text-[11px] uppercase text-[#5a6272]">
                    <th className="py-2">Hourly</th>
                    <th className="py-2 text-right">Annual Gross</th>
                    <th className="py-2 text-right">Annual Net</th>
                    <th className="py-2 text-right">Monthly Net</th>
                    <th className="py-2 text-right">Bi-Weekly Net</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eff3f7]">
                  {QUICK_HOURLY_RATES.map((rate) => {
                    const gross = rate * 2080;
                    const c = calculateUsSalaryStatic(gross, state, filing, 0);
                    return (
                      <tr key={rate} className={rate === hourlyRate ? "bg-[#eaf4fa]/70 font-bold" : ""}>
                        <td className="py-2 font-semibold text-[#2c3e50]">${rate}/hr</td>
                        <td className="py-2 text-right text-[#5a6272]">{fmt(gross)}</td>
                        <td className="py-2 text-right font-semibold text-[#1b809e]">{fmt(c.netAnnual)}</td>
                        <td className="py-2 text-right text-[#2c3e50]">{fmt(c.netMonthly)}</td>
                        <td className="py-2 text-right text-[#5a6272]">{fmt(c.netBiweekly)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
