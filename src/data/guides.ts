export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface EditorialGuide {
  slug: string;
  title: string;
  description: string;
  category: string;
  regionTag: string;
  readTime: string;
  updatedAt: string;
  ctaLabel: string;
  ctaHref: string;
  keyTakeaways: string[];
  sections: GuideSection[];
}

export const EDITORIAL_GUIDES: EditorialGuide[] = [
  {
    slug: "us-1099-quarterly-tax-guide-2026",
    title: "2026 US 1099 Freelance & Quarterly Tax Guide: Brackets, Deductions & State Comparison",
    description:
      "A complete breakdown of US self-employment tax (15.3%), QBI 20% deduction, IRS Form 1040-ES quarterly deadlines, and how relocating between US states changes take-home pay.",
    category: "US Tax & Freelance",
    regionTag: "🇺🇸 United States",
    readTime: "6 min read",
    updatedAt: "December 2026",
    ctaLabel: "Open US 1099 Tax Calculator",
    ctaHref: "/tax",
    keyTakeaways: [
      "1099 contractors pay 15.3% Self-Employment Tax on 92.35% of net profit — covering both employer and employee Social Security & Medicare.",
      "You can deduct 50% of your Self-Employment tax plus up to 20% under the Qualified Business Income (QBI) deduction before calculating Federal income tax.",
      "Moving from a high-tax state like California (9.3%+) to a 0% income tax state like Texas, Florida, or Washington can save $7,000–$12,000+ per year on $100k+ net income.",
    ],
    sections: [
      {
        heading: "1. How US Self-Employment (SE) Tax Actually Works",
        paragraphs: [
          "When you work a traditional W-2 job, your employer pays half of your FICA taxes (7.65%) and withholds the other half from your paycheck. As an independent 1099 contractor, LLC owner, or sole proprietor, the IRS treats you as both employer and employee — meaning you owe the combined 15.3% Self-Employment tax.",
          "The good news is you do not pay 15.3% on gross revenue. First, subtract all ordinary and necessary business expenses (software, home office, laptop, mileage, contractor help). Next, the IRS applies the 15.3% rate only to 92.35% of your net business profit, and allows you to deduct half of the SE tax when calculating federal income tax.",
        ],
      },
      {
        heading: "2. 2026 Quarterly Estimated Tax Deadlines (Form 1040-ES)",
        paragraphs: [
          "If you expect to owe $1,000 or more in federal tax for the year, the IRS requires quarterly estimated payments. Missing these deadlines triggers underpayment penalties even if you pay in full in April.",
        ],
        table: {
          headers: ["Quarter", "Income Period", "IRS Due Date"],
          rows: [
            ["Q1", "January 1 – March 31", "April 15"],
            ["Q2", "April 1 – May 31", "June 15"],
            ["Q3", "June 1 – August 31", "September 15"],
            ["Q4", "September 1 – December 31", "January 15 (Next Year)"],
          ],
        },
      },
      {
        heading: "3. High-Impact Deductions Every 1099 Contractor Should Track",
        paragraphs: [
          "Every $1,000 in legitimate business deductions reduces both your Federal/State income tax AND your 15.3% Self-Employment tax — effectively saving $300 to $450 in cash.",
        ],
        bullets: [
          "Home Office Deduction: Deduct a percentage of rent, utilities, and internet proportional to your dedicated workspace.",
          "Health Insurance Premiums: Self-employed individuals can generally deduct 100% of qualifying medical, dental, and vision premiums.",
          "Solo 401(k) or SEP IRA: Defer substantial pre-tax income into retirement while lowering your current-year tax bracket.",
          "Software, Hardware & Education: SaaS subscriptions, cloud hosting, laptops, cameras, and industry courses.",
        ],
      },
      {
        heading: "4. State Tax Impact: California vs Texas vs Florida",
        paragraphs: [
          "Federal taxes are identical across the United States, but state income taxes create massive swings in net take-home pay. Nine states — Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington, and Wyoming — levy 0% state personal income tax on 1099 profits.",
          "Use TallyRio's side-by-side US State Comparison tool to compare your exact net take-home pay and cost-of-living index across all 50 states before negotiating remote rates or relocating.",
        ],
      },
    ],
  },
  {
    slug: "amazon-fba-vs-shopify-real-fees-2026",
    title: "Amazon FBA vs Shopify vs Etsy in 2026: True Fee Breakdown & Break-Even ROAS",
    description:
      "Compare real marketplace referral fees, payment processing charges, fulfillment costs, and break-even ad ROAS across Amazon FBA, Shopify, Etsy, and TikTok Shop.",
    category: "E-Commerce & Fees",
    regionTag: "🌎 US & Global",
    readTime: "5 min read",
    updatedAt: "December 2026",
    ctaLabel: "Open E-Commerce Profit Calculator",
    ctaHref: "/ecommerce",
    keyTakeaways: [
      "Amazon FBA charges ~15% referral fee plus fulfillment (~$4–$6/unit), but brings built-in high-intent buyer search traffic.",
      "Shopify Basic has the lowest transaction fee (2.9% + $0.30), but requires you to fund customer acquisition via Meta, Google, or TikTok ads.",
      "Knowing your Break-Even ROAS before launching paid ads is the single fastest way to prevent unprofitable ad scaling.",
    ],
    sections: [
      {
        heading: "1. Side-by-Side US Platform Fee Comparison",
        paragraphs: [
          "Many first-time sellers calculate profit as Selling Price minus Product Cost (COGS), forgetting referral fees, payment processing, pick-and-pack fulfillment, and customer acquisition cost (CPA). Here is how major US platforms compare on standard items:",
        ],
        table: {
          headers: ["Platform", "Referral / Transaction Fee", "Payment Processing", "Best For"],
          rows: [
            ["Amazon FBA", "15% (most categories)", "Included", "High-intent search volume & Prime trust"],
            ["Shopify Basic", "0% (with Shopify Payments)", "2.9% + $0.30", "Brand building, repeat buyers & email lists"],
            ["Etsy", "6.5% + $0.20 listing", "3.0% + $0.25", "Handmade, custom, digital & giftable goods"],
            ["TikTok Shop US", "8% standard referral", "Included", "Viral video discovery & creator affiliates"],
            ["eBay Standard", "13.25% + $0.40", "Included", "Collectibles, refurbished & niche parts"],
          ],
        },
      },
      {
        heading: "2. Why Break-Even ROAS Matters More Than Gross Margin",
        paragraphs: [
          "Return on Ad Spend (ROAS) tells you how many dollars in revenue you generate per $1 spent on ads. Break-Even ROAS is calculated as Selling Price divided by Pre-Ad Profit per Unit.",
          "For example, if you sell a $40 product on Shopify with $10 COGS, $5 shipping, and $1.46 payment fees, your pre-ad profit is $23.54. Your Break-Even ROAS is $40 ÷ $23.54 = 1.70x. Any ad campaign delivering above 1.70x ROAS is net profitable.",
        ],
      },
      {
        heading: "3. Reverse Pricing Strategy for Healthy 30%+ Margins",
        paragraphs: [
          "Instead of guessing a retail price and hoping fees leave room for profit, start with your target net profit per unit ($12–$20+) and work backward. TallyRio's Reverse Pricing Mode solves the exact retail price needed after platform percentage fees and fixed per-order charges.",
        ],
      },
    ],
  },
  {
    slug: "uk-self-employed-tax-national-insurance-guide",
    title: "UK Self-Employed Tax & Class 4 National Insurance Guide (2026/27 HMRC)",
    description:
      "Understand the £12,570 UK Personal Allowance, Basic/Higher/Additional HMRC income tax bands, Class 4 National Insurance (6% / 2%), and Payments on Account.",
    category: "UK Tax Guide",
    regionTag: "🇬🇧 United Kingdom",
    readTime: "5 min read",
    updatedAt: "December 2026",
    ctaLabel: "Open UK Tax Calculator (£)",
    ctaHref: "/global/uk",
    keyTakeaways: [
      "UK sole traders pay 0% Income Tax on the first £12,570 of profit (Personal Allowance), which tapers away above £100,000.",
      "Class 4 National Insurance is charged at 6% on profits between £12,570 and £50,270, and 2% on profits above £50,270.",
      "Watch out for HMRC's 'Payments on Account' in January and July — set aside 25%–35% of monthly net profit in a separate savings account.",
    ],
    sections: [
      {
        heading: "1. UK Income Tax Bands (England, Wales & Northern Ireland)",
        paragraphs: [
          "As a UK sole trader filing Self Assessment with HMRC, you pay Income Tax on your taxable trading profit (total turnover minus allowable business expenses).",
        ],
        table: {
          headers: ["Tax Band", "Taxable Profit Range", "Income Tax Rate"],
          rows: [
            ["Personal Allowance", "Up to £12,570", "0%"],
            ["Basic Rate", "£12,571 to £50,270", "20%"],
            ["Higher Rate", "£50,271 to £125,140", "40%"],
            ["Additional Rate", "Over £125,140", "45%"],
          ],
        },
      },
      {
        heading: "2. The £100,000 Personal Allowance Trap",
        paragraphs: [
          "Once your net profit exceeds £100,000, HMRC reduces your £12,570 Personal Allowance by £1 for every £2 earned above £100,000. This creates an effective 60% marginal tax band between £100,000 and £125,140. Many UK freelancers mitigate this via SIPP pension contributions or transitioning to a Limited Company.",
        ],
      },
      {
        heading: "3. Allowable Expenses for UK Sole Traders",
        paragraphs: [
          "Keeping clean digital records (especially ahead of Making Tax Digital rules) lowers your HMRC bill legally:",
        ],
        bullets: [
          "Office costs: Stationery, software subscriptions, business phone bills, and simplified flat-rate working-from-home expenses.",
          "Travel & mileage: Business train fares, client meetings, and HMRC approved mileage rates (45p per mile for the first 10,000 miles).",
          "Professional fees: Accountant fees, business insurance (PI/PL), and trade memberships.",
        ],
      },
    ],
  },
  {
    slug: "canada-quebec-freelance-tax-cpp-qpp-guide",
    title: "Canada & Québec Self-Employed Tax Guide: CRA, Revenu Québec & CPP/QPP",
    description:
      "Learn how Canadian freelancers calculate Federal CRA tax, Provincial taxes across Ontario, Québec, BC & Alberta, and self-employed CPP/QPP contributions.",
    category: "Canada Tax Guide",
    regionTag: "🇨🇦 Canada & Québec",
    readTime: "5 min read",
    updatedAt: "December 2026",
    ctaLabel: "Open Canada / Québec Tax Calculator (C$)",
    ctaHref: "/global/canada",
    keyTakeaways: [
      "Canadian self-employed workers pay both Federal (CRA) and Provincial income tax, plus double CPP/QPP contributions (~11.9% up to the annual ceiling).",
      "Once your taxable revenues exceed C$30,000 over four consecutive quarters, you must register for and collect GST/HST (and QST in Québec).",
      "Québec residents file separate Federal (CRA) and Provincial (Revenu Québec) returns and contribute to QPP (RRQ) instead of CPP.",
    ],
    sections: [
      {
        heading: "1. Federal vs Provincial Taxes Across Canada",
        paragraphs: [
          "Unlike flat-rate countries, Canada combines progressive Federal tax brackets (starting at 15% above the Basic Personal Amount) with Provincial brackets that vary significantly by province. Alberta and British Columbia generally offer lower effective rates at middle-income brackets, while Québec has higher provincial rates paired with stronger social benefits.",
        ],
      },
      {
        heading: "2. Understanding Self-Employed CPP & QPP Contributions",
        paragraphs: [
          "Traditional employees split Canada Pension Plan (CPP) or Québec Pension Plan (QPP) contributions 50/50 with their employer. Self-employed contractors pay both portions — roughly 11.9% on net pensionable earnings between C$3,500 and the annual maximum pensionable earnings ceiling. The employer half is tax-deductible on your return.",
        ],
      },
      {
        heading: "3. Smart Tax Planning for Canadian Freelancers",
        paragraphs: [
          "Use these legal CRA-compliant strategies to keep more of your freelance income:",
        ],
        bullets: [
          "RRSP Contributions: Directly reduce your taxable income in high-earning years.",
          "T2125 Statement of Business Activities: Claim home-office percentage, internet, accounting fees, software, and capital cost allowance (CCA) on laptops.",
          "GST/HST Separate Account: Never treat collected sales tax as personal income — park it in a dedicated sub-account.",
        ],
      },
    ],
  },
  {
    slug: "australia-sole-trader-stage-3-tax-super-guide",
    title: "Australia Sole Trader Tax Guide (2026–27 ATO Stage 3, Medicare Levy & Super)",
    description:
      "Breakdown of Australia's ATO Stage 3 resident tax brackets, A$18,200 tax-free threshold, 2% Medicare Levy, PAYG instalments, and voluntary Superannuation.",
    category: "Australia Tax Guide",
    regionTag: "🇦🇺 Australia",
    readTime: "5 min read",
    updatedAt: "December 2026",
    ctaLabel: "Open Australia Tax Calculator (A$)",
    ctaHref: "/global/australia",
    keyTakeaways: [
      "Under ATO Stage 3 brackets, the 30% bracket covers A$45,001 to A$135,000 — giving Australian sole traders meaningful tax relief compared to older brackets.",
      "Most Australian residents pay an additional 2% Medicare Levy on taxable income.",
      "Sole traders are not legally forced to pay themselves Superannuation, but voluntary concessional contributions (up to the annual cap) are typically taxed at just 15% inside super.",
    ],
    sections: [
      {
        heading: "1. ATO Stage 3 Resident Income Tax Brackets",
        paragraphs: [
          "Australian sole traders operating under an ABN report business profit on their individual tax return using standard resident rates:",
        ],
        table: {
          headers: ["Taxable Income (AUD)", "Marginal Tax Rate"],
          rows: [
            ["A$0 – A$18,200", "0% (Tax-Free Threshold)"],
            ["A$18,201 – A$45,000", "16%"],
            ["A$45,001 – A$135,000", "30%"],
            ["A$135,001 – A$190,000", "37%"],
            ["Over A$190,000", "45%"],
          ],
        },
      },
      {
        heading: "2. GST Registration & PAYG Instalments",
        paragraphs: [
          "If your annual ABN business turnover reaches or is expected to reach A$75,000, you must register for Goods and Services Tax (GST) and lodge Business Activity Statements (BAS), usually quarterly. After your first profitable tax year, the ATO will also enroll you in quarterly PAYG instalments.",
        ],
      },
      {
        heading: "3. Should Sole Traders Pay Themselves 11.5% Super?",
        paragraphs: [
          "While employees receive 11.5%+ Superannuation Guarantee from employers, sole traders must fund their own retirement. Contributing voluntarily and lodging a 'Notice of Intent to Claim a Tax Deduction' with your super fund lowers your marginal ATO income tax (30%–45%) down to the 15% super contributions tax.",
        ],
      },
    ],
  },
  {
    slug: "ai-api-token-pricing-roi-guide-2026",
    title: "AI API Pricing Guide (2026): Cutting LLM Costs by 70%+ with Hybrid Model Routing",
    description:
      "Compare token pricing across Gemini 2.5 Flash, GPT-4o, Claude 3.7 Sonnet, and DeepSeek V3 — and learn how SaaS teams cut monthly AI bills dramatically.",
    category: "AI & SaaS Economics",
    regionTag: "🌎 Global Tech",
    readTime: "5 min read",
    updatedAt: "December 2026",
    ctaLabel: "Open AI API Cost Calculator",
    ctaHref: "/ai-cost",
    keyTakeaways: [
      "Output tokens typically cost 4x to 8x more than input tokens — keeping structured JSON responses concise cuts bills immediately.",
      "Routing 80% of routine extraction/classification tasks to budget models (Gemini 2.5 Flash or GPT-4o mini) reduces API spend by 70%–90%.",
      "Always benchmark monthly API spend against human labor hours saved to calculate true Automation ROI.",
    ],
    sections: [
      {
        heading: "1. Why Output Tokens Drive Your Monthly AI Bill",
        paragraphs: [
          "Most founders look only at the headline 'per 1M input tokens' price when choosing an LLM. In production apps (chatbots, code generators, document summarizers), output tokens cost 4x–8x more than input tokens. A verbose system prompt or overly wordy assistant response can silently triple your monthly bill.",
        ],
      },
      {
        heading: "2. The Hybrid Model Routing Architecture",
        paragraphs: [
          "High-margin AI SaaS companies rarely send every user prompt to a single flagship model. Instead, they use a lightweight router:",
        ],
        bullets: [
          "Tier 1 (Budget — $0.15–$0.60/1M): Classification, JSON extraction, translation, tag generation, simple Q&A (Gemini 2.5 Flash, GPT-4o mini, DeepSeek V3).",
          "Tier 2 (Flagship — $1.25–$15/1M): Complex multi-step reasoning, architecture design, legal/financial synthesis (Gemini 2.5 Pro, Claude 3.7 Sonnet, GPT-4o).",
          "Prompt Caching: Cache static system prompts and long reference documents to slash repeated input token costs by up to 75%.",
        ],
      },
    ],
  },
];

export function getGuideBySlug(slug: string): EditorialGuide | undefined {
  return EDITORIAL_GUIDES.find((g) => g.slug === slug);
}
