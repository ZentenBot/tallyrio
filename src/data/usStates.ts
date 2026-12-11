export interface USStateData {
  slug: string;
  name: string;
  abbr: string;
  stateIncomeTaxRate: number; // Effective typical rate (%) for 1099/middle-upper income
  hasNoIncomeTax: boolean;
  electricityCentsKwh: number;
  gasPriceGallon: number;
  peakSunHours: number;
  stateSolarRebatePct: number;
  costOfLivingIndex: number;
  featured?: boolean;
}

export const US_STATES: USStateData[] = [
  { slug: "california", name: "California", abbr: "CA", stateIncomeTaxRate: 9.3, hasNoIncomeTax: false, electricityCentsKwh: 31.5, gasPriceGallon: 4.85, peakSunHours: 5.8, stateSolarRebatePct: 5, costOfLivingIndex: 138, featured: true },
  { slug: "texas", name: "Texas", abbr: "TX", stateIncomeTaxRate: 0, hasNoIncomeTax: true, electricityCentsKwh: 14.9, gasPriceGallon: 3.05, peakSunHours: 5.5, stateSolarRebatePct: 3, costOfLivingIndex: 93, featured: true },
  { slug: "new-york", name: "New York", abbr: "NY", stateIncomeTaxRate: 6.85, hasNoIncomeTax: false, electricityCentsKwh: 23.4, gasPriceGallon: 3.65, peakSunHours: 4.1, stateSolarRebatePct: 25, costOfLivingIndex: 126, featured: true },
  { slug: "florida", name: "Florida", abbr: "FL", stateIncomeTaxRate: 0, hasNoIncomeTax: true, electricityCentsKwh: 15.2, gasPriceGallon: 3.35, peakSunHours: 5.4, stateSolarRebatePct: 0, costOfLivingIndex: 103, featured: true },
  { slug: "washington", name: "Washington", abbr: "WA", stateIncomeTaxRate: 0, hasNoIncomeTax: true, electricityCentsKwh: 11.8, gasPriceGallon: 4.35, peakSunHours: 3.8, stateSolarRebatePct: 0, costOfLivingIndex: 115, featured: true },
  { slug: "illinois", name: "Illinois", abbr: "IL", stateIncomeTaxRate: 4.95, hasNoIncomeTax: false, electricityCentsKwh: 16.2, gasPriceGallon: 3.75, peakSunHours: 4.3, stateSolarRebatePct: 15, costOfLivingIndex: 95, featured: true },
  { slug: "pennsylvania", name: "Pennsylvania", abbr: "PA", stateIncomeTaxRate: 3.07, hasNoIncomeTax: false, electricityCentsKwh: 17.8, gasPriceGallon: 3.65, peakSunHours: 4.2, stateSolarRebatePct: 5, costOfLivingIndex: 99, featured: true },
  { slug: "ohio", name: "Ohio", abbr: "OH", stateIncomeTaxRate: 3.5, hasNoIncomeTax: false, electricityCentsKwh: 15.6, gasPriceGallon: 3.35, peakSunHours: 4.1, stateSolarRebatePct: 0, costOfLivingIndex: 91, featured: true },
  { slug: "georgia", name: "Georgia", abbr: "GA", stateIncomeTaxRate: 5.39, hasNoIncomeTax: false, electricityCentsKwh: 14.5, gasPriceGallon: 3.25, peakSunHours: 5.1, stateSolarRebatePct: 0, costOfLivingIndex: 92, featured: true },
  { slug: "north-carolina", name: "North Carolina", abbr: "NC", stateIncomeTaxRate: 4.5, hasNoIncomeTax: false, electricityCentsKwh: 13.8, gasPriceGallon: 3.25, peakSunHours: 4.9, stateSolarRebatePct: 0, costOfLivingIndex: 96, featured: true },
  { slug: "new-jersey", name: "New Jersey", abbr: "NJ", stateIncomeTaxRate: 6.37, hasNoIncomeTax: false, electricityCentsKwh: 19.6, gasPriceGallon: 3.45, peakSunHours: 4.4, stateSolarRebatePct: 12, costOfLivingIndex: 114, featured: true },
  { slug: "colorado", name: "Colorado", abbr: "CO", stateIncomeTaxRate: 4.4, hasNoIncomeTax: false, electricityCentsKwh: 15.1, gasPriceGallon: 3.45, peakSunHours: 5.6, stateSolarRebatePct: 10, costOfLivingIndex: 105, featured: true },
  { slug: "alabama", name: "Alabama", abbr: "AL", stateIncomeTaxRate: 5.0, hasNoIncomeTax: false, electricityCentsKwh: 15.0, gasPriceGallon: 3.10, peakSunHours: 5.0, stateSolarRebatePct: 0, costOfLivingIndex: 88 },
  { slug: "alaska", name: "Alaska", abbr: "AK", stateIncomeTaxRate: 0, hasNoIncomeTax: true, electricityCentsKwh: 24.5, gasPriceGallon: 4.10, peakSunHours: 3.2, stateSolarRebatePct: 0, costOfLivingIndex: 125 },
  { slug: "arizona", name: "Arizona", abbr: "AZ", stateIncomeTaxRate: 2.5, hasNoIncomeTax: false, electricityCentsKwh: 14.8, gasPriceGallon: 3.70, peakSunHours: 6.4, stateSolarRebatePct: 8, costOfLivingIndex: 107 },
  { slug: "arkansas", name: "Arkansas", abbr: "AR", stateIncomeTaxRate: 3.9, hasNoIncomeTax: false, electricityCentsKwh: 12.6, gasPriceGallon: 3.05, peakSunHours: 4.9, stateSolarRebatePct: 0, costOfLivingIndex: 89 },
  { slug: "connecticut", name: "Connecticut", abbr: "CT", stateIncomeTaxRate: 5.5, hasNoIncomeTax: false, electricityCentsKwh: 28.5, gasPriceGallon: 3.55, peakSunHours: 4.3, stateSolarRebatePct: 10, costOfLivingIndex: 113 },
  { slug: "delaware", name: "Delaware", abbr: "DE", stateIncomeTaxRate: 6.6, hasNoIncomeTax: false, electricityCentsKwh: 16.4, gasPriceGallon: 3.40, peakSunHours: 4.5, stateSolarRebatePct: 5, costOfLivingIndex: 102 },
  { slug: "district-of-columbia", name: "District of Columbia", abbr: "DC", stateIncomeTaxRate: 8.5, hasNoIncomeTax: false, electricityCentsKwh: 17.5, gasPriceGallon: 3.65, peakSunHours: 4.4, stateSolarRebatePct: 15, costOfLivingIndex: 148 },
  { slug: "hawaii", name: "Hawaii", abbr: "HI", stateIncomeTaxRate: 8.25, hasNoIncomeTax: false, electricityCentsKwh: 42.5, gasPriceGallon: 4.75, peakSunHours: 5.9, stateSolarRebatePct: 20, costOfLivingIndex: 179 },
  { slug: "idaho", name: "Idaho", abbr: "ID", stateIncomeTaxRate: 5.8, hasNoIncomeTax: false, electricityCentsKwh: 11.4, gasPriceGallon: 3.65, peakSunHours: 5.0, stateSolarRebatePct: 0, costOfLivingIndex: 101 },
  { slug: "indiana", name: "Indiana", abbr: "IN", stateIncomeTaxRate: 3.05, hasNoIncomeTax: false, electricityCentsKwh: 14.9, gasPriceGallon: 3.40, peakSunHours: 4.2, stateSolarRebatePct: 0, costOfLivingIndex: 91 },
  { slug: "iowa", name: "Iowa", abbr: "IA", stateIncomeTaxRate: 3.8, hasNoIncomeTax: false, electricityCentsKwh: 13.7, gasPriceGallon: 3.25, peakSunHours: 4.5, stateSolarRebatePct: 0, costOfLivingIndex: 90 },
  { slug: "kansas", name: "Kansas", abbr: "KS", stateIncomeTaxRate: 5.7, hasNoIncomeTax: false, electricityCentsKwh: 14.2, gasPriceGallon: 3.15, peakSunHours: 5.1, stateSolarRebatePct: 0, costOfLivingIndex: 88 },
  { slug: "kentucky", name: "Kentucky", abbr: "KY", stateIncomeTaxRate: 4.0, hasNoIncomeTax: false, electricityCentsKwh: 13.1, gasPriceGallon: 3.20, peakSunHours: 4.4, stateSolarRebatePct: 0, costOfLivingIndex: 93 },
  { slug: "louisiana", name: "Louisiana", abbr: "LA", stateIncomeTaxRate: 3.0, hasNoIncomeTax: false, electricityCentsKwh: 12.1, gasPriceGallon: 3.05, peakSunHours: 5.0, stateSolarRebatePct: 0, costOfLivingIndex: 92 },
  { slug: "maine", name: "Maine", abbr: "ME", stateIncomeTaxRate: 7.15, hasNoIncomeTax: false, electricityCentsKwh: 26.2, gasPriceGallon: 3.55, peakSunHours: 4.1, stateSolarRebatePct: 5, costOfLivingIndex: 112 },
  { slug: "maryland", name: "Maryland", abbr: "MD", stateIncomeTaxRate: 5.75, hasNoIncomeTax: false, electricityCentsKwh: 17.6, gasPriceGallon: 3.50, peakSunHours: 4.5, stateSolarRebatePct: 10, costOfLivingIndex: 119 },
  { slug: "massachusetts", name: "Massachusetts", abbr: "MA", stateIncomeTaxRate: 5.0, hasNoIncomeTax: false, electricityCentsKwh: 29.8, gasPriceGallon: 3.55, peakSunHours: 4.3, stateSolarRebatePct: 15, costOfLivingIndex: 146 },
  { slug: "michigan", name: "Michigan", abbr: "MI", stateIncomeTaxRate: 4.25, hasNoIncomeTax: false, electricityCentsKwh: 19.1, gasPriceGallon: 3.55, peakSunHours: 4.0, stateSolarRebatePct: 0, costOfLivingIndex: 92 },
  { slug: "minnesota", name: "Minnesota", abbr: "MN", stateIncomeTaxRate: 7.85, hasNoIncomeTax: false, electricityCentsKwh: 15.4, gasPriceGallon: 3.40, peakSunHours: 4.4, stateSolarRebatePct: 8, costOfLivingIndex: 96 },
  { slug: "mississippi", name: "Mississippi", abbr: "MS", stateIncomeTaxRate: 4.7, hasNoIncomeTax: false, electricityCentsKwh: 13.4, gasPriceGallon: 3.00, peakSunHours: 5.0, stateSolarRebatePct: 0, costOfLivingIndex: 86 },
  { slug: "missouri", name: "Missouri", abbr: "MO", stateIncomeTaxRate: 4.8, hasNoIncomeTax: false, electricityCentsKwh: 13.0, gasPriceGallon: 3.15, peakSunHours: 4.7, stateSolarRebatePct: 0, costOfLivingIndex: 89 },
  { slug: "montana", name: "Montana", abbr: "MT", stateIncomeTaxRate: 5.9, hasNoIncomeTax: false, electricityCentsKwh: 12.8, gasPriceGallon: 3.55, peakSunHours: 4.7, stateSolarRebatePct: 0, costOfLivingIndex: 104 },
  { slug: "nebraska", name: "Nebraska", abbr: "NE", stateIncomeTaxRate: 5.84, hasNoIncomeTax: false, electricityCentsKwh: 12.0, gasPriceGallon: 3.25, peakSunHours: 4.9, stateSolarRebatePct: 0, costOfLivingIndex: 92 },
  { slug: "nevada", name: "Nevada", abbr: "NV", stateIncomeTaxRate: 0, hasNoIncomeTax: true, electricityCentsKwh: 16.5, gasPriceGallon: 4.15, peakSunHours: 6.2, stateSolarRebatePct: 0, costOfLivingIndex: 102 },
  { slug: "new-hampshire", name: "New Hampshire", abbr: "NH", stateIncomeTaxRate: 0, hasNoIncomeTax: true, electricityCentsKwh: 26.8, gasPriceGallon: 3.45, peakSunHours: 4.2, stateSolarRebatePct: 5, costOfLivingIndex: 114 },
  { slug: "new-mexico", name: "New Mexico", abbr: "NM", stateIncomeTaxRate: 4.9, hasNoIncomeTax: false, electricityCentsKwh: 14.5, gasPriceGallon: 3.30, peakSunHours: 6.3, stateSolarRebatePct: 10, costOfLivingIndex: 94 },
  { slug: "north-dakota", name: "North Dakota", abbr: "ND", stateIncomeTaxRate: 2.5, hasNoIncomeTax: false, electricityCentsKwh: 11.6, gasPriceGallon: 3.35, peakSunHours: 4.5, stateSolarRebatePct: 0, costOfLivingIndex: 94 },
  { slug: "oklahoma", name: "Oklahoma", abbr: "OK", stateIncomeTaxRate: 4.75, hasNoIncomeTax: false, electricityCentsKwh: 12.4, gasPriceGallon: 3.00, peakSunHours: 5.3, stateSolarRebatePct: 0, costOfLivingIndex: 86 },
  { slug: "oregon", name: "Oregon", abbr: "OR", stateIncomeTaxRate: 8.75, hasNoIncomeTax: false, electricityCentsKwh: 14.6, gasPriceGallon: 4.15, peakSunHours: 4.3, stateSolarRebatePct: 8, costOfLivingIndex: 115 },
  { slug: "rhode-island", name: "Rhode Island", abbr: "RI", stateIncomeTaxRate: 5.99, hasNoIncomeTax: false, electricityCentsKwh: 27.9, gasPriceGallon: 3.50, peakSunHours: 4.3, stateSolarRebatePct: 12, costOfLivingIndex: 112 },
  { slug: "south-carolina", name: "South Carolina", abbr: "SC", stateIncomeTaxRate: 6.3, hasNoIncomeTax: false, electricityCentsKwh: 14.3, gasPriceGallon: 3.15, peakSunHours: 5.1, stateSolarRebatePct: 25, costOfLivingIndex: 96 },
  { slug: "south-dakota", name: "South Dakota", abbr: "SD", stateIncomeTaxRate: 0, hasNoIncomeTax: true, electricityCentsKwh: 12.9, gasPriceGallon: 3.35, peakSunHours: 4.8, stateSolarRebatePct: 0, costOfLivingIndex: 93 },
  { slug: "tennessee", name: "Tennessee", abbr: "TN", stateIncomeTaxRate: 0, hasNoIncomeTax: true, electricityCentsKwh: 12.8, gasPriceGallon: 3.10, peakSunHours: 4.7, stateSolarRebatePct: 0, costOfLivingIndex: 90 },
  { slug: "utah", name: "Utah", abbr: "UT", stateIncomeTaxRate: 4.55, hasNoIncomeTax: false, electricityCentsKwh: 11.7, gasPriceGallon: 3.60, peakSunHours: 5.5, stateSolarRebatePct: 5, costOfLivingIndex: 102 },
  { slug: "vermont", name: "Vermont", abbr: "VT", stateIncomeTaxRate: 6.6, hasNoIncomeTax: false, electricityCentsKwh: 21.8, gasPriceGallon: 3.55, peakSunHours: 4.0, stateSolarRebatePct: 8, costOfLivingIndex: 115 },
  { slug: "virginia", name: "Virginia", abbr: "VA", stateIncomeTaxRate: 5.75, hasNoIncomeTax: false, electricityCentsKwh: 14.6, gasPriceGallon: 3.35, peakSunHours: 4.6, stateSolarRebatePct: 0, costOfLivingIndex: 102 },
  { slug: "west-virginia", name: "West Virginia", abbr: "WV", stateIncomeTaxRate: 5.12, hasNoIncomeTax: false, electricityCentsKwh: 14.4, gasPriceGallon: 3.40, peakSunHours: 4.2, stateSolarRebatePct: 0, costOfLivingIndex: 89 },
  { slug: "wisconsin", name: "Wisconsin", abbr: "WI", stateIncomeTaxRate: 5.3, hasNoIncomeTax: false, electricityCentsKwh: 16.8, gasPriceGallon: 3.40, peakSunHours: 4.2, stateSolarRebatePct: 5, costOfLivingIndex: 95 },
  { slug: "wyoming", name: "Wyoming", abbr: "WY", stateIncomeTaxRate: 0, hasNoIncomeTax: true, electricityCentsKwh: 12.1, gasPriceGallon: 3.45, peakSunHours: 5.3, stateSolarRebatePct: 0, costOfLivingIndex: 93 },
];

export function getStateBySlug(slug: string): USStateData | undefined {
  return US_STATES.find((s) => s.slug === slug.toLowerCase());
}
