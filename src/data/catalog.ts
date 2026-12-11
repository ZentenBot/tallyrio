export type CategoryId = "tax" | "ecommerce" | "green" | "ai-cost" | "creator";

export interface CalculatorCatalogItem {
  id: string;
  href: string;
  category: CategoryId;
  categoryLabel: string;
  title: string;
  shortDesc: string;
  badge: string;
  features: string[];
  keywords: string[];
}

export const CATEGORIES: { id: CategoryId; label: string; desc: string; href: string }[] = [
  {
    id: "tax",
    label: "US Tax & Salary",
    desc: "W-2 salary, 1099 freelance & business take-home pay across 50 states.",
    href: "/tax",
  },
  {
    id: "ecommerce",
    label: "E-Commerce",
    desc: "Amazon FBA, Etsy, Shopify, TikTok Shop, Stripe & PayPal profit margins.",
    href: "/ecommerce",
  },
  {
    id: "green",
    label: "EV & Solar",
    desc: "Electric vehicle savings, solar payback & 30% Federal Tax Credit.",
    href: "/green",
  },
  {
    id: "ai-cost",
    label: "AI Cost",
    desc: "OpenAI, Gemini, Claude API token pricing & automation ROI.",
    href: "/ai-cost",
  },
  {
    id: "creator",
    label: "Creators",
    desc: "YouTube, TikTok, Instagram & Substack income & sponsor rates.",
    href: "/creator",
  },
];

export const CALCULATOR_CATALOG: CalculatorCatalogItem[] = [
  {
    id: "us-salary-after-tax",
    href: "/us-salary",
    category: "tax",
    categoryLabel: "US Salary",
    title: "US Salary & Net Pay",
    shortDesc: "Check your take-home paycheck across all 50 US states after Federal, State, FICA & 401(k).",
    badge: "W-2 Paycheck",
    features: ["Monthly, Biweekly & Hourly", "401(k), Bonus & Health", "50-State Comparison"],
    keywords: ["us salary", "salary after tax", "paycheck", "w2", "take home", "401k", "hourly", "biweekly", "california", "texas"],
  },
  {
    id: "us-freelance-tax",
    href: "/tax",
    category: "tax",
    categoryLabel: "US Tax",
    title: "US 1099 & Business Tax",
    shortDesc: "Calculate self-employment tax, quarterly IRS payments & state-by-state savings.",
    badge: "50 US States",
    features: ["W-2, 1099 & LLC Modes", "Reverse Goal Mode", "Quarterly IRS Schedule"],
    keywords: ["1099", "freelance", "tax", "self employment", "quarterly", "california", "texas", "new york", "salary", "take home", "llc"],
  },
  {
    id: "ecommerce-profit",
    href: "/ecommerce",
    category: "ecommerce",
    categoryLabel: "E-Commerce",
    title: "E-Commerce Profit & Fees",
    shortDesc: "Compare net profit, margins & break-even ROAS on Amazon FBA, Etsy, Shopify & TikTok.",
    badge: "7 Platforms",
    features: ["Platform A vs B Compare", "Reverse Pricing Mode", "Break-Even Ad ROAS"],
    keywords: ["amazon", "fba", "etsy", "shopify", "tiktok shop", "stripe", "paypal", "ebay", "fee", "margin", "profit", "dropshipping"],
  },
  {
    id: "ev-solar-roi",
    href: "/green",
    category: "green",
    categoryLabel: "EV & Solar",
    title: "EV & Solar ROI",
    shortDesc: "Estimate 5-year EV vs gas savings and home solar payback with 30% Federal ITC.",
    badge: "30% Federal ITC",
    features: ["EV vs Gas 5-Yr TCO", "Solar 25-Yr Savings", "50-State Utility Rates"],
    keywords: ["ev", "electric vehicle", "gas", "solar", "panel", "roi", "tax credit", "itc", "electricity", "payback"],
  },
  {
    id: "ai-api-cost",
    href: "/ai-cost",
    category: "ai-cost",
    categoryLabel: "AI Cost",
    title: "AI API Cost & ROI",
    shortDesc: "Compare monthly token bills across Gemini, GPT-4o, Claude & DeepSeek.",
    badge: "8 AI Models",
    features: ["Multi-Model Cost Table", "Monthly & Yearly Bill", "AI vs Human ROI"],
    keywords: ["ai", "openai", "gpt", "gemini", "claude", "deepseek", "token", "api", "cost", "pricing", "saas", "llm"],
  },
  {
    id: "creator-earnings",
    href: "/creator",
    category: "creator",
    categoryLabel: "Creators",
    title: "Creator Earnings",
    shortDesc: "Estimate YouTube, TikTok, Instagram & Substack payouts, sponsor rates & net tax.",
    badge: "Niche RPM",
    features: ["AdSense + Sponsorships", "6 High-CPM Niches", "Reverse Income Planner"],
    keywords: ["youtube", "tiktok", "instagram", "substack", "creator", "rpm", "cpm", "sponsor", "earnings", "money"],
  },
];
