import type { Metadata } from "next";
import GuidesIndexView from "@/components/GuidesIndexView";

export const metadata: Metadata = {
  title: "Financial, Tax & Business Guides (US, UK, CA, AU)",
  description:
    "Practical guides on US W-2 & 1099 taxes, UK HMRC, Canada & Québec CRA, Australia Stage 3 tax, Amazon FBA vs Shopify, EV/Solar ROI, and AI pricing.",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndexPage() {
  return <GuidesIndexView />;
}
