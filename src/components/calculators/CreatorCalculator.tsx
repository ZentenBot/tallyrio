"use client";

import { useMemo, useState } from "react";
import { CREATOR_NICHES, CREATOR_PLATFORMS } from "@/data/platforms";
import DonutChart from "@/components/DonutChart";
import CalculatorToolbar from "@/components/CalculatorToolbar";
import { Sparkles } from "lucide-react";

export default function CreatorCalculator() {
  const [platformId, setPlatformId] = useState("youtube-long");
  const [nicheId, setNicheId] = useState("finance");
  const [monthlyVolume, setMonthlyVolume] = useState(250000);
  const [sponsorDealsPerMo, setSponsorDealsPerMo] = useState(2);
  const [taxRatePct, setTaxRatePct] = useState(28);
  const [reverseMode, setReverseMode] = useState(false);
  const [targetMonthlyNet, setTargetMonthlyNet] = useState(8000);

  const platform = useMemo(
    () => CREATOR_PLATFORMS.find((p) => p.id === platformId) || CREATOR_PLATFORMS[0],
    [platformId]
  );
  const niche = useMemo(
    () => CREATOR_NICHES.find((n) => n.id === nicheId) || CREATOR_NICHES[0],
    [nicheId]
  );

  const effectiveRpm = platform.baseRpmUsd * niche.multiplier;
  const sponsorPerDeal = (monthlyVolume / 1000) * 0.25 * platform.sponsorPer1kViewsUsd * niche.multiplier;

  const effectiveVolume = useMemo(() => {
    if (!reverseMode) return monthlyVolume;
    const neededGross = targetMonthlyNet / Math.max(0.1, 1 - taxRatePct / 100);
    const revenuePer1k =
      effectiveRpm + sponsorDealsPerMo * 0.25 * platform.sponsorPer1kViewsUsd * niche.multiplier;
    return revenuePer1k > 0 ? Math.round((neededGross / revenuePer1k) * 1000) : monthlyVolume;
  }, [reverseMode, monthlyVolume, targetMonthlyNet, taxRatePct, effectiveRpm, sponsorDealsPerMo, platform, niche]);

  const adRevenue = (effectiveVolume / 1000) * effectiveRpm;
  const sponsorRevenue =
    sponsorDealsPerMo * ((effectiveVolume / 1000) * 0.25 * platform.sponsorPer1kViewsUsd * niche.multiplier);
  const grossMonthly = adRevenue + sponsorRevenue;
  const taxSetAside = grossMonthly * (taxRatePct / 100);
  const netMonthly = grossMonthly - taxSetAside;

  const csvRows = [
    { metric: "Platform", value: platform.name },
    { metric: "Content Niche", value: niche.name },
    { metric: platform.unitLabel, value: effectiveVolume.toLocaleString() },
    { metric: "Effective US/Tier-1 RPM", value: `$${effectiveRpm.toFixed(2)}` },
    { metric: "Monthly Ad / Platform Revenue", value: `$${Math.round(adRevenue).toLocaleString()}` },
    { metric: `Monthly Sponsorships (${sponsorDealsPerMo} deals)`, value: `$${Math.round(sponsorRevenue).toLocaleString()}` },
    { metric: "Gross Monthly Income", value: `$${Math.round(grossMonthly).toLocaleString()}` },
    { metric: `Estimated Tax Set-Aside (${taxRatePct}%)`, value: `$${Math.round(taxSetAside).toLocaleString()}` },
    { metric: "Net Monthly Take-Home", value: `$${Math.round(netMonthly).toLocaleString()}` },
    { metric: "Projected Annual Net", value: `$${Math.round(netMonthly * 12).toLocaleString()}` },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setReverseMode(false)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              !reverseMode ? "bg-teal-700 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200"
            }`}
          >
            Standard Earnings Mode
          </button>
          <button
            type="button"
            onClick={() => setReverseMode(true)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              reverseMode ? "bg-blue-600 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Reverse Goal Planner
          </button>
        </div>

        <CalculatorToolbar
          calculatorId="creator"
          calculatorTitle={`Creator Earnings - ${platform.name}`}
          shareQuery={{ platform: platformId, niche: nicheId, vol: effectiveVolume }}
          csvRows={csvRows}
          embedPath="/creator"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700">Platform</label>
              <select value={platformId} onChange={(e) => setPlatformId(e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium">
                {CREATOR_PLATFORMS.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Content Niche</label>
              <select value={nicheId} onChange={(e) => setNicheId(e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium">
                {CREATOR_NICHES.map((n) => (
                  <option key={n.id} value={n.id}>{n.name}</option>
                ))}
              </select>
            </div>
          </div>

          {!reverseMode ? (
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <label>{platform.unitLabel}</label>
                <span className="text-teal-700">{monthlyVolume.toLocaleString()}</span>
              </div>
              <input type="range" min={10000} max={2000000} step={10000} value={monthlyVolume} onChange={(e) => setMonthlyVolume(Number(e.target.value))} className="mt-2 w-full" />
            </div>
          ) : (
            <div className="rounded-xl bg-blue-50 p-3.5 ring-1 ring-blue-200">
              <div className="flex justify-between text-xs font-semibold text-blue-900">
                <label>Target Monthly Net Income</label>
                <span>${targetMonthlyNet.toLocaleString()}/mo</span>
              </div>
              <input type="range" min={1000} max={50000} step={500} value={targetMonthlyNet} onChange={(e) => setTargetMonthlyNet(Number(e.target.value))} className="mt-2 w-full" />
              <p className="mt-2 text-xs text-blue-800">
                Required {platform.unitLabel}: <strong>{effectiveVolume.toLocaleString()}</strong>
              </p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700">Brand Sponsors / Month</label>
              <input type="number" min={0} max={50} value={sponsorDealsPerMo} onChange={(e) => setSponsorDealsPerMo(Math.min(50, Math.max(0, Number(e.target.value) || 0)))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Tax Set-Aside (%)</label>
              <input type="number" min={0} max={70} value={taxRatePct} onChange={(e) => setTaxRatePct(Math.min(70, Math.max(0, Number(e.target.value) || 0)))} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-600 ring-1 ring-slate-200">
            Estimated Tier-1 RPM: <strong>${effectiveRpm.toFixed(2)}</strong> &middot; Suggested Rate per Sponsored Integration: <strong>${Math.round(sponsorPerDeal).toLocaleString()}</strong>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-teal-700 p-5 text-white shadow-sm">
              <p className="text-xs font-medium text-teal-100">Net Monthly Take-Home</p>
              <p className="mt-1 text-2xl font-extrabold">${Math.round(netMonthly).toLocaleString()}</p>
              <p className="mt-1 text-xs text-teal-100">${Math.round(netMonthly * 12).toLocaleString()} / year</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-medium text-slate-500">Gross Creator Revenue</p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">${Math.round(grossMonthly).toLocaleString()}</p>
              <p className="mt-1 text-xs text-slate-500">Ads + Brand Deals</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-medium text-slate-500">Tax Reserve ({taxRatePct}%)</p>
              <p className="mt-1 text-2xl font-extrabold text-rose-600">${Math.round(taxSetAside).toLocaleString()}</p>
              <p className="mt-1 text-xs text-slate-500">Set aside quarterly</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-sm font-bold text-slate-900">Gross Revenue Sources ({platform.name})</h3>
            <DonutChart
              centerLabel="Gross / Mo"
              centerValue={`$${Math.round(grossMonthly).toLocaleString()}`}
              decimals={0}
              segments={[
                { label: "Ad / Platform Payout", value: adRevenue, color: "#0f766e" },
                { label: "Brand Sponsorships", value: sponsorRevenue, color: "#2563eb" },
              ]}
            />
            <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-600">
              After setting aside <strong>{taxRatePct}%</strong> (${Math.round(taxSetAside).toLocaleString()}/mo) for taxes, your net take-home is{" "}
              <strong className="text-teal-700">${Math.round(netMonthly).toLocaleString()}/mo</strong> ({100 - taxRatePct}% of gross).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
