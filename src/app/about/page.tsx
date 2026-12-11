import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About TallyRio",
  description: "Learn about TallyRio's mission to deliver fast, privacy-first financial, tax, e-commerce, energy, and AI calculators.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold text-slate-900">About TallyRio</h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-700">
        <p>
          <strong>TallyRio.com</strong> is an independent web utility platform built to help US and global freelancers, e-commerce sellers, homeowners, SaaS founders, and digital creators make faster, more transparent financial decisions.
        </p>
        <p>
          Unlike legacy calculator websites cluttered with slow server queues, mandatory sign-ups, or outdated single-number forms, every calculator on TallyRio runs <strong>100% locally inside your web browser</strong>. Your income figures, product costs, and scenarios never leave your device.
        </p>
        <h2 className="pt-4 text-lg font-bold text-slate-900">Our Editorial &amp; Data Standards</h2>
        <p>
          We maintain our calculation models using publicly published IRS tax schedules, state department of revenue rates, official marketplace fee tables (Amazon, Etsy, Shopify, TikTok Shop, Stripe, PayPal), EIA state electricity and fuel averages, and vendor LLM API pricing sheets.
        </p>
        <p>
          TallyRio is free for all users and supported by non-intrusive display advertising and clearly disclosed partner recommendations.
        </p>
      </div>
    </div>
  );
}
