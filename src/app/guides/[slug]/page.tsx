import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EDITORIAL_GUIDES, getGuideBySlug } from "@/data/guides";
import GuideArticleView from "@/components/GuideArticleView";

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

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.tallyrio.com";
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    author: { "@type": "Organization", name: "TallyRio Editorial Team" },
    publisher: { "@type": "Organization", name: "TallyRio", url: siteUrl },
    mainEntityOfPage: `${siteUrl}/guides/${guide.slug}`,
  };

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <GuideArticleView guide={guide} />
    </article>
  );
}
