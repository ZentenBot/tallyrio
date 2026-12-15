import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "What We Offer — Free US & Global Financial, Tax, E-Commerce & AI Calculators",
  description:
    "Explore every free, 100% browser-local calculator, side-by-side comparison, 2026 tax guide, PDF/CSV export, and embeddable widget offered on TallyRio.com.",
  alternates: { canonical: "/what-we-offer" },
};

interface OfferCard {
  name: string;
  href: string;
  summary: string;
  highlights: string[];
}

interface OfferSection {
  id: string;
  category: string;
  subtitle: string;
  items: OfferCard[];
}

const OFFER_SECTIONS: OfferSection[] = [
  {
    id: "us-salary-tax",
    category: "US Salary, Paycheck & 1099 Tax Engines",
    subtitle: "Updated for 2026 IRS brackets, $16,100/$32,200 standard deductions, $184,500 Social Security cap, and all 50 states.",
    items: [
      {
        name: "US Salary After Tax Calculator",
        href: "/us-salary",
        summary: "Full W-2 paycheck breakdown across all 50 US states with federal, FICA, 401(k), bonus, and health deductions.",
        highlights: ["Annual, monthly, biweekly & hourly views", "All 50 states + DC modeled", "Live visual tax breakdown"],
      },
      {
        name: "US 1099 Freelance & LLC Tax Calculator",
        href: "/tax",
        summary: "Calculate 15.3% self-employment tax, QBI deduction, business write-offs, and quarterly IRS estimates.",
        highlights: ["State-by-state 1099 pages", "Quarterly estimated payment split", "Reverse net-income goal mode"],
      },
      {
        name: "Hourly to Salary Converter",
        href: "/hourly-to-salary",
        summary: "Convert hourly wages to annual, monthly, and weekly pay with overtime, PTO, and after-tax estimates.",
        highlights: ["Custom hours/week & weeks/year", "Overtime multiplier support", "Instant net pay estimate"],
      },
      {
        name: "401(k) & Compound Interest Calculator",
        href: "/compound-interest",
        summary: "Project long-term wealth with employer 401(k) match, inflation adjustment, and monthly compounding.",
        highlights: ["Year-by-year growth schedule", "Real vs nominal return view", "1-click CSV export"],
      },
    ],
  },
  {
    id: "global-net-pay",
    category: "Global Take-Home Pay (UK, Canada, Australia & Multilingual)",
    subtitle: "Localized 2026 tax engines with native currencies (£, C$, A$) and full English, French, and Spanish experiences.",
    items: [
      {
        name: "UK Income Tax & National Insurance (£)",
        href: "/global/uk",
        summary: "HMRC 2026/27 PAYE employee and self-employed sole trader net pay with Class 1/4 NI and London salary guides.",
        highlights: ["£12,570 allowance & £100k taper", "PAYE vs Self-Employed toggle", "Student loan & pension support"],
      },
      {
        name: "Canada & Québec Tax Calculator (C$)",
        href: "/global/canada",
        summary: "CRA federal + provincial take-home pay for Ontario, Québec (QPP/QPIP), British Columbia, and Alberta.",
        highlights: ["T4 employment & T2125 freelance", "Full French Québec edition (/fr/impot-canada)", "CPP/QPP & EI breakdowns"],
      },
      {
        name: "Australia Pay & Super Calculator (A$)",
        href: "/global/australia",
        summary: "ATO Stage 3 resident tax brackets, 2% Medicare Levy, and 12% employer Superannuation Guarantee.",
        highlights: ["PAYG & ABN contractor modes", "Sydney & major salary tiers", "Superannuation breakdown"],
      },
      {
        name: "French (FR) & Spanish (ES) Hubs",
        href: "/fr",
        summary: "Dedicated native-language calculators for French-speaking Canada/US users and Spanish-speaking US workers.",
        highlights: ["Français: /fr, /fr/impot-canada, /fr/salaire-us", "Español: /es, /es/salario-us, /es/impuestos-usa", "Zero machine-translation clutter"],
      },
    ],
  },
  {
    id: "business-tech-roi",
    category: "E-Commerce, AI API, Creator & Green Energy ROI",
    subtitle: "Built for online sellers, SaaS founders, AI developers, digital creators, and homeowners.",
    items: [
      {
        name: "E-Commerce Profit & Break-Even ROAS",
        href: "/ecommerce",
        summary: "Calculate real unit profit, net margin, and break-even ad ROAS across Amazon FBA, Shopify, Etsy, TikTok Shop & eBay.",
        highlights: ["Accurate 2026 platform & Stripe/PayPal fees", "Landed COGS, shipping & return rate", "Side-by-side channel comparison"],
      },
      {
        name: "Dropshipping & Print-on-Demand Profit Calculator",
        href: "/dropshipping",
        summary: "Model true dropshipping & Printify/Printful POD profit across US ($), UK (£ + 20% VAT), and Australia (A$ + 10% GST).",
        highlights: ["Shopify, Etsy POD, TikTok Shop, eBay & Walmart", "Return/refund buffer & 20% margin target ROAS", "Reverse target-profit pricing mode"],
      },
      {
        name: "Restaurant Delivery Commission & Deliverect ROI",
        href: "/restaurant-delivery",
        summary: "Calculate Uber Eats, DoorDash, Grubhub, Deliveroo & Just Eat fees, UK VAT / AU GST impact, Deliverect ROI & menu markup.",
        highlights: ["US ($), UK (£ + 20% VAT) & Australia (A$ + 10% GST)", "Break-even app menu markup reverse formula", "Direct ordering annual savings estimator"],
      },
      {
        name: "AI API Token Cost & SaaS Margin Calculator",
        href: "/ai-cost",
        summary: "Compare monthly LLM API bills across Gemini, GPT-4o, Claude, DeepSeek, and Llama with input/output ratios.",
        highlights: ["Per-user & 10M+ token scaling", "Prompt caching impact", "SaaS gross margin check"],
      },
      {
        name: "Creator Earnings & Sponsor Rate Estimator",
        href: "/creator",
        summary: "Estimate YouTube long-form, Shorts, TikTok, Instagram, and Substack revenue plus fair brand sponsorship pricing.",
        highlights: ["Niche & geography RPM presets", "AdSense + sponsorship combo", "Monthly & annual projections"],
      },
      {
        name: "Solar Panel 30% ITC & EV vs Gas ROI",
        href: "/green",
        summary: "Model residential solar payback period, 25-year utility savings, and 5-year EV vs gas ownership costs.",
        highlights: ["State electricity & gas inputs", "30% federal ITC modeling", "Clear breakeven timeline"],
      },
    ],
  },
  {
    id: "comparisons-guides",
    category: "2026 Side-by-Side Comparisons & Practical Guides",
    subtitle: "Pre-computed head-to-head scenarios and editorial playbooks backed by official public schedules.",
    items: [
      {
        name: "2026 Head-to-Head Comparisons",
        href: "/compare",
        summary: "Instant side-by-side pages for California vs Texas salary, New York vs Florida, W-2 vs 1099, and Amazon FBA vs Shopify.",
        highlights: ["Direct dollar-for-dollar gap", "Customizable sliders", "Shareable scenario URLs"],
      },
      {
        name: "Editorial Blog & Tax Playbooks",
        href: "/blog",
        summary: "Plain-English 2026 guides covering quarterly 1099 taxes, UK National Insurance, marketplace fees, and creator RPMs.",
        highlights: ["Zero fluff, formula-first explanations", "Linked directly to live calculators", "Updated for 2026 rules"],
      },
    ],
  },
];

const PLATFORM_PILLARS = [
  {
    title: "100% Browser-Local Privacy",
    detail: "Zero server uploads, zero sign-up walls, and zero stored personal financial inputs.",
  },
  {
    title: "1-Click PDF & CSV Export",
    detail: "Download clean summaries or spreadsheets for clients, tax prep, or job offer negotiations.",
  },
  {
    title: "Free Embeddable Widgets (?embed=1)",
    detail: "Bloggers, journalists, and newsletters can embed any TallyRio calculator via iframe for free.",
  },
  {
    title: "Official 2026 Public Schedules",
    detail: "Maintained against IRS, HMRC, CRA, Revenu Québec, ATO, and published platform fee tables.",
  },
];

export default function WhatWeOfferPage() {
  const allItems = OFFER_SECTIONS.flatMap((section) => section.items);

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "What TallyRio Offers",
    url: "https://www.tallyrio.com/what-we-offer",
    description:
      "Complete directory of free, 100% client-side US & Global salary, tax, e-commerce, AI API, creator, and green energy calculators on TallyRio.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: allItems.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: item.name,
        url: `https://www.tallyrio.com${item.href}`,
      })),
    },
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      {/* Hero */}
      <div className="border-b border-slate-200 pb-8">
        <span className="inline-block rounded-full bg-[#1b809e]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1b809e]">
          100% Free &middot; No Login Required
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#2c3e50] sm:text-4xl">
          What We Offer at TallyRio
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#5a6272] sm:text-base">
          TallyRio is a fast, privacy-first suite of interactive financial, tax, e-commerce, green energy, and AI cost
          calculators designed for US, UK, Canada, and Australia decision makers. Every tool runs locally in your
          browser with instant charts, shareable URLs, and 1-click PDF/CSV exports.
        </p>

        {/* Pillars */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PLATFORM_PILLARS.map((pillar) => (
            <div key={pillar.title} className="rounded-lg border border-slate-200 bg-white p-4">
              <h2 className="text-xs font-bold uppercase tracking-wide text-[#1b809e]">{pillar.title}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5a6272]">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Offer Sections */}
      <div className="mt-10 space-y-12">
        {OFFER_SECTIONS.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-20">
            <h2 className="text-xl font-bold text-[#2c3e50]">{section.category}</h2>
            <p className="mt-1 text-xs text-[#5a6272] sm:text-sm">{section.subtitle}</p>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {section.items.map((item) => (
                <div
                  key={item.href}
                  className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-5 transition hover:border-[#1b809e]"
                >
                  <div>
                    <Link
                      href={item.href}
                      className="text-base font-bold text-[#2c3e50] transition hover:text-[#1b809e]"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-2 text-xs leading-relaxed text-[#5a6272] sm:text-sm">{item.summary}</p>
                    <ul className="mt-3 space-y-1 text-xs text-[#5a6272]">
                      {item.highlights.map((pt) => (
                        <li key={pt} className="flex items-start gap-1.5">
                          <span className="mt-0.5 text-[#f2690d]">&#10003;</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 pt-2">
                    <Link
                      href={item.href}
                      className="inline-flex items-center text-xs font-bold text-[#1b809e] hover:text-[#f2690d]"
                    >
                      Open Calculator &rarr;
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Free Embed Banner */}
      <div className="mt-12 rounded-xl border border-slate-200 bg-[#262b32] p-6 text-slate-200 sm:p-8">
        <h2 className="text-lg font-bold text-white">Free Embeddable Calculators for Publishers &amp; Newsletters</h2>
        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-300 sm:text-sm">
          Want to embed an interactive US salary, 1099 tax, e-commerce profit, or AI API cost calculator inside your
          blog post, newsletter, or Notion guide? Just add <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#7dd3e8]">?embed=1</code> to any calculator URL inside an{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#7dd3e8]">&lt;iframe&gt;</code>.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/faq"
            className="rounded-md bg-[#1b809e] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#219bc0]"
          >
            Read 2026 FAQ
          </Link>
          <Link
            href="/contact"
            className="rounded-md border border-white/25 px-4 py-2 text-xs font-bold text-white transition hover:border-[#f2690d] hover:text-[#f2690d]"
          >
            Request a Custom Tool
          </Link>
        </div>
      </div>
    </div>
  );
}
