import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (2026 Tax, Salary, E-Commerce & AI FAQ)",
  description:
    "Clear, data-backed answers to trending 2026 questions on US W-2 & 1099 taxes, UK/Canada/Australia take-home pay, Amazon FBA & Shopify fees, AI API token pricing, creator RPMs, and TallyRio's 100% browser-local privacy.",
  alternates: { canonical: "/faq" },
};

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  links?: Array<{ href: string; label: string }>;
}

interface FaqGroup {
  id: string;
  title: string;
  badge: string;
  items: FaqItem[];
}

const FAQ_GROUPS: FaqGroup[] = [
  {
    id: "us-salary-tax",
    title: "US Salary, Paycheck & 1099 Freelance Taxes (2026)",
    badge: "Trending US",
    items: [
      {
        id: "irs-2026-deductions",
        question: "What are the 2026 IRS federal standard deductions and Social Security wage cap?",
        answer:
          "For tax year 2026, TallyRio models the standard deduction at $16,100 for Single filers and $32,200 for Married Filing Jointly, with the Social Security (OASDI) wage base cap at $184,500 (6.2% employee rate; 12.4% combined for self-employed). Medicare remains 1.45% with no wage cap, plus the 0.9% Additional Medicare Tax above $200,000 (Single) or $250,000 (Married Filing Jointly).",
        links: [
          { href: "/us-salary", label: "US Salary After Tax Calculator" },
          { href: "/tax", label: "US 1099 Freelance Tax Calculator" },
        ],
      },
      {
        id: "ca-vs-tx-100k",
        question: "How much more do you keep on a $100,000 salary in Texas or Florida vs California or New York?",
        answer:
          "Because Texas and Florida have 0% state income tax while California and New York levy progressive state (and NYC local) income taxes, a Single W-2 earner making $100,000 typically keeps roughly $5,200 to $8,500+ more per year in Texas or Florida after federal income tax, FICA, and state payroll deductions (such as California SDI). Exact savings depend on 401(k) contributions, health premiums, and filing status.",
        links: [
          { href: "/compare/california-vs-texas-salary", label: "California vs Texas Salary Comparison" },
          { href: "/compare/new-york-vs-florida-salary", label: "New York vs Florida Comparison" },
        ],
      },
      {
        id: "1099-set-aside",
        question: "How much should a 1099 freelancer set aside for taxes in 2026?",
        answer:
          "Most US 1099 contractors should reserve 25% to 35% of net business profit. Unlike W-2 employees who split FICA with an employer, 1099 earners pay 15.3% self-employment tax on 92.35% of net earnings (with half of SE tax deductible from adjusted gross income), plus federal and state income tax. Quarterly estimated payments are generally due April 15, June 15, September 15, and January 15.",
        links: [
          { href: "/tax", label: "50-State 1099 Tax Calculator" },
          { href: "/compare/w2-vs-1099-tax", label: "W-2 vs 1099 Tax Comparison" },
          { href: "/guides/us-1099-quarterly-tax-guide-2026", label: "2026 Quarterly Tax Guide" },
        ],
      },
      {
        id: "401k-fica",
        question: "Does a traditional 401(k) contribution reduce Social Security and Medicare (FICA) taxes?",
        answer:
          "No. Traditional pre-tax 401(k) contributions reduce your federal and most state taxable income, lowering your income tax bracket, but FICA taxes (6.2% Social Security up to $184,500 and 1.45% Medicare) are still calculated on your gross wages before 401(k) deferrals. Section 125 pre-tax health insurance premiums, however, are generally exempt from both income tax and FICA.",
        links: [
          { href: "/us-salary", label: "Model 401(k) Impact on Paycheck" },
          { href: "/compound-interest", label: "401(k) & Compound Interest Calculator" },
        ],
      },
    ],
  },
  {
    id: "global-tax",
    title: "UK, Canada (incl. Québec) & Australia Take-Home Pay (2026)",
    badge: "Global Tax",
    items: [
      {
        id: "uk-2026-27",
        question: "How does UK take-home pay work for PAYE employees vs self-employed freelancers in 2026/27?",
        answer:
          "Under HMRC 2026/27 rules, most UK residents receive a £12,570 Personal Allowance (tapered by £1 for every £2 earned over £100,000), followed by 20% Basic, 40% Higher (above £50,270), and 45% Additional (above £125,140) income tax bands in England, Wales, and Northern Ireland. PAYE employees pay Class 1 National Insurance (8% between £12,570 and £50,270, then 2%), while self-employed sole traders pay Class 4 National Insurance (6% between £12,570 and £50,270, then 2%).",
        links: [
          { href: "/global/uk", label: "UK Tax & Take-Home Calculator (£)" },
          { href: "/guides/uk-self-employed-tax-national-insurance-guide", label: "UK Freelancer Tax & NI Guide" },
        ],
      },
      {
        id: "canada-quebec",
        question: "Why is Québec take-home pay different from Ontario or British Columbia?",
        answer:
          "Québec administers its own provincial income tax return through Revenu Québec, operates the Québec Pension Plan (QPP) instead of federal CPP, includes QPIP (parental insurance), and applies the 16.5% federal Québec abatement. TallyRio models Ontario, Québec (with full French support), British Columbia, and Alberta side-by-side.",
        links: [
          { href: "/global/canada", label: "Canada Tax Calculator (EN)" },
          { href: "/fr/impot-canada", label: "Calculateur Impôt Québec / Canada (FR)" },
        ],
      },
      {
        id: "australia-stage-3",
        question: "What are the current Australia resident tax rates and Superannuation Guarantee?",
        answer:
          "Australia's Stage 3 resident tax schedule sets a $18,200 tax-free threshold, 16% from $18,201–$45,000, 30% from $45,001–$135,000, 37% from $135,001–$190,000, and 45% above $190,000, plus the standard 2% Medicare Levy. Employer Superannuation Guarantee is 12% on top of ordinary time earnings.",
        links: [{ href: "/global/australia", label: "Australia Pay & Super Calculator (A$)" }],
      },
    ],
  },
  {
    id: "ecommerce-ai-creator",
    title: "E-Commerce Profit, AI API Token Costs & Creator Earnings",
    badge: "Business & Tech",
    items: [
      {
        id: "ecommerce-fees",
        question: "How much do Amazon FBA, Shopify, Etsy, and TikTok Shop fees take from each sale?",
        answer:
          "Hidden marketplace fees often consume 15% to 35%+ of gross revenue before ads. Amazon FBA typically combines an 8%–15% referral fee plus size/weight fulfillment fees ($3.22–$7+ per unit). Etsy charges a $0.20 listing fee, 6.5% transaction fee, and 3% + $0.25 payment processing (plus 12%–15% Offsite Ads when triggered). Shopify avoids marketplace referral fees on your own store, keeping payment processing near 2.9% + $0.30, though you fund your own traffic (CAC/ROAS).",
        links: [
          { href: "/ecommerce", label: "E-Commerce Profit & ROAS Calculator" },
          { href: "/compare/amazon-fba-vs-shopify", label: "Amazon FBA vs Shopify Comparison" },
          { href: "/guides/amazon-fba-vs-shopify-real-fees-2026", label: "2026 Real Marketplace Fees Guide" },
        ],
      },
      {
        id: "ai-api-costs",
        question: "How much does 10 million LLM API tokens cost across Gemini, GPT-4o, Claude, and DeepSeek?",
        answer:
          "LLM API pricing varies by more than 20x depending on model tier and input-to-output token ratio (output tokens typically cost 3x–5x more than input tokens). Budget/flash models can process 10M mixed tokens for roughly $2 to $10, whereas flagship reasoning models can run $50 to $150+ for the same volume—before prompt caching discounts. Use TallyRio's AI Cost Calculator to model exact monthly spend and SaaS gross margin.",
        links: [{ href: "/ai-cost", label: "AI API Token Cost Calculator" }],
      },
      {
        id: "creator-rpm",
        question: "What are realistic 2026 YouTube, Shorts, and TikTok RPM rates per 1,000 views?",
        answer:
          "RPM depends heavily on viewer geography and niche. US/UK/CA/AU personal finance, B2B SaaS, and tech long-form YouTube videos commonly see $10–$28+ RPM, while general entertainment averages $2–$6. YouTube Shorts typically earn $0.03–$0.15 per 1,000 engaged views, and TikTok Creator Rewards averages $0.40–$1.20 per 1,000 qualified views on 1+ minute videos.",
        links: [
          { href: "/creator", label: "Creator Earnings & Sponsor Rate Calculator" },
          { href: "/guides/youtube-tiktok-creator-rpm-sponsorship-guide-2026", label: "2026 Creator RPM & Sponsorship Guide" },
        ],
      },
      {
        id: "solar-ev-roi",
        question: "How fast do residential solar panels or an EV pay back in the United States?",
        answer:
          "With typical electricity rates of $0.15–$0.35/kWh and the federal Residential Clean Energy Credit framework (30% ITC where eligible), US home solar payback commonly falls between 6 and 11 years depending on roof sun hours and net metering. Switching from a 26 MPG gas car to an EV charged at home typically saves $900–$1,600 per year in fuel and maintenance.",
        links: [{ href: "/green", label: "Solar & EV 5-Year ROI Calculator" }],
      },
    ],
  },
  {
    id: "platform-privacy",
    title: "TallyRio Privacy, Free Access & Free Embeddable Widgets",
    badge: "Platform",
    items: [
      {
        id: "privacy-local",
        question: "Does TallyRio store or upload my salary, tax, or business numbers?",
        answer:
          "Never. Every TallyRio calculator executes 100% locally inside your web browser using JavaScript. No income figures, tax inputs, or business margins are transmitted to TallyRio servers, and no account or sign-up is required.",
        links: [
          { href: "/security", label: "Security & Privacy Architecture" },
          { href: "/privacy-policy", label: "Privacy Policy" },
        ],
      },
      {
        id: "how-free",
        question: "Why is TallyRio free, and can I export PDF/CSV reports without paying?",
        answer:
          "Yes—all calculators, side-by-side comparisons, live SVG charts, shareable URLs, and 1-click PDF/CSV exports are 100% free with zero paywalls. TallyRio covers hosting through lightweight, non-intrusive display advertising or clearly disclosed partner links as traffic grows.",
        links: [
          { href: "/what-we-offer", label: "Explore Everything We Offer" },
          { href: "/about", label: "About TallyRio" },
        ],
      },
      {
        id: "embed-widget",
        question: "Can bloggers, journalists, or newsletters embed TallyRio calculators for free?",
        answer:
          "Yes. Append ?embed=1 to any TallyRio calculator URL (for example, https://www.tallyrio.com/us-salary?embed=1 or https://www.tallyrio.com/ai-cost?embed=1) inside a standard HTML iframe to get a clean, chrome-free interactive calculator widget for your article or Notion/Substack guide.",
        links: [
          { href: "/what-we-offer", label: "View Embeddable Calculators" },
          { href: "/contact", label: "Request a Custom Calculator" },
        ],
      },
    ],
  },
];

export default function FaqPage() {
  const allFaqs = FAQ_GROUPS.flatMap((group) => group.items);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero Header */}
      <div className="border-b border-slate-200 pb-8">
        <span className="inline-block rounded-full bg-[#1b809e]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1b809e]">
          Updated for 2026 Schedules
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#2c3e50] sm:text-4xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5a6272] sm:text-base">
          Data-backed answers to the most searched 2026 questions on US W-2 &amp; 1099 taxes, UK/Canada/Australia
          take-home pay, e-commerce margins, AI API token pricing, creator RPMs, and how TallyRio keeps your financial
          numbers 100% private.
        </p>

        {/* Quick Jump Links */}
        <div className="mt-5 flex flex-wrap gap-2">
          {FAQ_GROUPS.map((group) => (
            <a
              key={group.id}
              href={`#${group.id}`}
              className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#2c3e50] transition hover:border-[#1b809e] hover:text-[#1b809e]"
            >
              {group.badge}
            </a>
          ))}
        </div>
      </div>

      {/* FAQ Sections */}
      <div className="mt-10 space-y-12">
        {FAQ_GROUPS.map((group) => (
          <section key={group.id} id={group.id} className="scroll-mt-20">
            <div className="flex items-center gap-2.5">
              <span className="rounded bg-[#f2690d]/10 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#f2690d]">
                {group.badge}
              </span>
              <h2 className="text-xl font-bold text-[#2c3e50]">{group.title}</h2>
            </div>

            <div className="mt-4 space-y-4">
              {group.items.map((item) => (
                <article
                  key={item.id}
                  id={item.id}
                  className="rounded-lg border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <h3 className="text-base font-bold text-[#2c3e50]">{item.question}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5a6272]">{item.answer}</p>
                  {item.links && item.links.length > 0 && (
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {item.links.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="inline-flex items-center rounded bg-slate-50 px-2.5 py-1 text-xs font-semibold text-[#1b809e] ring-1 ring-slate-200 transition hover:bg-[#1b809e] hover:text-white"
                        >
                          {link.label} &rarr;
                        </Link>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="mt-12 rounded-xl border border-[#1b809e]/25 bg-[#1b809e]/5 p-6 sm:flex sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#2c3e50]">Still have a question or want a new calculator?</h2>
          <p className="mt-1 text-xs text-[#5a6272]">
            Explore our complete tool suite or message us directly—we ship user-requested calculators regularly.
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2.5 sm:mt-0">
          <Link
            href="/what-we-offer"
            className="rounded-md bg-[#1b809e] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#156a84]"
          >
            See What We Offer
          </Link>
          <Link
            href="/contact"
            className="rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#2c3e50] transition hover:border-[#f2690d] hover:text-[#f2690d]"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
