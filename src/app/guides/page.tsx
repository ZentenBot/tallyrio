import type { Metadata } from "next";
import GuidesIndexView from "@/components/GuidesIndexView";

export const metadata: Metadata = {
  title: "Financial, Tax & Business Guides (US, UK, Canada, Australia)",
  description:
    "12 in-depth, practical guides on US W-2 & 1099 taxes, Amazon FBA vs Shopify fees, UK HMRC National Insurance, Canada & Québec CRA taxes, Australia Stage 3 tax brackets, EV/Solar ROI, and AI API pricing.",
};

export default function GuidesIndexPage() {
  return <GuidesIndexView />;
}
