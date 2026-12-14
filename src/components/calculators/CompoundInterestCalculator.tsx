"use client";

import { useMemo, useState } from "react";
import DonutChart from "@/components/DonutChart";
import CalculatorToolbar from "@/components/CalculatorToolbar";

export default function CompoundInterestCalculator() {
  const [initialAmount, setInitialAmount] = useState(10000);
  const [monthlyContribution, setMonthlyContribution] = useState(750);
  const [employerMatchMonthly, setEmployerMatchMonthly] = useState(250);
  const [annualReturnPct, setAnnualReturnPct] = useState(8);
  const [years, setYears] = useState(20);
  const [inflationPct, setInflationPct] = useState(2.5);

  const schedule = useMemo(() => {
    const monthlyRate = annualReturnPct / 100 / 12;
    let balance = Math.max(0, initialAmount);
    let totalUserContrib = Math.max(0, initialAmount);
    let totalEmployer = 0;

    const rows: {
      year: number;
      balance: number;
      realBalance: number;
      contributions: number;
      employerMatch: number;
      interestEarned: number;
    }[] = [];

    for (let y = 1; y <= years; y++) {
      for (let m = 0; m < 12; m++) {
        balance = balance * (1 + monthlyRate) + monthlyContribution + employerMatchMonthly;
        totalUserContrib += monthlyContribution;
        totalEmployer += employerMatchMonthly;
      }
      const interestEarned = Math.max(0, balance - totalUserContrib - totalEmployer);
      const realBalance = balance / Math.pow(1 + inflationPct / 100, y);
      rows.push({
        year: y,
        balance,
        realBalance,
        contributions: totalUserContrib,
        employerMatch: totalEmployer,
        interestEarned,
      });
    }
    return rows;
  }, [initialAmount, monthlyContribution, employerMatchMonthly, annualReturnPct, years, inflationPct]);

  const finalRow = schedule[schedule.length - 1] || {
    balance: initialAmount,
    realBalance: initialAmount,
    contributions: initialAmount,
    employerMatch: 0,
    interestEarned: 0,
  };

  const fmt = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

  const csvRows = schedule.map((r) => ({
    metric: `Year ${r.year}`,
    value: `Balance: ${fmt(r.balance)} | Contrib: ${fmt(r.contributions)} | Interest: ${fmt(r.interestEarned)}`,
  }));

  const milestoneRows = schedule.filter(
    (r) => r.year === 1 || r.year === 5 || r.year === 10 || r.year === 15 || r.year === 20 || r.year === 25 || r.year === 30 || r.year === years
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <CalculatorToolbar
          calculatorId="compound-interest"
          calculatorTitle={`401k & Compound Interest (${years} Yrs @ ${annualReturnPct}%)`}
          shareQuery={{ init: initialAmount, mo: monthlyContribution, rate: annualReturnPct, yrs: years }}
          csvRows={csvRows}
          onSaveHistory={() => {}}
          embedPath="/compound-interest"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Inputs */}
        <aside className="min-w-0 rounded-xl border border-[#dee2e6] bg-[#eff3f7] p-5 lg:col-span-5 space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#2c3e50]">Starting Balance ($)</label>
            <input
              type="number"
              min={0}
              step={1000}
              value={initialAmount}
              onChange={(e) => setInitialAmount(Math.max(0, Number(e.target.value)))}
              className="mt-1 w-full rounded-lg border border-[#ced4da] bg-white px-3 py-2 text-sm font-bold text-[#2c3e50]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#2c3e50]">Your Monthly ($)</label>
              <input
                type="number"
                min={0}
                step={50}
                value={monthlyContribution}
                onChange={(e) => setMonthlyContribution(Math.max(0, Number(e.target.value)))}
                className="mt-1 w-full rounded-lg border border-[#ced4da] bg-white px-3 py-2 text-sm font-bold text-[#2c3e50]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#2c3e50]">Employer Match ($/mo)</label>
              <input
                type="number"
                min={0}
                step={25}
                value={employerMatchMonthly}
                onChange={(e) => setEmployerMatchMonthly(Math.max(0, Number(e.target.value)))}
                className="mt-1 w-full rounded-lg border border-[#ced4da] bg-white px-3 py-2 text-sm font-bold text-[#2c3e50]"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#2c3e50]">Return (%/yr)</label>
              <input
                type="number"
                min={0}
                max={25}
                step={0.5}
                value={annualReturnPct}
                onChange={(e) => setAnnualReturnPct(Math.max(0, Number(e.target.value)))}
                className="mt-1 w-full rounded-lg border border-[#ced4da] bg-white px-3 py-2 text-sm font-bold text-[#2c3e50]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#2c3e50]">Years</label>
              <input
                type="number"
                min={1}
                max={50}
                value={years}
                onChange={(e) => setYears(Math.min(50, Math.max(1, Number(e.target.value))))}
                className="mt-1 w-full rounded-lg border border-[#ced4da] bg-white px-3 py-2 text-sm font-bold text-[#2c3e50]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#2c3e50]">Inflation (%)</label>
              <input
                type="number"
                min={0}
                max={12}
                step={0.5}
                value={inflationPct}
                onChange={(e) => setInflationPct(Math.max(0, Number(e.target.value)))}
                className="mt-1 w-full rounded-lg border border-[#ced4da] bg-white px-3 py-2 text-sm font-bold text-[#2c3e50]"
              />
            </div>
          </div>

          <div className="rounded-lg border border-[#dee2e6] bg-white p-3 text-xs text-[#5a6272]">
            <strong>4% Retirement Rule:</strong> Your projected {years}-year portfolio of{" "}
            <strong className="text-[#2c3e50]">{fmt(finalRow.balance)}</strong> supports roughly{" "}
            <strong className="text-[#1b809e]">{fmt((finalRow.balance * 0.04) / 12)}/month</strong> in sustainable
            withdrawals.
          </div>
        </aside>

        {/* Right Output */}
        <div className="min-w-0 space-y-5 lg:col-span-7">
          <div className="sat-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#5a6272]">
                  Projected Value After {years} Years
                </p>
                <p className="mt-1 text-3xl font-bold text-[#1b809e]">{fmt(finalRow.balance)}</p>
                <p className="mt-1 text-xs text-[#5a6272]">
                  Today&apos;s purchasing power (after {inflationPct}% inflation):{" "}
                  <strong className="text-[#2c3e50]">{fmt(finalRow.realBalance)}</strong>
                </p>
              </div>
              <DonutChart
                centerValue={`${Math.round((finalRow.interestEarned / Math.max(1, finalRow.balance)) * 100)}%`}
                centerLabel="Interest Share"
                segments={[
                  { label: "Compound Growth", value: finalRow.interestEarned, color: "#1b809e" },
                  { label: "Your Deposits (incl. start)", value: finalRow.contributions, color: "#2c3e50" },
                  { label: "Employer Match", value: finalRow.employerMatch, color: "#f2690d" },
                ]}
              />
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] p-3">
                <p className="text-[11px] font-bold uppercase text-[#5a6272]">Your Deposits (incl. start)</p>
                <p className="mt-0.5 text-lg font-bold text-[#2c3e50]">{fmt(finalRow.contributions)}</p>
              </div>
              <div className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] p-3">
                <p className="text-[11px] font-bold uppercase text-[#5a6272]">Employer Match</p>
                <p className="mt-0.5 text-lg font-bold text-[#f2690d]">{fmt(finalRow.employerMatch)}</p>
              </div>
              <div className="rounded-lg border border-[#dee2e6] bg-[#f3f7fb] p-3">
                <p className="text-[11px] font-bold uppercase text-[#5a6272]">Compound Interest</p>
                <p className="mt-0.5 text-lg font-bold text-[#1b809e]">{fmt(finalRow.interestEarned)}</p>
              </div>
            </div>
          </div>

          <div className="sat-card p-5">
            <h2 className="text-sm font-bold text-[#2c3e50]">Growth Milestones Over {years} Years</h2>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#dee2e6] text-[11px] uppercase text-[#5a6272]">
                    <th className="py-2">Year</th>
                    <th className="py-2 text-right">Total Contributed</th>
                    <th className="py-2 text-right">Interest Earned</th>
                    <th className="py-2 text-right">Ending Balance</th>
                    <th className="py-2 text-right">Real Value (Today&apos;s $)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eff3f7]">
                  {milestoneRows.map((r) => (
                    <tr key={r.year}>
                      <td className="py-2 font-bold text-[#2c3e50]">Year {r.year}</td>
                      <td className="py-2 text-right text-[#5a6272]">{fmt(r.contributions + r.employerMatch)}</td>
                      <td className="py-2 text-right text-[#15803d] font-semibold">+{fmt(r.interestEarned)}</td>
                      <td className="py-2 text-right font-bold text-[#1b809e]">{fmt(r.balance)}</td>
                      <td className="py-2 text-right text-[#5a6272]">{fmt(r.realBalance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
