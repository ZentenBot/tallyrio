import type { MetadataRoute } from "next";
import { US_STATES } from "@/data/usStates";
import { GLOBAL_COUNTRIES } from "@/data/globalCountries";
import { EDITORIAL_GUIDES } from "@/data/guides";
import {
  getAllUsSalarySlugs,
  SYDNEY_SALARY_TIERS,
  BC_SALARY_TIERS,
  ONTARIO_SALARY_TIERS,
  LONDON_SALARY_TIERS,
} from "@/data/salaryPages";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.tallyrio.com";
  const now = new Date();

  const corePages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/us-salary`, lastModified: now, changeFrequency: "weekly", priority: 0.98 },
    { url: `${baseUrl}/hourly-to-salary`, lastModified: now, changeFrequency: "weekly", priority: 0.96 },
    { url: `${baseUrl}/compound-interest`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/tax`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/ecommerce`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/dropshipping`, lastModified: now, changeFrequency: "weekly", priority: 0.94 },
    { url: `${baseUrl}/restaurant-delivery`, lastModified: now, changeFrequency: "weekly", priority: 0.94 },
    { url: `${baseUrl}/green`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/ai-cost`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/creator`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/what-we-offer`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/faq`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/privacy-policy`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/terms`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/security`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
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

  const comparePages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/compare`, lastModified: now, changeFrequency: "weekly", priority: 0.88 },
    { url: `${baseUrl}/compare/california-vs-texas-salary`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/compare/new-york-vs-florida-salary`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/compare/w2-vs-1099-tax`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/compare/amazon-fba-vs-shopify`, lastModified: now, changeFrequency: "monthly", priority: 0.88 },
  ];

  const usSalaryPages: MetadataRoute.Sitemap = getAllUsSalarySlugs().map((slug) => ({
    url: `${baseUrl}/us-salary/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.82,
  }));

  const sydneyPages: MetadataRoute.Sitemap = SYDNEY_SALARY_TIERS.map((amt) => ({
    url: `${baseUrl}/global/australia/salary/${amt}-sydney`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.84,
  }));

  const bcPages: MetadataRoute.Sitemap = BC_SALARY_TIERS.map((amt) => ({
    url: `${baseUrl}/global/canada/salary/${amt}-bc`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.84,
  }));

  const ontarioPages: MetadataRoute.Sitemap = ONTARIO_SALARY_TIERS.map((amt) => ({
    url: `${baseUrl}/global/canada/salary/${amt}-ontario`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.84,
  }));

  const londonPages: MetadataRoute.Sitemap = LONDON_SALARY_TIERS.map((amt) => ({
    url: `${baseUrl}/global/uk/salary/${amt}-london`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const ukPlainAfterTaxPages: MetadataRoute.Sitemap = [30000, 35000, 40000, 50000, 60000].map((amt) => ({
    url: `${baseUrl}/uk/${amt}-after-tax`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const usHourlyPages: MetadataRoute.Sitemap = [15, 20, 25, 30, 35, 40].map((rate) => ({
    url: `${baseUrl}/hourly-to-salary/${rate}-an-hour`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  return [
    ...corePages,
    ...globalPages,
    ...ukPlainAfterTaxPages,
    ...usHourlyPages,
    ...comparePages,
    ...frenchPages,
    ...spanishPages,
    ...guidePages,
    ...statePages,
    ...usSalaryPages,
    ...sydneyPages,
    ...bcPages,
    ...ontarioPages,
    ...londonPages,
  ];
}
