import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service & Financial Disclaimer",
  description: "Terms of use, limitation of liability, embed widget policy, and financial disclaimer for TallyRio.com calculators.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold text-[#2c3e50]">Terms of Service &amp; Disclaimer</h1>
      <p className="mt-2 text-xs text-[#5a6272]">Effective Date: December 14, 2026</p>

      <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#2c3e50]">
        <section>
          <h2 className="text-base font-bold">1. Informational Purpose Only</h2>
          <p className="mt-1 text-[#5a6272]">
            All calculators, charts, comparisons, and exported PDF/CSV reports generated on TallyRio.com are provided strictly for educational and informational estimation purposes. They do not constitute certified tax, accounting, legal, or investment advice.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold">2. Accuracy of Estimates</h2>
          <p className="mt-1 text-[#5a6272]">
            While we maintain our tax brackets, marketplace fees, utility rates, and AI API pricing against published 2026 schedules (IRS, HMRC, CRA, ATO), official rates change frequently and individual circumstances vary. Always verify final figures with your tax agency or a licensed CPA before filing taxes or making financial commitments.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold">3. Embeddable Widgets &amp; Revocation</h2>
          <p className="mt-1 text-[#5a6272]">
            You are welcome to embed TallyRio calculators on your blog, publication, or website using our official <code>?embed=1</code> snippet, provided the attribution link to TallyRio.com remains intact. We reserve the right to revoke embed access for abusive, deceptive, or unlawful websites.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold">4. Limitation of Liability &amp; Governing Law</h2>
          <p className="mt-1 text-[#5a6272]">
            TallyRio.com is provided &ldquo;as is&rdquo; without warranties of any kind. To the maximum extent permitted by applicable law, TallyRio and its founder shall not be liable for any indirect, incidental, or financial damages arising from reliance on calculator estimates. For legal notices or questions, contact{" "}
            <a href="mailto:support@tallyrio.com" className="font-semibold text-[#1b809e] underline">
              support@tallyrio.com
            </a>.
          </p>
        </section>
      </div>
    </div>
  );
}
