import type { Metadata } from "next";
import GuidesIndexView from "@/components/GuidesIndexView";

export const metadata: Metadata = {
  title: "Blog — US, UK, Canada & Australia Tax & Business Guides",
  description:
    "Read TallyRio's practical guides on US W-2 & 1099 taxes, UK HMRC, Canada & Québec CRA, Australia Stage 3 tax, e-commerce fees, EV/Solar ROI, and AI pricing.",
  alternates: { canonical: "/guides" },
};

export default function BlogPage() {
  return <GuidesIndexView />;
}
