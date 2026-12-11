import type { Metadata } from "next";
import Link from "next/link";
import { EDITORIAL_GUIDES } from "@/data/guides";
import { ArrowRight, BookOpen, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Financial, Tax & Business Guides (US, UK, Canada, Australia)",
  description:
    "In-depth, practical guides on US 1099 taxes, Amazon FBA vs Shopify fees, UK HMRC National Insurance, Canada & Québec CRA taxes, Australia Stage 3 tax brackets, and AI API pricing.",
};

export default function GuidesIndexPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700">
          <BookOpen className="h-3.5 w-3.5" /> TallyRio Editorial Library
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Practical Tax, E-Commerce &amp; Modern Finance Guides
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          Clear, jargon-free breakdowns written to accompany our interactive US, UK, Canada, Australia, e-commerce, and AI calculators.
        </p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {EDITORIAL_GUIDES.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-400 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-teal-700">{guide.category}</span>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-medium text-slate-600">
                  {guide.regionTag}
                </span>
              </div>
              <h2 className="mt-3 text-lg font-extrabold leading-snug text-slate-900 group-hover:text-teal-700 transition">
                {guide.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{guide.description}</p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
              <span className="inline-flex items-center gap-1 text-slate-500">
                <Clock className="h-3.5 w-3.5" /> {guide.readTime}
              </span>
              <span className="inline-flex items-center gap-1 font-bold text-teal-700">
                Read Guide <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
