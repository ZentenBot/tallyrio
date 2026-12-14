import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About TallyRio",
  description:
    "Learn about TallyRio, founded by Vineet Singh in 2026 to deliver fast, privacy-first US & global tax, salary, e-commerce, energy, and AI calculators.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold text-[#2c3e50]">About TallyRio</h1>
      <p className="mt-2 text-xs text-[#5a6272]">Founded in 2026 by Vineet Singh &middot; Independent Web Utility</p>

      <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#2c3e50]">
        <p>
          <strong>TallyRio.com</strong> is an independent web utility platform built by{" "}
          <strong>Vineet Singh</strong> to help US and global employees, freelancers, e-commerce sellers, homeowners,
          SaaS founders, and digital creators run transparent financial numbers without sign-up walls.
        </p>
        <p>
          Every calculator on TallyRio runs <strong>100% locally inside your web browser</strong>. Your salary, tax
          deductions, product costs, and saved scenarios never get uploaded to a TallyRio server.
        </p>

        <h2 className="pt-4 text-lg font-bold text-[#2c3e50]">Official Data Sources &amp; Verification</h2>
        <p className="text-[#5a6272]">
          Our calculation models are maintained against published public schedules, including:
        </p>
        <ul className="list-disc space-y-1 pl-5 text-[#5a6272]">
          <li>
            <strong>United States:</strong> IRS 2026 Federal tax brackets &amp; standard deductions ($16,100 Single / $32,200 Married), SSA 2026 wage cap ($184,500), and state revenue schedules.
          </li>
          <li>
            <strong>United Kingdom:</strong> HMRC 2026/27 Income Tax bands and Class 1 / Class 4 National Insurance rates.
          </li>
          <li>
            <strong>Canada:</strong> CRA Federal &amp; provincial schedules (Ontario, Québec, British Columbia, Alberta), CPP/QPP, and EI.
          </li>
          <li>
            <strong>Australia:</strong> ATO Stage 3 resident tax brackets, 2% Medicare Levy, and 12% Superannuation Guarantee.
          </li>
          <li>
            <strong>E-Commerce &amp; AI:</strong> Official platform fee tables (Amazon FBA, Shopify, Etsy, TikTok Shop, eBay, Stripe, PayPal) and published LLM API token pricing.
          </li>
        </ul>

        <h2 className="pt-4 text-lg font-bold text-[#2c3e50]">How TallyRio Stays Free</h2>
        <p className="text-[#5a6272]">
          TallyRio is completely free and currently ad-free as we grow. In the future, we may introduce non-intrusive
          display advertising or clearly disclosed partner links to cover hosting costs—never paywalls on core
          calculators.
        </p>

        <p className="pt-2 text-xs text-[#5a6272]">
          Explore our complete tool directory on{" "}
          <Link href="/what-we-offer" className="font-semibold text-[#1b809e] underline">
            What We Offer
          </Link>
          , browse answers on our{" "}
          <Link href="/faq" className="font-semibold text-[#1b809e] underline">
            2026 FAQ
          </Link>
          , email{" "}
          <a href="mailto:support@tallyrio.com" className="font-semibold text-[#1b809e] underline">
            support@tallyrio.com
          </a>{" "}
          or review our{" "}
          <Link href="/security" className="font-semibold text-[#1b809e] underline">
            Security &amp; Disclosure Policy
          </Link>.
        </p>
      </div>
    </div>
  );
}
