import { US_STATES, USStateData } from "@/data/usStates";

export const US_SALARY_TIERS = [50000, 60000, 65000, 75000, 85000, 100000, 120000, 150000] as const;

export const TOP_US_STATE_SLUGS = [
  "california",
  "texas",
  "florida",
  "new-york",
  "washington",
  "illinois",
  "pennsylvania",
  "georgia",
  "north-carolina",
  "new-jersey",
] as const;

export const SYDNEY_SALARY_TIERS = [70000, 85000, 100000, 120000, 150000, 180000] as const;
export const BC_SALARY_TIERS = [60000, 75000, 85000, 100000, 120000, 150000] as const;
export const ONTARIO_SALARY_TIERS = [60000, 75000, 85000, 100000, 120000, 150000] as const;
export const LONDON_SALARY_TIERS = [35000, 45000, 55000, 65000, 80000, 100000, 125000] as const;

export interface UsSalaryBreakdown {
  gross: number;
  federalTax: number;
  ssTax: number;
  medicareTax: number;
  stateTax: number;
  totalTax: number;
  netAnnual: number;
  netMonthly: number;
  netBiweekly: number;
  netWeekly: number;
  netHourly: number;
  effectiveRate: number;
  marginalFederalRate: number;
  marriedNetAnnual: number;
  k401TaxSavings5Pct: number;
}

export function calculateUsSalaryStatic(
  gross: number,
  state: USStateData,
  filing: "single" | "married" = "single",
  k401Pct = 0
): UsSalaryBreakdown {
  const k401 = Math.min(24500, gross * (k401Pct / 100));
  const ssTax = Math.min(gross, 184500) * 0.062;
  const medicareTax =
    gross * 0.0145 + Math.max(0, gross - (filing === "married" ? 250000 : 200000)) * 0.009;

  const standardDeduction = filing === "married" ? 32200 : 16100;
  const federalTaxable = Math.max(0, gross - k401 - standardDeduction);

  const brackets =
    filing === "married"
      ? [
          [23850, 0.1],
          [96950, 0.12],
          [206700, 0.22],
          [394600, 0.24],
          [501050, 0.32],
          [751600, 0.35],
          [Infinity, 0.37],
        ]
      : [
          [11925, 0.1],
          [48475, 0.12],
          [103350, 0.22],
          [197300, 0.24],
          [250525, 0.32],
          [626350, 0.35],
          [Infinity, 0.37],
        ];

  let federalTax = 0;
  let prev = 0;
  let marginalFederalRate = 10;
  for (const [limit, rate] of brackets) {
    if (federalTaxable <= prev) break;
    const slice = Math.min(federalTaxable, limit) - prev;
    federalTax += slice * rate;
    marginalFederalRate = Math.round(rate * 100);
    prev = limit;
  }

  const stateTaxable = Math.max(0, gross - k401 - standardDeduction * 0.5);
  const stateTax = state.hasNoIncomeTax ? 0 : stateTaxable * (state.stateIncomeTaxRate / 100);
  const totalTax = federalTax + ssTax + medicareTax + stateTax;
  const netAnnual = Math.max(0, gross - k401 - totalTax);

  // Quick married & 401(k) comparison when in default single mode
  let marriedNetAnnual = netAnnual;
  let k401TaxSavings5Pct = 0;
  if (filing === "single" && k401Pct === 0) {
    const m = calculateUsSalaryStatic(gross, state, "married", 0);
    marriedNetAnnual = m.netAnnual;
    const with401 = calculateUsSalaryStatic(gross, state, "single", 5);
    k401TaxSavings5Pct = Math.max(0, Math.round(totalTax - with401.totalTax));
  }

  return {
    gross,
    federalTax,
    ssTax,
    medicareTax,
    stateTax,
    totalTax,
    netAnnual,
    netMonthly: netAnnual / 12,
    netBiweekly: netAnnual / 26,
    netWeekly: netAnnual / 52,
    netHourly: netAnnual / 2080,
    effectiveRate: gross > 0 ? (totalTax / gross) * 100 : 0,
    marginalFederalRate,
    marriedNetAnnual,
    k401TaxSavings5Pct,
  };
}

export interface StateLocalContext {
  majorCities: string;
  rent1BrRange: string;
  taxNote: string;
  relocationCompareSlug: string;
  relocationCompareName: string;
}

export const STATE_CONTEXT: Record<string, StateLocalContext> = {
  california: {
    majorCities: "Los Angeles, San Francisco, San Diego, and San Jose",
    rent1BrRange: "$2,100–$3,200/mo",
    taxNote: "California uses progressive state brackets up to 13.3% plus State Disability Insurance (SDI), making pre-tax 401(k) and HSA deductions especially valuable here.",
    relocationCompareSlug: "texas",
    relocationCompareName: "Texas",
  },
  texas: {
    majorCities: "Austin, Dallas–Fort Worth, Houston, and San Antonio",
    rent1BrRange: "$1,350–$1,850/mo",
    taxNote: "Texas charges $0 state income tax on W-2 wages, though homeowners should budget for higher local property taxes (~1.6%–2.2% of home value).",
    relocationCompareSlug: "california",
    relocationCompareName: "California",
  },
  florida: {
    majorCities: "Miami, Tampa, Orlando, and Jacksonville",
    rent1BrRange: "$1,600–$2,400/mo",
    taxNote: "Florida has no state income tax, which keeps your bi-weekly paycheck noticeably higher than New York or New Jersey—though coastal home/auto insurance runs higher.",
    relocationCompareSlug: "new-york",
    relocationCompareName: "New York",
  },
  "new-york": {
    majorCities: "New York City, Buffalo, Rochester, and Albany",
    rent1BrRange: "$2,400–$3,800/mo in NYC ($1,300–$1,700 upstate)",
    taxNote: "New York levies state income tax, and if you live inside the five boroughs of NYC, you also pay an additional ~3.08%–3.88% NYC local resident tax.",
    relocationCompareSlug: "florida",
    relocationCompareName: "Florida",
  },
  washington: {
    majorCities: "Seattle, Bellevue, Tacoma, and Spokane",
    rent1BrRange: "$1,850–$2,450/mo in Seattle metro",
    taxNote: "Washington has 0% state income tax on W-2 salaries (only small payroll programs like WA Cares / PFML), making Seattle tech and corporate salaries stretch further than Bay Area equivalents.",
    relocationCompareSlug: "california",
    relocationCompareName: "California",
  },
  illinois: {
    majorCities: "Chicago, Naperville, Aurora, and Peoria",
    rent1BrRange: "$1,650–$2,300/mo in Chicago",
    taxNote: "Illinois uses a simple flat 4.95% state income tax rate across all income levels—predictable on your paycheck, with no local city wage tax in Chicago.",
    relocationCompareSlug: "texas",
    relocationCompareName: "Texas",
  },
  pennsylvania: {
    majorCities: "Philadelphia, Pittsburgh, and Allentown",
    rent1BrRange: "$1,350–$1,850/mo",
    taxNote: "Pennsylvania has one of the lowest flat state income taxes in the US at 3.07%, though Philadelphia residents pay an additional local city wage tax (~3.75%).",
    relocationCompareSlug: "new-jersey",
    relocationCompareName: "New Jersey",
  },
  georgia: {
    majorCities: "Atlanta, Savannah, and Augusta",
    rent1BrRange: "$1,450–$1,900/mo in Metro Atlanta",
    taxNote: "Georgia transitioned to a flat state income tax structure (currently ~5.39%), offering a middle ground between no-tax states and high-tax coastal hubs.",
    relocationCompareSlug: "florida",
    relocationCompareName: "Florida",
  },
  "north-carolina": {
    majorCities: "Charlotte, Raleigh–Durham (Research Triangle), and Greensboro",
    rent1BrRange: "$1,400–$1,800/mo",
    taxNote: "North Carolina's flat state tax rate (~4.25%–4.5%) has been stepping down in recent years, making Raleigh and Charlotte popular for remote workers relocating from the Northeast.",
    relocationCompareSlug: "new-york",
    relocationCompareName: "New York",
  },
  "new-jersey": {
    majorCities: "Jersey City, Hoboken, Newark, and Princeton",
    rent1BrRange: "$1,900–$2,900/mo near NYC transit",
    taxNote: "New Jersey uses progressive state tax brackets; commuters working in NYC file in both states and receive a resident credit so they aren't double-taxed on the same wages.",
    relocationCompareSlug: "florida",
    relocationCompareName: "Florida",
  },
};

export function getUsSalaryRealityNote(gross: number, stateName: string, netMonthly: number): string {
  const fmtMonth = `$${Math.round(netMonthly).toLocaleString("en-US")}`;
  if (gross <= 55000) {
    return `At $${gross.toLocaleString("en-US")} gross (${fmtMonth}/month net), budgeting follows the 50/30/20 rule closely: keeping rent under $${Math.round(netMonthly * 0.3).toLocaleString("en-US")}/month gives you breathing room for groceries, transit, and an emergency fund in ${stateName}.`;
  }
  if (gross <= 70000) {
    return `A $${gross.toLocaleString("en-US")} salary sits right around the US full-time median, delivering ${fmtMonth}/month after tax. In ${stateName}, that comfortably covers a solo apartment in mid-cost suburbs or a shared 2-bedroom in downtown metros while still letting you grab your employer's 401(k) match.`;
  }
  if (gross <= 90000) {
    return `Earning $${gross.toLocaleString("en-US")} puts you well above the national median with ${fmtMonth}/month landing in your bank account. At this bracket in ${stateName}, bumping pre-tax 401(k) or HSA contributions by even 5% directly shields income from the 22% federal bracket.`;
  }
  if (gross <= 115000) {
    return `Crossing the six-figure mark at $${gross.toLocaleString("en-US")} brings home ${fmtMonth}/month after taxes. In ${stateName}, this is the classic inflection point where state tax differences start costing—or saving—several thousand dollars a year.`;
  }
  return `At $${gross.toLocaleString("en-US")} (${fmtMonth}/month net), your top dollars sit in the 24% federal bracket. Maximizing the $23,500 401(k) limit and an HSA is the cleanest way to cut your annual IRS bill in ${stateName} without changing your lifestyle.`;
}

export function buildUsSalarySlug(amount: number, stateSlug: string): string {
  return `${amount}-after-tax-${stateSlug}`;
}

export function parseUsSalarySlug(slug: string): { amount: number; state: USStateData } | null {
  const match = slug.match(/^(\d+)-after-tax-([a-z-]+)$/);
  if (!match) return null;
  const amount = Number(match[1]);
  const stateSlug = match[2];
  if (!US_SALARY_TIERS.includes(amount as (typeof US_SALARY_TIERS)[number])) return null;
  if (!TOP_US_STATE_SLUGS.includes(stateSlug as (typeof TOP_US_STATE_SLUGS)[number])) return null;
  const state = US_STATES.find((s) => s.slug === stateSlug);
  if (!state) return null;
  return { amount, state };
}

export function getAllUsSalarySlugs(): string[] {
  const slugs: string[] = [];
  for (const stateSlug of TOP_US_STATE_SLUGS) {
    for (const amount of US_SALARY_TIERS) {
      slugs.push(buildUsSalarySlug(amount, stateSlug));
    }
  }
  return slugs;
}

// --- SYDNEY (AUSTRALIA) ATO STAGE 3 STATIC ENGINE ---
export interface SydneySalaryBreakdown {
  gross: number;
  incomeTax: number;
  medicareLevy: number;
  totalTax: number;
  netAnnual: number;
  netMonthly: number;
  netFortnightly: number;
  netWeekly: number;
  employerSuper: number;
  totalPackage: number;
  effectiveRate: number;
  marginalRate: number;
}

export function calculateSydneySalary(gross: number): SydneySalaryBreakdown {
  const s1 = Math.min(Math.max(0, gross - 18200), 26800) * 0.16;
  const s2 = Math.min(Math.max(0, gross - 45000), 90000) * 0.3;
  const s3 = Math.min(Math.max(0, gross - 135000), 55000) * 0.37;
  const s4 = Math.max(0, gross - 190000) * 0.45;
  const incomeTax = s1 + s2 + s3 + s4;
  const medicareLevy = gross > 26000 ? gross * 0.02 : 0;
  const totalTax = incomeTax + medicareLevy;
  const netAnnual = Math.max(0, gross - totalTax);
  const employerSuper = gross * 0.12; // 12% SG (effective 1 July 2025 for 2025-26 & 2026-27)
  const marginalRate = gross > 190000 ? 45 : gross > 135000 ? 37 : gross > 45000 ? 30 : 16;

  return {
    gross,
    incomeTax,
    medicareLevy,
    totalTax,
    netAnnual,
    netMonthly: netAnnual / 12,
    netFortnightly: netAnnual / 26,
    netWeekly: netAnnual / 52,
    employerSuper,
    totalPackage: gross + employerSuper,
    effectiveRate: gross > 0 ? (totalTax / gross) * 100 : 0,
    marginalRate,
  };
}

// --- BRITISH COLUMBIA / VANCOUVER (CANADA) STATIC ENGINE ---
export interface BcSalaryBreakdown {
  gross: number;
  federalTax: number;
  bcProvincialTax: number;
  cpp: number;
  ei: number;
  totalDeductions: number;
  netAnnual: number;
  netMonthly: number;
  netBiweekly: number;
  netWeekly: number;
  effectiveRate: number;
  rrsp10PctSavings: number;
}

export function calculateBcSalary(gross: number): BcSalaryBreakdown {
  const taxable = Math.max(0, gross - 16129);
  const b1 = Math.min(taxable, 57375) * 0.15;
  const b2 = Math.min(Math.max(0, taxable - 57375), 57375) * 0.205;
  const b3 = Math.min(Math.max(0, taxable - 114750), 63000) * 0.26;
  const b4 = Math.max(0, taxable - 177750) * 0.29;
  const federalTax = b1 + b2 + b3 + b4;

  // BC progressive approximation matching GlobalTaxCalculator (~8.5% eff. prov. on taxable)
  const bcProvincialTax = taxable * 0.085;
  const pensionable = Math.max(0, Math.min(gross, 71300) - 3500);
  const cpp = pensionable * 0.0595;
  const ei = Math.min(gross, 65700) * 0.0164;

  const totalDeductions = federalTax + bcProvincialTax + cpp + ei;
  const netAnnual = Math.max(0, gross - totalDeductions);
  const marginalCombined = gross > 130000 ? 0.345 : gross > 73500 ? 0.29 : 0.235;
  const rrsp10PctSavings = Math.round(gross * 0.1 * marginalCombined);

  return {
    gross,
    federalTax,
    bcProvincialTax,
    cpp,
    ei,
    totalDeductions,
    netAnnual,
    netMonthly: netAnnual / 12,
    netBiweekly: netAnnual / 26,
    netWeekly: netAnnual / 52,
    effectiveRate: gross > 0 ? (totalDeductions / gross) * 100 : 0,
    rrsp10PctSavings,
  };
}


// --- ONTARIO / TORONTO (CANADA) STATIC ENGINE ---
export function calculateOntarioSalary(gross: number): BcSalaryBreakdown {
  const taxable = Math.max(0, gross - 16129);
  const b1 = Math.min(taxable, 57375) * 0.15;
  const b2 = Math.min(Math.max(0, taxable - 57375), 57375) * 0.205;
  const b3 = Math.min(Math.max(0, taxable - 114750), 63000) * 0.26;
  const b4 = Math.max(0, taxable - 177750) * 0.29;
  const federalTax = b1 + b2 + b3 + b4;

  // Ontario progressive approximation matching GlobalTaxCalculator (~9.15% eff. prov. on taxable)
  const ontarioProvincialTax = taxable * 0.0915;
  const pensionable = Math.max(0, Math.min(gross, 71300) - 3500);
  const cpp = pensionable * 0.0595;
  const ei = Math.min(gross, 65700) * 0.0164;

  const totalDeductions = federalTax + ontarioProvincialTax + cpp + ei;
  const netAnnual = Math.max(0, gross - totalDeductions);
  const marginalCombined = gross > 130000 ? 0.36 : gross > 73500 ? 0.3 : 0.24;
  const rrsp10PctSavings = Math.round(gross * 0.1 * marginalCombined);

  return {
    gross,
    federalTax,
    bcProvincialTax: ontarioProvincialTax,
    cpp,
    ei,
    totalDeductions,
    netAnnual,
    netMonthly: netAnnual / 12,
    netBiweekly: netAnnual / 26,
    netWeekly: netAnnual / 52,
    effectiveRate: gross > 0 ? (totalDeductions / gross) * 100 : 0,
    rrsp10PctSavings,
  };
}

// --- LONDON / UK (HMRC 2026/27 PAYE) STATIC ENGINE ---
export interface LondonSalaryBreakdown {
  gross: number;
  personalAllowance: number;
  incomeTax: number;
  nationalInsurance: number;
  totalTax: number;
  netAnnual: number;
  netMonthly: number;
  netWeekly: number;
  effectiveRate: number;
  marginalRate: number;
  pension5PctTaxSavings: number;
}

export function calculateLondonSalary(gross: number): LondonSalaryBreakdown {
  const personalAllowance =
    gross > 100000 ? Math.max(0, 12570 - (gross - 100000) * 0.5) : 12570;
  const taxable = Math.max(0, gross - personalAllowance);
  const basicSlice = Math.min(taxable, 37700);
  const higherSlice = Math.min(Math.max(0, taxable - 37700), 74870);
  const addSlice = Math.max(0, taxable - 112570);
  const incomeTax = basicSlice * 0.2 + higherSlice * 0.4 + addSlice * 0.45;

  // Class 1 Employee National Insurance (8% £12,570–£50,270, 2% above £50,270)
  const niLower = Math.max(0, Math.min(gross, 50270) - 12570) * 0.08;
  const niUpper = Math.max(0, gross - 50270) * 0.02;
  const nationalInsurance = niLower + niUpper;

  const totalTax = incomeTax + nationalInsurance;
  const netAnnual = Math.max(0, gross - totalTax);
  const marginalRate =
    gross > 125140 ? 45 : gross > 100000 ? 60 : gross > 50270 ? 40 : 20;
  const pension5PctTaxSavings = Math.round(gross * 0.05 * (marginalRate / 100));

  return {
    gross,
    personalAllowance,
    incomeTax,
    nationalInsurance,
    totalTax,
    netAnnual,
    netMonthly: netAnnual / 12,
    netWeekly: netAnnual / 52,
    effectiveRate: gross > 0 ? (totalTax / gross) * 100 : 0,
    marginalRate,
    pension5PctTaxSavings,
  };
}
