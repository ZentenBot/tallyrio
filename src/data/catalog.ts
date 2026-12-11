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
    label: "US Tax & Freelance",
    desc: "1099 self-employment tax, quarterly estimates & 50-state take-home pay.",
    href: "/tax",
  },
  {
    id: "ecommerce",
    label: "E-Commerce & Fees",
    desc: "Amazon FBA, Etsy, Shopify, TikTok Shop, Stripe & PayPal profit margins.",
    href: "/ecommerce",
  },
  {
    id: "green",
    label: "EV & Solar ROI",
    desc: "State-wise electric vehicle savings, solar payback period & 30% ITC.",
    href: "/green",
  },
  {
    id: "ai-cost",
    label: "AI & SaaS Cost",
    desc: "LLM API token cost comparison (OpenAI, Gemini, Claude) & AI ROI.",
    href: "/ai-cost",
  },
  {
    id: "creator",
    label: "Creator Earnings",
    desc: "YouTube, TikTok, Instagram & Newsletter RPM, sponsor rates & net tax.",
    href: "/creator",
  },
];

export const CALCULATOR_CATALOG: CalculatorCatalogItem[] = [
  {
    id: "us-salary-after-tax",
    href: "/us-salary",
    category: "tax",
    categoryLabel: "US Salary & Paycheck",
    title: "US Salary After Tax Calculator (W-2 Paycheck & 401k)",
    shortDesc:
      "Calculate exact 2026 US take-home pay (yearly, monthly, biweekly, or hourly) after Federal tax, FICA, 401(k), health insurance, bonus, and state tax across all 50 states.",
    badge: "W-2 Paycheck",
    features: ["401(k), Bonus & Health Options", "Biweekly & Hourly Paycheck", "50-State Net Pay Table"],
    keywords: ["us salary", "salary after tax", "paycheck", "w2", "take home", "401k", "hourly", "biweekly", "california", "texas"],
  },
  {
    id: "us-freelance-tax",
    href: "/tax",
    category: "tax",
    categoryLabel: "US Tax & Freelance",
    title: "US 1099 Freelance Tax & Take-Home Pay Calculator",
    shortDesc:
      "Calculate 2026 Federal income tax, 15.3% Self-Employment tax, QBI deduction, quarterly IRS payments, and compare any two US states side-by-side.",
    badge: "50 US States",
    features: ["State A vs State B Compare", "Reverse Goal Mode", "Quarterly IRS Schedule"],
    keywords: ["1099", "freelance", "tax", "self employment", "quarterly", "california", "texas", "new york", "salary", "take home"],
  },
  {
    id: "ecommerce-profit",
    href: "/ecommerce",
    category: "ecommerce",
    categoryLabel: "E-Commerce & Fees",
    title: "E-Commerce Profit & Marketplace Fee Calculator",
    shortDesc:
      "Compare net profit, ROI, and break-even ROAS across Amazon FBA, Etsy, Shopify, TikTok Shop, eBay, Stripe, and PayPal with live side-by-side platform comparison.",
    badge: "7 Platforms",
    features: ["Platform A vs B Compare", "Target Profit Reverse Mode", "Break-Even Ad ROAS"],
    keywords: ["amazon", "fba", "etsy", "shopify", "tiktok shop", "stripe", "paypal", "ebay", "fee", "margin", "profit", "dropshipping"],
  },
  {
    id: "ev-solar-roi",
    href: "/green",
    category: "green",
    categoryLabel: "EV & Solar ROI",
    title: "US EV vs Gas & Solar Panel ROI Calculator",
    shortDesc:
      "State-by-state electric vehicle 5-year savings and home solar payback calculator factoring local kWh utility rates, gas prices, peak sun hours, and 30% Federal Tax Credit.",
    badge: "30% Federal ITC",
    features: ["EV vs Gas 5-Yr TCO", "Solar 25-Yr Savings", "50-State Utility Rates"],
    keywords: ["ev", "electric vehicle", "gas", "solar", "panel", "roi", "tax credit", "itc", "electricity", "payback"],
  },
  {
    id: "ai-api-cost",
    href: "/ai-cost",
    category: "ai-cost",
    categoryLabel: "AI & SaaS Cost",
    title: "AI API Token Cost & Automation ROI Calculator",
    shortDesc:
      "Estimate monthly API bills across Gemini 2.5, GPT-4o, Claude 3.7 Sonnet, and DeepSeek V3 — plus calculate hours saved and ROI vs hiring human contractors.",
    badge: "8 AI Models",
    features: ["Multi-Model Cost Table", "Monthly & Yearly Projection", "AI vs Human ROI"],
    keywords: ["ai", "openai", "gpt", "gemini", "claude", "deepseek", "token", "api", "cost", "pricing", "saas", "llm"],
  },
  {
    id: "creator-earnings",
    href: "/creator",
    category: "creator",
    categoryLabel: "Creator Earnings",
    title: "Creator Earnings, Sponsor Rate & Net Tax Calculator",
    shortDesc:
      "Project realistic monthly & annual creator income across YouTube, Shorts, TikTok, Instagram, and Substack by niche RPM, brand sponsorships, and after-tax take-home.",
    badge: "Niche RPM",
    features: ["AdSense + Sponsorships", "6 High-CPM Niches", "Reverse Income Planner"],
    keywords: ["youtube", "tiktok", "instagram", "substack", "creator", "rpm", "cpm", "sponsor", "earnings", "money"],
  },
];
