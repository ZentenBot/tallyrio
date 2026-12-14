import Link from "next/link";

const POPULAR_CALCULATORS = [
  { href: "/us-salary", label: "US Salary After Tax Calculator" },
  { href: "/tax", label: "US 1099 Freelance Tax Calculator" },
  { href: "/ecommerce", label: "E-Commerce Profit & Fee Calculator" },
  { href: "/ai-cost", label: "AI API Token Cost Calculator" },
  { href: "/creator", label: "Creator Earnings Calculator" },
  { href: "/compound-interest", label: "Compound Interest Calculator" },
];

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
        404 — Page Not Found
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-3 max-w-xl text-base text-slate-600">
        The link may be outdated or mistyped. Jump straight into one of our free
        browser-based calculators below, or head back to the homepage.
      </p>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
        >
          Go to Homepage
        </Link>
        <Link
          href="/what-we-offer"
          className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          What We Offer
        </Link>
        <Link
          href="/faq"
          className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          2026 FAQ
        </Link>
        <Link
          href="/contact"
          className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          Contact Support
        </Link>
      </div>

      <div className="mt-10 w-full border-t border-slate-200 pt-8">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
          Popular Calculators
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {POPULAR_CALCULATORS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-left text-sm font-medium text-slate-800 transition hover:border-blue-400 hover:text-blue-700"
            >
              {item.label} &rarr;
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
