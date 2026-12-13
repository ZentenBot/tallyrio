import type { MetadataRoute } from "next";
import { US_STATES } from "@/data/usStates";
import { GLOBAL_COUNTRIES } from "@/data/globalCountries";
import { EDITORIAL_GUIDES } from "@/data/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.tallyrio.com";
  const now = new Date();

  const corePages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/us-salary`, lastModified: now, changeFrequency: "weekly", priority: 0.98 },
    { url: `${baseUrl}/tax`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/ecommerce`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/green`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/ai-cost`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/creator`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/privacy-policy`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/terms`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  ];

  const statePages: MetadataRoute.Sitemap = US_STATES.map((st) => ({
    url: `${baseUrl}/tax/${st.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: st.featured ? 0.85 : 0.75,
  }));

  const globalPages: MetadataRoute.Sitemap = GLOBAL_COUNTRIES.map((c) => ({
    url: `${baseUrl}/global/${c.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.92,
  }));

  const guidePages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/guides`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    ...EDITORIAL_GUIDES.map((g) => ({
      url: `${baseUrl}/guides/${g.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
  ];

  const frenchPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/fr`, lastModified: now, changeFrequency: "weekly", priority: 0.92 },
    { url: `${baseUrl}/fr/impot-canada`, lastModified: now, changeFrequency: "weekly", priority: 0.92 },
    { url: `${baseUrl}/fr/salaire-us`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/fr/ecommerce`, lastModified: now, changeFrequency: "weekly", priority: 0.88 },
  ];

  const spanishPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/es`, lastModified: now, changeFrequency: "weekly", priority: 0.92 },
    { url: `${baseUrl}/es/salario-us`, lastModified: now, changeFrequency: "weekly", priority: 0.92 },
    { url: `${baseUrl}/es/impuestos-usa`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/es/ecommerce`, lastModified: now, changeFrequency: "weekly", priority: 0.88 },
  ];

  return [...corePages, ...globalPages, ...frenchPages, ...spanishPages, ...guidePages, ...statePages];
}
