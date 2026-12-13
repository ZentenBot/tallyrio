export interface EcommercePlatform {
  id: string;
  name: string;
  referralFeePct: number;
  paymentFeePct: number;
  fixedFeeUsd: number;
  listingFeeUsd: number;
  defaultFulfillmentUsd: number;
  notes: string;
}

export const ECOMMERCE_PLATFORMS: EcommercePlatform[] = [
  {
    id: "amazon-fba",
    name: "Amazon FBA (US)",
    referralFeePct: 15.0,
    paymentFeePct: 0,
    fixedFeeUsd: 0,
    listingFeeUsd: 0,
    defaultFulfillmentUsd: 4.75,
    notes: "Standard 15% referral fee + average small/standard FBA fulfillment fee.",
  },
  {
    id: "etsy",
    name: "Etsy",
    referralFeePct: 6.5,
    paymentFeePct: 3.0,
    fixedFeeUsd: 0.25,
    listingFeeUsd: 0.2,
    defaultFulfillmentUsd: 4.5,
    notes: "6.5% transaction fee + 3% + $0.25 Etsy Payments + $0.20 listing fee.",
  },
  {
    id: "shopify",
    name: "Shopify (Basic)",
    referralFeePct: 0,
    paymentFeePct: 2.9,
    fixedFeeUsd: 0.3,
    listingFeeUsd: 0,
    defaultFulfillmentUsd: 5.0,
    notes: "2.9% + $0.30 Shopify Payments (excludes monthly $39 plan overhead).",
  },
  {
    id: "tiktok-shop",
    name: "TikTok Shop (US)",
    referralFeePct: 8.0,
    paymentFeePct: 0,
    fixedFeeUsd: 0,
    listingFeeUsd: 0,
    defaultFulfillmentUsd: 4.5,
    notes: "8% standard US marketplace referral fee (payment processing included).",
  },
  {
    id: "ebay",
    name: "eBay (Standard)",
    referralFeePct: 13.25,
    paymentFeePct: 0,
    fixedFeeUsd: 0.4,
    listingFeeUsd: 0,
    defaultFulfillmentUsd: 5.2,
    notes: "13.25% final value fee + $0.40 per order for most US categories.",
  },
  {
    id: "stripe",
    name: "Stripe Direct",
    referralFeePct: 0,
    paymentFeePct: 2.9,
    fixedFeeUsd: 0.3,
    listingFeeUsd: 0,
    defaultFulfillmentUsd: 0,
    notes: "2.9% + $0.30 domestic US card processing fee (digital/SaaS friendly).",
  },
  {
    id: "paypal",
    name: "PayPal Goods & Services",
    referralFeePct: 0,
    paymentFeePct: 3.49,
    fixedFeeUsd: 0.49,
    listingFeeUsd: 0,
    defaultFulfillmentUsd: 0,
    notes: "3.49% + $0.49 standard US merchant invoice/checkout fee.",
  },
];

export interface AIModelPricing {
  id: string;
  provider: string;
  name: string;
  inputPer1M: number;
  outputPer1M: number;
  tier: "Flagship" | "Balanced" | "Budget";
}

export const AI_MODELS: AIModelPricing[] = [
  { id: "gemini-2.5-flash", provider: "Google", name: "Gemini 2.5 Flash", inputPer1M: 0.15, outputPer1M: 0.6, tier: "Budget" },
  { id: "gemini-2.5-pro", provider: "Google", name: "Gemini 2.5 Pro", inputPer1M: 1.25, outputPer1M: 10.0, tier: "Flagship" },
  { id: "gpt-5-mini", provider: "OpenAI", name: "GPT-5 mini", inputPer1M: 0.25, outputPer1M: 2.0, tier: "Budget" },
  { id: "gpt-5", provider: "OpenAI", name: "GPT-5", inputPer1M: 1.25, outputPer1M: 10.0, tier: "Flagship" },
  { id: "claude-sonnet-4.5", provider: "Anthropic", name: "Claude Sonnet 4.5", inputPer1M: 3.0, outputPer1M: 15.0, tier: "Flagship" },
  { id: "claude-haiku-4.5", provider: "Anthropic", name: "Claude Haiku 4.5", inputPer1M: 1.0, outputPer1M: 5.0, tier: "Balanced" },
  { id: "deepseek-r1", provider: "DeepSeek", name: "DeepSeek R1 / V3", inputPer1M: 0.55, outputPer1M: 2.19, tier: "Budget" },
  { id: "llama-4-maverick", provider: "Meta / Groq", name: "Llama 4 Maverick", inputPer1M: 0.5, outputPer1M: 0.77, tier: "Balanced" },
];

export interface CreatorPlatform {
  id: string;
  name: string;
  baseRpmUsd: number; // per 1,000 views (US/Tier-1)
  sponsorPer1kViewsUsd: number;
  platformCutPct: number;
  unitLabel: string;
}

export const CREATOR_PLATFORMS: CreatorPlatform[] = [
  { id: "youtube-long", name: "YouTube Long-Form", baseRpmUsd: 7.5, sponsorPer1kViewsUsd: 22, platformCutPct: 45, unitLabel: "Monthly Views" },
  { id: "youtube-shorts", name: "YouTube Shorts", baseRpmUsd: 0.12, sponsorPer1kViewsUsd: 2.5, platformCutPct: 55, unitLabel: "Monthly Views" },
  { id: "tiktok", name: "TikTok Creator Rewards", baseRpmUsd: 0.75, sponsorPer1kViewsUsd: 8, platformCutPct: 0, unitLabel: "Qualified Views" },
  { id: "instagram", name: "Instagram Reels & Brand Deals", baseRpmUsd: 0.1, sponsorPer1kViewsUsd: 12, platformCutPct: 0, unitLabel: "Monthly Views" },
  { id: "substack", name: "Substack / Paid Newsletter", baseRpmUsd: 45, sponsorPer1kViewsUsd: 35, platformCutPct: 10, unitLabel: "Active Subscribers" },
];

export const CREATOR_NICHES = [
  { id: "finance", name: "Personal Finance & Investing", multiplier: 2.2 },
  { id: "tech-ai", name: "Tech, SaaS & AI Tools", multiplier: 1.8 },
  { id: "business", name: "Business & E-Commerce", multiplier: 1.65 },
  { id: "education", name: "Education & Career", multiplier: 1.25 },
  { id: "lifestyle", name: "Lifestyle, Fitness & Vlog", multiplier: 0.9 },
  { id: "gaming", name: "Gaming & Entertainment", multiplier: 0.65 },
];
