import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { EDITORIAL_GUIDES, getGuideBySlug } from "@/data/guides";
import AdSlot from "@/components/AdSlot";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";

export function generateStaticParams() {
  return EDITORIAL_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return { title: "Guide Not Found" };

  return {
    title: guide.title,
    description: guide.description,
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.description,
    },
  };
}

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tallyrio.com";
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    author: { "@type": "Organization", name: "TallyRio Editorial Team" },
    publisher: { "@type": "Organization", name: "TallyRio", url: siteUrl },
    mainEntityOfPage: `${siteUrl}/guides/${guide.slug}`,
  };

  const related = EDITORIAL_GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 3);

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <div className="mb-3 text-xs font-medium text-slate-500">
        <Link href="/" className="hover:text-teal-700">Home</Link> /{" "}
        <Link href="/guides" className="hover:text-teal-700">Guides</Link> /{" "}
        <span className="text-slate-900">{guide.category}</span>
      </div>

      <header>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-teal-50 px-3 py-1 font-bold text-teal-800 ring-1 ring-teal-200">
            {guide.regionTag}
          </span>
          <span className="inline-flex items-center gap-1 text-slate-500">
            <Clock className="h-3.5 w-3.5" /> {guide.readTime} &middot; Updated {guide.updatedAt}
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {guide.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">{guide.description}</p>
      </header>

      {/* Key Takeaways */}
      <div className="mt-6 rounded-2xl border border-teal-200 bg-teal-50/60 p-6">
        <h2 className="text-sm font-bold uppercase tracking-wider text-teal-900">Key Takeaways</h2>
        <ul className="mt-3 space-y-2 text-sm text-slate-800">
          {guide.keyTakeaways.map((item, i) => (
            <li key={i} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Direct Calculator CTA */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-slate-900 p-5 text-white">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">Interactive Tool</p>
          <p className="mt-0.5 text-sm font-bold">Run your own numbers with live charts &amp; PDF export</p>
        </div>
        <Link
          href={guide.ctaHref}
          className="inline-flex items-center gap-1.5 rounded-xl bg-teal-500 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-teal-400 transition"
        >
          {guide.ctaLabel} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <AdSlot slotId={`guide-${guide.slug}-top`} format="in-article" />

      {/* Body Sections */}
      <div className="mt-8 space-y-8">
        {guide.sections.map((sec, idx) => (
          <section key={idx} className="space-y-3">
            <h2 className="text-xl font-extrabold text-slate-900">{sec.heading}</h2>
            {sec.paragraphs.map((p, pi) => (
              <p key={pi} className="text-sm leading-7 text-slate-700 sm:text-base">
                {p}
              </p>
            ))}

            {sec.bullets && (
              <ul className="mt-2 space-y-2 rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-700">
                {sec.bullets.map((b, bi) => (
                  <li key={bi} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            {sec.table && (
              <div className="mt-3 overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 text-slate-700">
                    <tr>
                      {sec.table.headers.map((h, hi) => (
                        <th key={hi} className="px-4 py-3 font-bold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {sec.table.rows.map((row, ri) => (
                      <tr key={ri}>
                        {row.map((cell, ci) => (
                          <td key={ci} className={`px-4 py-3 ${ci === 0 ? "font-semibold text-slate-900" : ""}`}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}
      </div>

      <AdSlot slotId={`guide-${guide.slug}-bottom`} format="horizontal" />

      {/* Related Guides */}
      <section className="mt-12 border-t border-slate-200 pt-8">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">More TallyRio Guides</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {related.map((r) => (
            <Link
              key={r.slug}
              href={`/guides/${r.slug}`}
              className="rounded-xl border border-slate-200 bg-white p-4 hover:border-teal-400 transition"
            >
              <span className="text-[11px] font-bold text-teal-700">{r.regionTag}</span>
              <h4 className="mt-1 line-clamp-2 text-sm font-bold text-slate-900">{r.title}</h4>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
