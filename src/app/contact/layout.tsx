import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact TallyRio",
  description:
    "Contact TallyRio (support@tallyrio.com) for calculator requests, tax rate corrections, embed widget questions, or security disclosures.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
