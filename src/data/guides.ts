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
        heading: "3. Should Sole Traders Pay Themselves 12% Super?",
        paragraphs: [
          "While employees receive the 12% Superannuation Guarantee (effective from 1 July 2025) from employers, sole traders must fund their own retirement. Contributing voluntarily and lodging a 'Notice of Intent to Claim a Tax Deduction' with your super fund lowers your marginal ATO income tax (30%–45%) down to the 15% super contributions tax.",
        ],
      },
    ],
  },
  {
    slug: "ai-api-token-pricing-roi-guide-2026",
    title: "AI API Pricing Guide (2026): Cutting LLM Costs by 70%+ with Hybrid Model Routing",
    description:
      "Compare token pricing across Gemini 2.5 Flash, GPT-5, Claude Sonnet 4.5, and DeepSeek R1 — and learn how SaaS teams cut monthly AI bills dramatically.",
    category: "AI & SaaS Economics",
    regionTag: "🌎 Global Tech",
    readTime: "5 min read",
    updatedAt: "December 2026",
    ctaLabel: "Open AI API Cost Calculator",
    ctaHref: "/ai-cost",
    keyTakeaways: [
      "Output tokens typically cost 4x to 8x more than input tokens — keeping structured JSON responses concise cuts bills immediately.",
      "Routing 80% of routine extraction/classification tasks to budget models (Gemini 2.5 Flash or GPT-5 mini) reduces API spend by 70%–90%.",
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
          "Tier 1 (Budget — $0.15–$0.60/1M): Classification, JSON extraction, translation, tag generation, simple Q&A (Gemini 2.5 Flash, GPT-5 mini, DeepSeek R1).",
          "Tier 2 (Flagship — $1.25–$15/1M): Complex multi-step reasoning, architecture design, legal/financial synthesis (Gemini 2.5 Pro, Claude Sonnet 4.5, GPT-5).",
          "Prompt Caching: Cache static system prompts and long reference documents to slash repeated input token costs by up to 75%.",
        ],
      },
    ],
  },
  {
    slug: "us-w2-salary-401k-paycheck-guide-2026",
    title: "2026 US W-2 Paycheck & 401(k) Tax Guide: Maximize Your Take-Home Salary",
    description:
      "Learn how pre-tax 401(k) contributions, HSA/health deductions, FICA limits, and state income taxes shape your real biweekly US paycheck.",
    category: "US Salary & Paycheck",
    regionTag: "🇺🇸 United States",
    readTime: "6 min read",
    updatedAt: "December 2026",
    ctaLabel: "Open US Salary Calculator",
    ctaHref: "/us-salary",
    keyTakeaways: [
      "Traditional 401(k) contributions reduce your Federal and State taxable income dollar-for-dollar up to $24,500/year (2026 limit).",
      "W-2 employees pay 6.2% Social Security tax only up to the 2026 annual wage cap ($184,500), after which every extra paycheck jumps by 6.2%.",
      "Pre-tax Section 125 health insurance and HSA deductions save you both Federal/State income tax AND 7.65% FICA tax.",
    ],
    sections: [
      {
        heading: "1. What Comes Out of a Standard US W-2 Paycheck?",
        paragraphs: [
          "Many salaried workers are surprised when a $100,000 job offer turns into ~$5,800–$6,400 per month in take-home cash. Every W-2 paycheck has four core deduction layers: Pre-Tax Benefits (401k, Medical, HSA), Federal Income Tax Withholding, FICA Taxes (6.2% Social Security + 1.45% Medicare), and State/Local Income Tax.",
        ],
      },
      {
        heading: "2. How 401(k) & HSA Contributions Lower Your Tax Bracket",
        paragraphs: [
          "If you are in the 22% Federal bracket plus a 6% state bracket, contributing $10,000 into a Traditional 401(k) saves roughly $2,800 in taxes immediately — meaning your net paycheck only drops by ~$7,200 while $10,000 compounds for retirement (plus any employer match).",
        ],
        bullets: [
          "Always contribute at least enough to capture 100% of your employer's 401(k) match (instant 100% return).",
          "Pair a High-Deductible Health Plan with an HSA for triple-tax-advantaged medical savings.",
          "Check your W-4 withholding whenever you receive a large bonus or switch to a no-income-tax state.",
        ],
      },
    ],
  },
  {
    slug: "us-solar-panel-roi-30-percent-itc-guide",
    title: "US Home Solar Panel ROI & 30% Federal Tax Credit (ITC) Guide (2026)",
    description:
      "Calculate real solar payback periods across US states using utility kWh rates, peak sun hours, state solar incentives, and the 30% Federal ITC.",
    category: "EV & Solar ROI",
    regionTag: "🇺🇸 United States",
    readTime: "5 min read",
    updatedAt: "December 2026",
    ctaLabel: "Open Solar ROI Calculator",
    ctaHref: "/green",
    keyTakeaways: [
      "The 30% Federal Residential Clean Energy Credit reduces a $20,000 solar installation to $14,000 before state rebates.",
      "Homeowners in high-electricity states (California, Hawaii, Massachusetts, Connecticut, New York) typically hit payback in 4.5–6.5 years.",
      "Cash purchases generate the highest 25-year ROI, while high-dealer-fee solar loans can double your break-even timeline.",
    ],
    sections: [
      {
        heading: "1. Why Utility Rates Matter More Than Sunshine",
        paragraphs: [
          "A common myth is that solar only makes sense in Arizona or Texas. In reality, states with moderate sunshine but high utility rates (like New York at 23¢+/kWh or Massachusetts at 29¢+/kWh) often achieve faster solar payback than sunny states with cheap 11¢/kWh grid power.",
        ],
      },
      {
        heading: "2. Watch Out for Dealer Fees on Low-APR Solar Loans",
        paragraphs: [
          "When comparing solar quotes, always ask for the 'Cash Price per Watt' ($2.50–$3.10/W is competitive in most US markets). Many 3.99% solar loans hide a 20%–30% dealer fee inside the principal balance, which wipes out your 30% Federal tax credit.",
        ],
      },
    ],
  },
  {
    slug: "ev-vs-gas-5-year-cost-comparison-us",
    title: "EV vs Gas Cars in 2026: True 5-Year Cost of Ownership by US State",
    description:
      "Compare home EV charging vs gasoline fuel costs, maintenance savings, and break-even mileage across all 50 US states.",
    category: "EV & Solar ROI",
    regionTag: "🇺🇸 United States",
    readTime: "5 min read",
    updatedAt: "December 2026",
    ctaLabel: "Open EV vs Gas Calculator",
    ctaHref: "/green",
    keyTakeaways: [
      "Charging an EV at home costs roughly $0.04–$0.09 per mile in most US states compared to $0.12–$0.18 per mile for a 28 MPG gas car.",
      "Drivers commuting 12,000–18,000+ miles per year recover a $4,500 EV upfront price premium in under 3 years.",
      "EVs eliminate oil changes, spark plugs, belts, and reduce brake pad wear through regenerative braking.",
    ],
    sections: [
      {
        heading: "1. Home Level-2 Charging vs Public Fast Charging",
        paragraphs: [
          "The biggest factor in EV economics is home charging. Charging overnight on residential off-peak utility rates ($0.10–$0.18/kWh) makes EVs dramatically cheaper than gas. Relying exclusively on public DC fast chargers ($0.45–$0.60/kWh) narrows the fuel savings substantially.",
        ],
      },
      {
        heading: "2. Best US States for EV Savings",
        paragraphs: [
          "States with low electricity rates and high gas prices — such as Washington (11.8¢/kWh vs $4.35/gal gas), Oregon, Nevada, and Idaho — deliver the largest 5-year EV total cost of ownership advantage.",
        ],
      },
    ],
  },
  {
    slug: "youtube-tiktok-creator-rpm-sponsorship-guide-2026",
    title: "Creator Monetization Guide (2026): Real YouTube RPM, Brand Sponsorship Pricing & Taxes",
    description:
      "See real Tier-1 YouTube, Shorts, TikTok, and Substack RPM ranges by niche, how to price brand integrations, and how much tax creators must reserve.",
    category: "Creator Earnings",
    regionTag: "🌎 US & Global",
    readTime: "6 min read",
    updatedAt: "December 2026",
    ctaLabel: "Open Creator Earnings Calculator",
    ctaHref: "/creator",
    keyTakeaways: [
      "Finance, B2B SaaS, and Tech YouTube channels earn $12–$25+ RPM in Tier-1 countries, while Gaming/Entertainment averages $2–$5 RPM.",
      "Dedicated brand sponsorships typically generate 2x–4x more revenue than AdSense alone for channels with targeted audiences.",
      "Creator income is treated as self-employment income — always reserve 25%–35% for quarterly taxes and deduct gear, editors, and software.",
    ],
    sections: [
      {
        heading: "1. Tier-1 RPM Benchmarks by Content Niche",
        paragraphs: [
          "RPM (Revenue Per Mille) measures what you actually keep per 1,000 views after YouTube's 45% cut. Audience geography and niche advertiser demand drive 90% of RPM differences:",
        ],
        table: {
          headers: ["Content Niche", "Typical US/UK/CA Long-Form RPM", "Sponsor Rate / 1k Avg Views"],
          rows: [
            ["Personal Finance & Investing", "$14 – $28", "$35 – $55"],
            ["Tech, AI & B2B SaaS", "$10 – $20", "$30 – $45"],
            ["Business & E-Commerce", "$9 – $18", "$25 – $40"],
            ["Education & Career", "$6 – $12", "$18 – $28"],
            ["Gaming & Entertainment", "$2 – $5", "$8 – $15"],
          ],
        },
      },
      {
        heading: "2. Pricing Brand Deals Without Undercharging",
        paragraphs: [
          "Never quote a flat fee based solely on subscriber count. Brands pay for consistent 30-day average views and audience buying power. A 25,000-subscriber finance channel averaging 15,000 views per video can routinely command $500–$850 per 60-second mid-roll integration.",
        ],
      },
    ],
  },
  {
    slug: "etsy-vs-tiktok-shop-vs-ebay-seller-fees-2026",
    title: "Etsy vs TikTok Shop vs eBay in 2026: Complete Seller Fee & Margin Comparison",
    description:
      "Compare exact US marketplace referral fees, payment charges, listing fees, and net margin per order across Etsy, TikTok Shop, and eBay.",
    category: "E-Commerce & Fees",
    regionTag: "🇺🇸 United States",
    readTime: "5 min read",
    updatedAt: "December 2026",
    ctaLabel: "Open E-Commerce Fee Calculator",
    ctaHref: "/ecommerce",
    keyTakeaways: [
      "TikTok Shop's 8% US referral fee is lower than eBay (13.25%) and Amazon (15%), though creator affiliate commissions (10%–20%) must be factored into your CPA.",
      "Etsy combines a 6.5% transaction fee, 3% + $0.25 Etsy Payments fee, and $0.20 listing fee — roughly ~10.5%–11.5% on a $35 order.",
      "Always calculate net profit after shipping, packaging, returns, and ad spend before launching a SKU.",
    ],
    sections: [
      {
        heading: "1. Hidden Fees That Shrink Seller Margins",
        paragraphs: [
          "Beyond headline referral percentages, watch out for Offsite Ads fees on Etsy (12%–15% when an order comes from Etsy's external ads), Promoted Listings on eBay, and sample seeding costs on TikTok Shop.",
        ],
      },
      {
        heading: "2. Which Channel Wins for Your Product Price Point?",
        paragraphs: [
          "Under $20 items suffer heavily from fixed per-order fees ($0.30–$0.49) and shipping costs. Bundling products into $35–$65 kits instantly boosts your net profit margin by 8%–14% across Etsy, TikTok Shop, and Shopify.",
        ],
      },
    ],
  },
  {
    slug: "freelance-tax-comparison-us-uk-canada-australia",
    title: "Freelance Tax Comparison: US vs UK vs Canada vs Australia (Where Do You Keep Most?)",
    description:
      "Side-by-side comparison of effective freelance tax rates, social security/NI/CPP/Super rules, and net take-home pay across the US, UK, Canada, and Australia.",
    category: "Global Tax Comparison",
    regionTag: "🌎 US · UK · CA · AU",
    readTime: "6 min read",
    updatedAt: "December 2026",
    ctaLabel: "Compare US / UK / CA / AU Taxes",
    ctaHref: "/global/canada",
    keyTakeaways: [
      "At $100,000 USD equivalent net profit, 0%-tax US states (Texas, Florida, Washington) typically yield the highest immediate cash take-home, though healthcare must be funded privately.",
      "The UK, Canada, and Australia include universal public healthcare within their tax/NI/Medicare systems, offsetting slightly higher effective marginal rates.",
      "Incorporating (US S-Corp, UK Ltd Company, Canadian CCPC) often becomes tax-efficient once annual net profit crosses $100,000+.",
    ],
    sections: [
      {
        heading: "1. Key Structural Differences Across Tier-1 Countries",
        paragraphs: [
          "Remote consultants and digital nomads frequently compare net pay across the four largest English-speaking markets. Each country structures self-employed social contributions differently:",
        ],
        table: {
          headers: ["Country", "Core Self-Employed Tax Form", "Social / Pension Contribution", "Public Healthcare"],
          rows: [
            ["🇺🇸 United States", "1099-NEC + Schedule C", "15.3% SE Tax (SS + Medicare)", "Private / ACA"],
            ["🇬🇧 United Kingdom", "HMRC Self Assessment (SA100)", "Class 4 NI (6% / 2%)", "NHS Included"],
            ["🇨🇦 Canada", "T4A + T2125 (CRA / RQ)", "Double CPP / QPP (~11.9%)", "Provincial Included"],
            ["🇦🇺 Australia", "ABN Individual Return (ATO)", "Optional 12% Super", "Medicare (2% Levy)"],
          ],
        },
      },
    ],
  },
  {
    slug: "uber-eats-doordash-deliveroo-restaurant-commission-guide-2026",
    title: "2026 Restaurant Delivery App Fees: Uber Eats, DoorDash, SkipTheDishes, Deliveroo & Deliverect Explained",
    description:
      "How much do Uber Eats, DoorDash, SkipTheDishes, Deliveroo, and Just Eat actually charge restaurants in 2026 across the US, UK, Canada & Australia — plus menu markup math and Deliverect ROI.",
    category: "Restaurant & Delivery",
    regionTag: "🌎 US · UK · CA · AU",
    readTime: "6 min read",
    updatedAt: "December 2026",
    ctaLabel: "Open Restaurant Delivery Fee Calculator",
    ctaHref: "/restaurant-delivery",
    keyTakeaways: [
      "Standard third-party courier delivery sits at 25%–30% across Uber Eats, DoorDash, SkipTheDishes, Deliveroo, and Just Eat — before in-app promos, packaging, and regional tax on commissions.",
      "In the UK (+20% VAT), Canada (+5% GST to 14.975% QST/HST, with Nova Scotia at 14% HST and BC capped at 20% commission), and Australia (+10% GST), cash-flow deductions exceed the headline rate.",
      "Deliverect is POS middleware (flat ~$70–$200+/mo/site, 0% extra commission) that pays for itself by eliminating manual tablet-to-POS re-keying labor and order errors.",
    ],
    sections: [
      {
        heading: "1. 2026 Delivery App Commission Rates Across US, UK, Canada & Australia",
        paragraphs: [
          "Headline commission rates tell only half the story. Depending on your country and province, local fee caps (like British Columbia's permanent 20% delivery cap or NYC/SF local caps) and VAT/GST/HST on platform invoices change your true payout per order:",
        ],
        table: {
          headers: ["Region", "Major Delivery Apps", "Platform Delivery Tier", "Tax / Local Rule (2026)"],
          rows: [
            ["🇺🇸 United States", "DoorDash, Uber Eats, Grubhub", "15% – 30% (Basic/Lite to Premier)", "No VAT/GST; 15%–20% caps in select cities"],
            ["🇬🇧 United Kingdom", "Uber Eats UK, Deliveroo, Just Eat", "25% – 35% + 20% VAT", "20% UK VAT added to commission invoice"],
            ["🇨🇦 Canada", "SkipTheDishes, Uber Eats, DoorDash", "15% – 30% + GST/HST", "ON 13%, BC 5% (20% cap), QC 14.975%, NS 14%"],
            ["🇦🇺 Australia", "Uber Eats AU, DoorDash AU", "30% (+10% GST on Uber Eats)", "Menulog exited late 2025; self-delivery 15%–16%"],
          ],
        },
      },
      {
        heading: "2. The Break-Even Menu Markup Formula (Why +30% Is Not Enough)",
        paragraphs: [
          "A common mistake among restaurant owners is raising delivery menu prices by 30% to offset a 30% commission. Because Uber Eats and DoorDash calculate their 30% cut on the higher listed price, a 30% markup still loses money on every ticket.",
          "To keep the exact same net payout as an in-store order, divide your target in-store price (plus packaging) by (1 minus your effective commission and ad rate). For a 30% commission with no extra ads, $20 / (1 − 0.30) = $28.57 — a 42.9% markup.",
        ],
      },
      {
        heading: "3. Deliverect Middleware vs Direct Ordering Savings",
        paragraphs: [
          "Deliverect does not reduce Uber Eats or DoorDash commissions — it charges a flat monthly per-location software fee to push all aggregator orders straight into your POS/KDS. If it saves 6 hours/week of manual order re-entry at $18/hr (~$468/mo), a $129/mo subscription nets +$339/mo in labor efficiency.",
          "Meanwhile, converting just 35% of repeat delivery app customers to your own direct checkout (~2.9% + $0.30 card fee) via bag inserts and loyalty offers commonly saves $25,000–$35,000+ per year on 600 monthly orders.",
        ],
      },
    ],
  },
  {
    slug: "shopify-etsy-dropshipping-profit-roas-guide-2026",
    title: "2026 Dropshipping & Print-on-Demand Profit Guide: True Margins, Break-Even ROAS, UK VAT & Canada HST",
    description:
      "How to calculate real dropshipping and Printify/Printful POD profit margins in 2026 after supplier shipping, Meta/TikTok ad CPA, 5% refund buffers, Etsy Offsite Ads, UK VAT, Canada GST/HST & Australia GST.",
    category: "Dropshipping & POD",
    regionTag: "🌎 US · UK · CA · AU",
    readTime: "6 min read",
    updatedAt: "December 2026",
    ctaLabel: "Open Dropshipping & POD Calculator",
    ctaHref: "/dropshipping",
    keyTakeaways: [
      "Never price a dropshipping product on 'Retail minus COGS' alone — supplier shipping, payment fees, 5%–8% return/refund reserves, and paid ad CPA determine real profit.",
      "Always know both your Break-Even ROAS (Retail / Profit Before Ads) and your 20%-Margin Target ROAS before scaling Meta or TikTok ad sets.",
      "In the UK (20% VAT), Australia (10% GST), and Canadian provinces (5% GST to 14.975% QST), tax-inclusive retail pricing cuts deeply into margins if not modeled upfront.",
    ],
    sections: [
      {
        heading: "1. Real Dropshipping & POD Fee Comparison (2026)",
        paragraphs: [
          "Choosing between Shopify Dropshipping (AliExpress/CJ/Zendrop), Etsy Print-on-Demand (Printify/Printful), TikTok Shop, eBay, and Walmart comes down to trading marketplace fees against paid customer acquisition cost (CPA):",
        ],
        table: {
          headers: ["Channel / Model", "Base Platform & Payment Fees", "Hidden Margin Trap to Model"],
          rows: [
            ["Shopify Dropshipping", "2.9% + $0.30 US (2.0% UK / 1.75% AU)", "Meta/TikTok Ad CPA + $39–$100/mo apps"],
            ["Etsy POD (Printify/Printful)", "6.5% + 3%–4% Payments + $0.20 listing", "12%–15% Etsy Offsite Ads fee on attributed sales"],
            ["TikTok Shop Dropshipping", "8% US / ~9% UK referral", "10%–20% creator affiliate commissions"],
            ["eBay / Walmart Marketplace", "13.25% eBay / 15% Walmart", "Promoted listings & return shipping losses"],
          ],
        },
      },
      {
        heading: "2. Why UK VAT, Canada GST/HST & Australia GST Catch Sellers Off Guard",
        paragraphs: [
          "In the United States, sales tax is added on top at checkout. In the UK (20% VAT) and Australia (10% GST), advertised prices are tax-inclusive — meaning 1/6th (£6.67 on a £40 item) or 1/11th (A$4.00 on a A$44 item) is remitted directly to HMRC or the ATO before you pay Printify, Shopify, or Meta Ads.",
          "In Canada, provincial rates vary from 5% GST in Alberta and British Columbia to 13% HST in Ontario, 14% HST in Nova Scotia (2025/26 rate), and 14.975% GST+QST in Québec.",
        ],
      },
      {
        heading: "3. Using Break-Even ROAS & Reverse Pricing to Scale Safely",
        paragraphs: [
          "If your product sells for $39.99 and leaves $23.53 after COGS, shipping, fees, and a 5% refund buffer, your Break-Even ROAS is $39.99 / $23.53 = 1.70x. Any ad set performing above 1.70x is cash-flow positive, and hitting ~2.57x delivers a healthy 20% net profit margin.",
        ],
      },
    ],
  },
];

export function getGuideBySlug(slug: string): EditorialGuide | undefined {
  return EDITORIAL_GUIDES.find((g) => g.slug === slug);
}
