import { USStateData } from "@/data/usStates";

export type UsFilingStatus = "single" | "married" | "hoh";

// Official 2026 IRS Rev. Proc. 2025-32 Constants
export const US_2026_CONSTANTS = {
  k401Limit: 24500,
  ssWageCap: 184500,
  standardDeduction: {
    single: 16100,
    hoh: 24150,
    married: 32200,
  },
} as const;

type Bracket = readonly [number, number];

const FEDERAL_BRACKETS_2026: Record<UsFilingStatus, readonly Bracket[]> = {
  single: [
    [12400, 0.1],
    [50400, 0.12],
    [105700, 0.22],
    [201775, 0.24],
    [256225, 0.32],
    [640600, 0.35],
    [Infinity, 0.37],
  ],
  hoh: [
    [17700, 0.1],
    [67450, 0.12],
    [105700, 0.22],
    [201750, 0.24],
    [256200, 0.32],
    [640600, 0.35],
    [Infinity, 0.37],
  ],
  married: [
    [24800, 0.1],
    [100800, 0.12],
    [211400, 0.22],
    [403550, 0.24],
    [512450, 0.32],
    [768700, 0.35],
    [Infinity, 0.37],
  ],
};

// Real progressive brackets (Single baseline; Married doubles bracket widths & deduction)
const PROGRESSIVE_STATES: Record<string, { stdDed: number; brackets: readonly Bracket[] }> = {
  california: {
    stdDed: 5706,
    brackets: [
      [10756, 0.01],
      [25499, 0.02],
      [40245, 0.04],
      [55866, 0.06],
      [70606, 0.08],
      [360659, 0.093],
      [432787, 0.103],
      [721314, 0.113],
      [Infinity, 0.123],
    ],
  },
  "new-york": {
    stdDed: 8000,
    brackets: [
      [8500, 0.04],
      [11700, 0.045],
      [13900, 0.0525],
      [80650, 0.055],
      [215400, 0.06],
      [1077550, 0.0685],
      [Infinity, 0.0965],
    ],
  },
  "new-jersey": {
    stdDed: 1000,
    brackets: [
      [20000, 0.014],
      [35000, 0.0175],
      [40000, 0.035],
      [75000, 0.05525],
      [500000, 0.0637],
      [1000000, 0.0897],
      [Infinity, 0.1075],
    ],
  },
  oregon: {
    stdDed: 2800,
    brackets: [
      [4400, 0.0475],
      [11050, 0.0675],
      [125000, 0.0875],
      [Infinity, 0.099],
    ],
  },
  minnesota: {
    stdDed: 14950,
    brackets: [
      [32570, 0.0535],
      [106990, 0.068],
      [198630, 0.0785],
      [Infinity, 0.0985],
    ],
  },
  hawaii: {
    stdDed: 4400,
    brackets: [
      [9600, 0.014],
      [14400, 0.032],
      [19200, 0.055],
      [24000, 0.064],
      [36000, 0.068],
      [48000, 0.072],
      [125000, 0.076],
      [175000, 0.079],
      [Infinity, 0.0825],
    ],
  },
  "district-of-columbia": {
    stdDed: 15000,
    brackets: [
      [10000, 0.04],
      [40000, 0.06],
      [60000, 0.065],
      [250000, 0.085],
      [Infinity, 0.0975],
    ],
  },
};

export function applyProgressiveBrackets(taxable: number, brackets: readonly Bracket[], mult = 1) {
  let tax = 0;
  let prev = 0;
  let marginalRate = Math.round((brackets[0]?.[1] || 0) * 100);
  for (const [limit, rate] of brackets) {
    const scaledLimit = limit === Infinity ? Infinity : limit * mult;
    if (taxable <= prev) break;
    const slice = Math.min(taxable, scaledLimit) - prev;
    tax += slice * rate;
    marginalRate = Math.round(rate * 100);
    prev = scaledLimit;
  }
  return { tax, marginalRate };
}

export function computeFederalTax2026(federalTaxable: number, filing: UsFilingStatus) {
  return applyProgressiveBrackets(Math.max(0, federalTaxable), FEDERAL_BRACKETS_2026[filing], 1);
}

export function computeStateTax2026(
  grossMinusPreTax: number,
  state: USStateData,
  filing: UsFilingStatus
): number {
  if (state.hasNoIncomeTax) return 0;
  const prog = PROGRESSIVE_STATES[state.slug];
  if (prog) {
    const mult = filing === "married" ? 2 : 1;
    const taxable = Math.max(0, grossMinusPreTax - prog.stdDed * mult);
    return applyProgressiveBrackets(taxable, prog.brackets, mult).tax;
  }
  const stdDed = US_2026_CONSTANTS.standardDeduction[filing] * 0.5;
  const stateTaxable = Math.max(0, grossMinusPreTax - stdDed);
  return stateTaxable * (state.stateIncomeTaxRate / 100);
}

// --- CANADA 2026 PROGRESSIVE TAX ENGINE (14% Federal + Real BC / Ontario Brackets) ---
const CANADA_FED_2026: readonly Bracket[] = [
  [58523, 0.14], // Canada federal lowest bracket reduced to 14% full-year in 2026
  [117045, 0.205],
  [181440, 0.26],
  [258482, 0.29],
  [Infinity, 0.33],
];

const CANADA_PROVINCE_2026: Record<string, { bpa: number; brackets: readonly Bracket[] }> = {
  bc: {
    bpa: 12932,
    brackets: [
      [49279, 0.0506],
      [98560, 0.077],
      [113158, 0.105],
      [137407, 0.1229],
      [186306, 0.147],
      [Infinity, 0.168],
    ],
  },
  ontario: {
    bpa: 12747,
    brackets: [
      [52886, 0.0505],
      [105775, 0.0915],
      [150000, 0.1116],
      [220000, 0.1216],
      [Infinity, 0.1316],
    ],
  },
  alberta: {
    bpa: 22323,
    brackets: [
      [60000, 0.08], // Alberta 8% first bracket introduced 2025/2026
      [151234, 0.1],
      [181481, 0.12],
      [241974, 0.13],
      [362961, 0.14],
      [Infinity, 0.15],
    ],
  },
  quebec: {
    bpa: 18571,
    brackets: [
      [53255, 0.14],
      [106495, 0.19],
      [129590, 0.24],
      [Infinity, 0.2575],
    ],
  },
};

export function computeCanadaFederalTax2026(netIncome: number): number {
  const taxable = Math.max(0, netIncome - 16452); // 2026 Federal Basic Personal Amount est.
  return applyProgressiveBrackets(taxable, CANADA_FED_2026, 1).tax;
}

export function computeCanadaProvincialTax2026(netIncome: number, provinceId: string, fallbackPct = 9): number {
  const prov = CANADA_PROVINCE_2026[provinceId];
  if (prov) {
    const taxable = Math.max(0, netIncome - prov.bpa);
    return applyProgressiveBrackets(taxable, prov.brackets, 1).tax;
  }
  return Math.max(0, netIncome - 15000) * (fallbackPct / 100);
}
