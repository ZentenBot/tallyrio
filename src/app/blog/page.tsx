import type { Metadata } from "next";
import GuidesIndexView from "@/components/GuidesIndexView";

export const metadata: Metadata = {
  title: "Blog — US, UK, Canada & Australia Tax, Salary, E-Commerce & AI Guides",
  description:
    "Read TallyRio's practical articles on US W-2 & 1099 taxes, UK HMRC National Insurance, Canada & Québec T4/T4A/T2125, Australia Stage 3 tax, Amazon FBA vs Shopify fees, Solar/EV ROI, and AI API pricing.",
};

export default function BlogPage() {
  return <GuidesIndexView />;
}
