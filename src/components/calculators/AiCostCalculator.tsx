"use client";

import { useMemo, useState } from "react";
import { AI_MODELS } from "@/data/platforms";
import CalculatorToolbar from "@/components/CalculatorToolbar";

export default function AiCostCalculator() {
  const [dailyRequests, setDailyRequests] = useState(5000);
  const [avgInputTokens, setAvgInputTokens] = useState(1200);
  const [avgOutputTokens, setAvgOutputTokens] = useState(400);
  const [selectedModelId, setSelectedModelId] = useState("gemini-2.5-flash");
  const [hoursSavedMonthly, setHoursSavedMonthly] = useState(60);
  const [humanHourlyRate, setHumanHourlyRate] = useState(45);

  const monthlyRequests = dailyRequests * 30;
  const monthlyInputM = (monthlyRequests * avgInputTokens) / 1_000_000;
  const monthlyOutputM = (monthlyRequests * avgOutputTokens) / 1_000_000;

  const modelCosts = useMemo(() => {
    return AI_MODELS.map((m) => {
      const inputCost = monthlyInputM * m.inputPer1M;
      const outputCost = monthlyOutputM * m.outputPer1M;
      const monthlyTotal = inputCost + outputCost;
      return { ...m, inputCost, outputCost, monthlyTotal, yearlyTotal: monthlyTotal * 12 };
    }).sort((a, b) => a.monthlyTotal - b.monthlyTotal);
  }, [monthlyInputM, monthlyOutputM]);

  const active = modelCosts.find((m) => m.id === selectedModelId) || modelCosts[0];
  const humanMonthlyValue = hoursSavedMonthly * humanHourlyRate;
  const netMonthlySavings = humanMonthlyValue - active.monthlyTotal;
  const roiPct = active.monthlyTotal > 0 ? (netMonthlySavings / active.monthlyTotal) * 100 : 0;

  const csvRows = [
    { metric: "Selected AI Model", value: active.name },
    { metric: "Monthly Requests", value: monthlyRequests.toLocaleString() },
    { metric: "Monthly Input Tokens (Millions)", value: monthlyInputM.toFixed(2) },
    { metric: "Monthly Output Tokens (Millions)", value: monthlyOutputM.toFixed(2) },
    { metric: "Monthly API Cost", value: `$${active.monthlyTotal.toFixed(2)}` },
    { metric: "Annual API Cost", value: `$${active.yearlyTotal.toFixed(2)}` },
    { metric: "Human Labor Value Saved / Mo", value: `$${humanMonthlyValue.toLocaleString()}` },
    { metric: "Net Monthly ROI", value: `$${Math.round(netMonthlySavings).toLocaleString()} (${Math.round(roiPct)}%)` },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <CalculatorToolbar
          calculatorId="ai-cost"
          calculatorTitle={`AI API Token Cost - ${active.name}`}
          shareQuery={{ req: dailyRequests, inTok: avgInputTokens, outTok: avgOutputTokens, model: selectedModelId }}
          csvRows={csvRows}
          onSaveHistory={() => {}}
          embedPath="/ai-cost"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700">Primary LLM Model</label>
            <select
              value={selectedModelId}
              onChange={(e) => setSelectedModelId(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium"
            >
              {AI_MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.provider} · ${m.inputPer1M}/${m.outputPer1M} per 1M)
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <label>Daily API Requests</label>
              <span className="text-teal-700">{dailyRequests.toLocaleString()}/day</span>
            </div>
            <input type="range" min={100} max={100000} step={500} value={dailyRequests} onChange={(e) => setDailyRequests(Number(e.target.value))} className="mt-2 w-full" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700">Avg Input Tokens</label>
              <input type="number" step={100} value={avgInputTokens} onChange={(e) => setAvgInputTokens(Math.max(10, Number(e.target.value)))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Avg Output Tokens</label>
              <input type="number" step={50} value={avgOutputTokens} onChange={(e) => setAvgOutputTokens(Math.max(10, Number(e.target.value)))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">AI vs Human Automation ROI</p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Hours Saved / Month</label>
                <input type="number" value={hoursSavedMonthly} onChange={(e) => setHoursSavedMonthly(Math.max(0, Number(e.target.value)))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Team Hourly Rate ($)</label>
                <input type="number" value={humanHourlyRate} onChange={(e) => setHumanHourlyRate(Math.max(0, Number(e.target.value)))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-teal-700 p-5 text-white shadow-sm">
              <p className="text-xs font-medium text-teal-100">Monthly API Bill ({active.name})</p>
              <p className="mt-1 text-2xl font-extrabold">${active.monthlyTotal.toFixed(2)}</p>
              <p className="mt-1 text-xs text-teal-100">${active.yearlyTotal.toFixed(0)} / year</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-medium text-slate-500">Monthly Token Volume</p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">{(monthlyInputM + monthlyOutputM).toFixed(1)}M</p>
              <p className="mt-1 text-xs text-slate-500">{monthlyInputM.toFixed(1)}M in · {monthlyOutputM.toFixed(1)}M out</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-medium text-slate-500">Net Automation ROI</p>
              <p className="mt-1 text-2xl font-extrabold text-emerald-700">${Math.round(netMonthlySavings).toLocaleString()}/mo</p>
              <p className="mt-1 text-xs text-slate-500">{Math.round(roiPct).toLocaleString()}% ROI vs Human</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-5 py-3.5">
              <h3 className="text-sm font-bold text-slate-900">Live Multi-Model Cost Comparison (Sorted Cheapest First)</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="px-5 py-2.5 font-semibold">Model</th>
                    <th className="px-4 py-2.5 font-semibold">Tier</th>
                    <th className="px-4 py-2.5 font-semibold">In / Out (1M)</th>
                    <th className="px-4 py-2.5 font-semibold text-right">Monthly Cost</th>
                    <th className="px-5 py-2.5 font-semibold text-right">Annual Cost</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {modelCosts.map((m) => (
                    <tr
                      key={m.id}
                      onClick={() => setSelectedModelId(m.id)}
                      className={`cursor-pointer transition ${
                        m.id === selectedModelId ? "bg-teal-50/80 font-semibold" : "hover:bg-slate-50"
                      }`}
                    >
                      <td className="px-5 py-3 text-slate-900">
                        {m.name} <span className="text-[11px] font-normal text-slate-400">({m.provider})</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                          {m.tier}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        ${m.inputPer1M.toFixed(2)} / ${m.outputPer1M.toFixed(2)}
                      </td>
                      <td className="px-4 py-3 text-right font-bold text-slate-900">
                        ${m.monthlyTotal.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td className="px-5 py-3 text-right text-slate-600">
                        ${Math.round(m.yearlyTotal).toLocaleString("en-US")}
                      </td>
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
