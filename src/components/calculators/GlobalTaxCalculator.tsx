"use client";

import { useMemo, useState } from "react";
import { GlobalCountryConfig, GlobalCountrySlug } from "@/data/globalCountries";
import { computeCanadaFederalTax2026, computeCanadaProvincialTax2026 } from "@/lib/usTax2026";
import DonutChart from "@/components/DonutChart";
import CalculatorToolbar from "@/components/CalculatorToolbar";
import { useI18n } from "@/context/I18nContext";

type PeriodKey = "year" | "month" | "biweekly" | "week" | "hour";
type GlobalIncomeMode = "salaried" | "contractor" | "business";

const PERIODS: Record<PeriodKey, { label: string; labelFr: string; short: string; div: number }> = {
  year: { label: "Year", labelFr: "An", short: "Annual", div: 1 },
  month: { label: "Month", labelFr: "Mois", short: "Monthly", div: 12 },
  biweekly: { label: "Biweekly", labelFr: "2 sem.", short: "Biweekly", div: 26 },
  week: { label: "Week", labelFr: "Semaine", short: "Weekly", div: 52 },
  hour: { label: "Hour", labelFr: "Heure", short: "Hourly", div: 2080 },
};

const INPUT_PERIOD_BTNS: PeriodKey[] = ["year", "month", "biweekly", "hour"];

function getSliderRange(p: PeriodKey) {
  switch (p) {
    case "month":
      return { min: 1000, max: 30000, step: 100 };
    case "biweekly":
      return { min: 500, max: 15000, step: 50 };
    case "week":
      return { min: 250, max: 7500, step: 25 };
    case "hour":
      return { min: 10, max: 200, step: 1 };
    default:
      return { min: 20000, max: 350000, step: 2500 };
  }
}

const COUNTRY_MODES: Record<
  GlobalCountrySlug,
  { id: GlobalIncomeMode; label: string; labelFr: string; badge: string; desc: string }[]
> = {
  canada: [
    { id: "salaried", label: "Salaried (T4)", labelFr: "Salarié (T4)", badge: "T4 Employee", desc: "Employee CPP/QPP (5.95%) + EI (1.64%), no business expenses" },
    { id: "contractor", label: "Freelance (T4A)", labelFr: "Autonome (T4A)", badge: "T4A Contractor", desc: "Full self-employed CPP/QPP (~11.9%) + deductible expenses" },
    { id: "business", label: "Business (T2125)", labelFr: "Entreprise (T2125)", badge: "T2125 Business", desc: "T2125 Statement of Business Activities expenses + CPP/QPP" },
  ],
  uk: [
    { id: "salaried", label: "Salaried (PAYE)", labelFr: "Salarié (PAYE)", badge: "PAYE Employee", desc: "Class 1 Employee National Insurance (8% / 2%)" },
    { id: "contractor", label: "Sole Trader (SA)", labelFr: "Indépendant (SA)", badge: "Self Assessment", desc: "Class 4 National Insurance (6% / 2%) + allowable expenses" },
    { id: "business", label: "Ltd Director", labelFr: "Société (Ltd)", badge: "Ltd Co (Div Est.)", desc: "£12,570 salary + dividends estimate after 19% Corp Tax" },
  ],
  australia: [
    { id: "salaried", label: "Salaried (PAYG)", labelFr: "Salarié (PAYG)", badge: "PAYG Employee", desc: "Employer pays 12% Super on top (from July 2025); ATO Stage 3 + Medicare" },
    { id: "contractor", label: "Sole Trader (ABN)", labelFr: "Indépendant (ABN)", badge: "ABN Sole Trader", desc: "Deductible ABN expenses + ATO Stage 3 + optional Super" },
    { id: "business", label: "Business (Pty Ltd)", labelFr: "Entreprise (Pty)", badge: "Small Business", desc: "Business expenses + 25% base-rate company tax comparison" },
  ],
};

function calculateCountryTax(
  country: GlobalCountryConfig,
  gross: number,
  expenses: number,
  regionExtraPct: number,
  mode: GlobalIncomeMode,
  regionId = ""
) {
  const effectiveExpenses = mode === "salaried" ? 0 : expenses;
  const netProfit = Math.max(0, gross - effectiveExpenses);

  let primaryTax = 0;
  let socialOrSecondary = 0;
  let regionalOrSuper = 0;
  let primaryLabel = "Income Tax";
  let secondaryLabel = "Social / Levy";
  let regionalLabel = "Regional / Other";

  if (country.slug === "uk") {
    if (mode === "business") {
      primaryLabel = "Corporation Tax (19% Est.)";
      secondaryLabel = "Dividend Tax (8.75% / 33.75%)";
      regionalLabel = "PAYE / NI on £12,570";
      const salary = Math.min(netProfit, 12570);
      const companyProfit = Math.max(0, netProfit - salary);
      const corpTax = companyProfit * 0.19;
      const distributable = Math.max(0, companyProfit - corpTax);
      const basicDiv = Math.min(Math.max(0, distributable - 500), 37200) * 0.0875;
      const higherDiv = Math.max(0, distributable - 37700) * 0.3375;
      primaryTax = corpTax;
      socialOrSecondary = basicDiv + higherDiv;
      regionalOrSuper = 0;
    } else {
      primaryLabel = "UK Income Tax";
      secondaryLabel = mode === "salaried" ? "Class 1 Employee NI (8%/2%)" : "Class 4 Self-Employed NI (6%/2%)";
      regionalLabel = "Regional Adjustment";

      const allowance =
        netProfit > 100000 ? Math.max(0, 12570 - (netProfit - 100000) * 0.5) : 12570;
      const taxable = Math.max(0, netProfit - allowance);
      const basicSlice = Math.min(taxable, 37700);
      const higherSlice = Math.min(Math.max(0, taxable - 37700), 74870);
      const addSlice = Math.max(0, taxable - 112570);
      primaryTax = basicSlice * 0.2 + higherSlice * 0.4 + addSlice * 0.45;

      const niRateLower = mode === "salaried" ? 0.08 : 0.06;
      const niLower = Math.max(0, Math.min(netProfit, 50270) - 12570) * niRateLower;
      const niUpper = Math.max(0, netProfit - 50270) * 0.02;
      socialOrSecondary = niLower + niUpper;
      regionalOrSuper = taxable * (regionExtraPct / 100);
    }
  } else if (country.slug === "canada") {
    primaryLabel = "Federal Tax (CRA 14%–33%)";
    secondaryLabel = mode === "salaried" ? "CPP/QPP (5.95%) + EI (1.64%)" : "CPP / QPP (Self-Employed 11.9%)";
    regionalLabel = "Provincial Tax (Progressive)";

    primaryTax = computeCanadaFederalTax2026(netProfit);

    const pensionable = Math.max(0, Math.min(netProfit, 71300) - 3500);
    if (mode === "salaried") {
      const cppEmp = pensionable * 0.0595;
      const eiEmp = Math.min(netProfit, 65700) * 0.0164;
      socialOrSecondary = cppEmp + eiEmp;
    } else {
      socialOrSecondary = pensionable * 0.119;
    }
    regionalOrSuper = computeCanadaProvincialTax2026(netProfit, regionId, regionExtraPct);
  } else {
    // Australia
    if (mode === "business") {
      primaryLabel = "Small Business Company Tax (25%)";
      secondaryLabel = "Medicare / Compliance Est.";
      regionalLabel = "Superannuation Reserve";
      primaryTax = netProfit * 0.25;
      socialOrSecondary = 0;
      regionalOrSuper = netProfit * (regionExtraPct / 100);
    } else {
      primaryLabel = "ATO Income Tax (Stage 3)";
      secondaryLabel = "Medicare Levy (2%)";
      regionalLabel = mode === "salaried" ? "Employer Super (Paid On Top)" : "Voluntary Super Reserve";

      const s1 = Math.min(Math.max(0, netProfit - 18200), 26800) * 0.16;
      const s2 = Math.min(Math.max(0, netProfit - 45000), 90000) * 0.3;
      const s3 = Math.min(Math.max(0, netProfit - 135000), 55000) * 0.37;
      const s4 = Math.max(0, netProfit - 190000) * 0.45;
      primaryTax = s1 + s2 + s3 + s4;
      socialOrSecondary = netProfit > 26000 ? netProfit * 0.02 : 0;
      regionalOrSuper = mode === "salaried" ? 0 : netProfit * (regionExtraPct / 100);
    }
  }

  const totalDeductions = primaryTax + socialOrSecondary + regionalOrSuper;
  const takeHome = Math.max(0, netProfit - totalDeductions);
  const effectiveRate = netProfit > 0 ? (totalDeductions / netProfit) * 100 : 0;

  return {
    netProfit,
    primaryTax,
    socialOrSecondary,
    regionalOrSuper,
    totalDeductions,
    takeHome,
    effectiveRate,
    primaryLabel,
    secondaryLabel,
    regionalLabel,
  };
}

export default function GlobalTaxCalculator({
  country,
  initialGross,
  initialRegionId,
}: {
  country: GlobalCountryConfig;
  initialGross?: number;
  initialRegionId?: string;
}) {
  const { lang } = useI18n();
  const [mode, setMode] = useState<GlobalIncomeMode>("salaried");
  const [inputPeriod, setInputPeriod] = useState<PeriodKey>("year");
  const [inputAmount, setInputAmount] = useState(initialGross ?? country.defaultIncome);
  const [expenses, setExpenses] = useState(country.defaultExpenses);
  const [regionId, setRegionId] = useState(initialRegionId || country.regions?.[0]?.id || "");
  const [activeTab, setActiveTab] = useState<"summary" | "breakdown">("summary");
  const [period, setPeriod] = useState<PeriodKey>("month");

  const gross = Math.max(0, inputAmount * PERIODS[inputPeriod].div);
  const sliderCfg = getSliderRange(inputPeriod);

  const handleInputPeriodChange = (nextPeriod: PeriodKey) => {
    if (nextPeriod === inputPeriod) return;
    const nextAmt = Math.round(gross / PERIODS[nextPeriod].div);
    setInputPeriod(nextPeriod);
    setInputAmount(nextAmt);
  };

  const modes = COUNTRY_MODES[country.slug];
  const activeMode = modes.find((m) => m.id === mode) || modes[0];
  const activeRegion =
    country.regions?.find((r) => r.id === regionId) || country.regions?.[0];

  const res = useMemo(
    () => calculateCountryTax(country, gross, expenses, activeRegion?.extraRatePct || 0, mode, activeRegion?.id || ""),
    [country, gross, expenses, activeRegion, mode]
  );

  const cur = country.currency;
  const div = PERIODS[period].div;
  const fmt = (val: number) => `${cur}${Math.round(val / div).toLocaleString("en-US")}`;

  const csvRows = [
    { metric: "Country", value: country.name },
    { metric: "Income Type", value: activeMode.badge },
    { metric: "Gross Annual Income", value: `${cur}${gross.toLocaleString()}` },
    { metric: "Deductible Expenses", value: `${cur}${mode === "salaried" ? 0 : expenses.toLocaleString()}` },
    { metric: res.primaryLabel, value: `${cur}${Math.round(res.primaryTax).toLocaleString()}` },
    { metric: res.secondaryLabel, value: `${cur}${Math.round(res.socialOrSecondary).toLocaleString()}` },
    { metric: res.regionalLabel, value: `${cur}${Math.round(res.regionalOrSuper).toLocaleString()}` },
    { metric: "Annual Take-Home Pay", value: `${cur}${Math.round(res.takeHome).toLocaleString()}` },
    { metric: "Effective Rate", value: `${res.effectiveRate.toFixed(1)}%` },
  ];

  return (
    <div className="grid items-start gap-6 lg:grid-cols-12">
      {/* Left Sticky Ice-Gray Input Rail */}
      <aside className="min-w-0 rounded-lg border border-[#dee2e6] bg-[#eff3f7] p-4 sm:p-5 lg:sticky lg:top-20 lg:col-span-4 space-y-4">
        <h2 className="text-lg font-bold text-[#2c3e50]">
          {country.flag} Tax Calculator{" "}
          <span className="border-b-2 border-[#f2690d] pb-0.5">{country.currencyCode}</span>
        </h2>

        {/* Income Type Selector (e.g. T4 vs T4A vs T2125) */}
        <div className="rounded-lg border border-[#dee2e6] bg-white p-3 space-y-2">
          <label className="block text-xs font-bold text-[#2c3e50]">
            {lang === "fr" ? "Type de Revenu" : "Income / Tax Form Type"}
          </label>
          <div className="grid grid-cols-3 gap-1 rounded-md bg-[#eff3f7] p-1">
            {modes.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`rounded px-1.5 py-1.5 text-[11px] font-bold transition ${
                  mode === m.id
                    ? "bg-[#1b809e] text-white shadow-xs"
                    : "text-[#5a6272] hover:text-[#2c3e50]"
                }`}
              >
                {lang === "fr" ? m.labelFr : m.label}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-[#5a6272]">{activeMode.desc}</p>
        </div>

        <div className="rounded-lg border border-[#dee2e6] bg-white p-3.5 space-y-2.5">
          <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#2c3e50]">
            <label htmlFor="global-gross-input">
              {lang === "fr" ? "Revenu Brut" : "Enter Gross Income"}
            </label>
            <span className="text-[#1b809e]">
              {cur}{Math.round(gross).toLocaleString()}/{lang === "fr" ? "an" : "yr"}
            </span>
          </div>

          {/* Quick Annual / Monthly / Biweekly / Hourly Switcher */}
          <div className="grid grid-cols-4 gap-1 rounded-md bg-[#eff3f7] p-1" role="group" aria-label="Pay frequency">
            {INPUT_PERIOD_BTNS.map((pKey) => (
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
                {lang === "fr" ? PERIODS[pKey].labelFr : PERIODS[pKey].short}
              </button>
            ))}
          </div>

          <div className="flex overflow-hidden rounded-md border border-[#ced4da] bg-white focus-within:border-[#1b809e] focus-within:ring-1 focus-within:ring-[#1b809e]">
            <span className="flex items-center border-r border-[#dee2e6] bg-[#f3f7fb] px-3 text-xs font-bold text-[#5a6272]">
              {country.currencyCode}
            </span>
            <input
              id="global-gross-input"
              type="number"
              min={0}
              value={inputAmount}
              onChange={(e) => setInputAmount(Math.max(0, Number(e.target.value)))}
              className="w-full px-3 py-2 text-sm font-bold text-[#2c3e50] focus:outline-none"
            />
            <span className="flex items-center border-l border-[#dee2e6] bg-[#f8fafc] px-2.5 text-[11px] font-semibold text-[#5a6272]">
              /{lang === "fr" ? PERIODS[inputPeriod].labelFr.toLowerCase() : PERIODS[inputPeriod].label.toLowerCase()}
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
              {lang === "fr" ? "Équivalent annuel :" : "Annualized for tax brackets:"}{" "}
              <strong className="text-[#2c3e50]">
                {cur}{Math.round(gross).toLocaleString("en-US")}/{lang === "fr" ? "an" : "yr"}
              </strong>
            </p>
          )}
        </div>

        {mode !== "salaried" && (
          <div className="rounded-lg border border-[#dee2e6] bg-white p-3.5 space-y-2">
            <div className="flex justify-between text-xs font-bold text-[#2c3e50]">
              <label>{lang === "fr" ? "Dépenses d'Entreprise" : "Business Expenses (Deductible)"}</label>
              <span className="text-[#5a6272]">{cur}{expenses.toLocaleString()}</span>
            </div>
            <input type="range" min={0} max={80000} step={1000} value={expenses} onChange={(e) => setExpenses(Number(e.target.value))} className="w-full" />
          </div>
        )}

        {country.regions && country.regions.length > 0 && (
          <div className="rounded-lg border border-[#dee2e6] bg-white p-3.5">
            <label className="block text-xs font-bold text-[#2c3e50]">
              {lang === "fr" ? "Région / Option Fiscale" : "Region / Tax Option"}
            </label>
            <select
              value={regionId}
              onChange={(e) => setRegionId(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-[#ced4da] bg-white px-3 py-2 text-sm text-[#2c3e50]"
            >
              {country.regions.map((r) => (
                <option key={r.id} value={r.id}>{r.name}</option>
              ))}
            </select>
          </div>
        )}

        <div className="rounded-lg border border-[#a8d5b0] bg-[#f8fcf9] p-3 text-xs text-[#2c3e50]">
          <strong>{country.taxYearLabel}</strong> &middot; {activeMode.badge}
        </div>
      </aside>

      {/* Right Pure-White Results Canvas */}
      <div className="min-w-0 space-y-5 lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-[#2c3e50]">
              {lang === "fr" ? "Votre Revenu Net" : "Your Take-Home Pay"} ({country.name})
            </h2>
            <p className="text-xs text-[#5a6272]">
              <strong>{activeMode.badge}</strong> &middot; {cur}{gross.toLocaleString()}/yr gross
            </p>
          </div>
          <CalculatorToolbar
            calculatorId={`global-${country.slug}`}
            calculatorTitle={`${country.name} ${activeMode.badge} Tax`}
            shareQuery={{ gross, exp: expenses, region: regionId, mode }}
            csvRows={csvRows}
            onSaveHistory={undefined}
            embedPath={`/global/${country.slug}`}
          />
        </div>

        <div className="sat-card p-6">
          <div className="mb-5 flex justify-center">
            <div className="inline-flex rounded-full bg-[#eff3f7] p-1 text-xs font-bold">
              <button
                type="button"
                onClick={() => setActiveTab("summary")}
                className={`rounded-full px-5 py-1.5 transition ${
                  activeTab === "summary" ? "bg-[#1b809e] text-white" : "text-[#5a6272]"
                }`}
              >
                Summary
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("breakdown")}
                className={`rounded-full px-5 py-1.5 transition ${
                  activeTab === "breakdown" ? "bg-[#1b809e] text-white" : "text-[#5a6272]"
                }`}
              >
                Tax breakdown
              </button>
            </div>
          </div>

          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-semibold text-[#5a6272]">Display pay period:</span>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value as PeriodKey)}
              className="rounded-md border border-[#dee2e6] bg-[#f3f7fb] px-3 py-1 text-xs font-bold text-[#1b809e]"
            >
              {Object.entries(PERIODS).map(([k, v]) => (
                <option key={k} value={k}>{v.label}</option>
              ))}
            </select>
          </div>

          {activeTab === "summary" ? (
            <div className="grid items-center gap-6 md:grid-cols-12">
              <div className="md:col-span-6">
                <DonutChart
                  currency={cur}
                  centerValue={`${res.effectiveRate.toFixed(1)}%`}
                  centerLabel="Taxes"
                  segments={[
                    { label: "After Tax (Take-Home)", value: res.takeHome / div, color: "#1b809e" },
                    { label: "Total Tax & Deductions", value: res.totalDeductions / div, color: "#f2690d" },
                  ]}
                />
              </div>
              <div className="space-y-2.5 md:col-span-6">
                <div className="flex items-center justify-between rounded-lg border border-[#dee2e6] px-4 py-3">
                  <span className="text-sm font-medium text-[#5a6272]">Before Tax ({PERIODS[period].label})</span>
                  <span className="text-base font-bold text-[#2c3e50]">{fmt(res.netProfit)}</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-[#eaf4fa] px-4 py-3.5 ring-1 ring-[#1b809e]/25">
                  <span className="text-sm font-bold text-[#1b809e]">After Tax ({PERIODS[period].label})</span>
                  <span className="text-xl font-bold text-[#2c3e50]">{fmt(res.takeHome)}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-2 text-sm">
              <div className="flex justify-between border-b border-[#eff3f7] px-3 py-2.5">
                <span className="font-semibold text-[#2c3e50]">
                  Before Tax ({mode === "salaried" ? "Gross Salary" : "Net Profit"})
                </span>
                <span className="font-bold text-[#2c3e50]">{fmt(res.netProfit)}</span>
              </div>
              <div className="flex justify-between px-3 pt-2 font-bold text-[#f2690d]">
                <span>Total Deductions ({res.effectiveRate.toFixed(1)}%)</span>
                <span>-{fmt(res.totalDeductions)}</span>
              </div>
              <div className="space-y-1.5 pl-7 pr-3 pb-2 text-xs text-[#5a6272]">
                <div className="flex justify-between"><span><span className="text-[#f2690d]">&rarr;</span> {res.primaryLabel}</span><span className="font-semibold text-[#2c3e50]">-{fmt(res.primaryTax)}</span></div>
                <div className="flex justify-between"><span><span className="text-[#f2690d]">&rarr;</span> {res.secondaryLabel}</span><span className="font-semibold text-[#2c3e50]">-{fmt(res.socialOrSecondary)}</span></div>
                <div className="flex justify-between"><span><span className="text-[#f2690d]">&rarr;</span> {res.regionalLabel}</span><span className="font-semibold text-[#2c3e50]">-{fmt(res.regionalOrSuper)}</span></div>
              </div>
              <div className="flex justify-between rounded-lg bg-[#eaf4fa] px-4 py-3 font-bold text-[#2c3e50]">
                <span className="text-[#1b809e]">After Tax (Take-Home)</span>
                <span className="text-lg">{fmt(res.takeHome)}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
