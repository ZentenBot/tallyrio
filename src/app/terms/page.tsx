import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service & Financial Disclaimer",
  description: "Terms of use and informational disclaimer for TallyRio.com calculators.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold text-slate-900">Terms of Service &amp; Disclaimer</h1>
      <p className="mt-2 text-xs text-slate-500">Last Updated: December 2026</p>

      <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="text-base font-bold text-slate-900">1. Informational Purpose Only</h2>
          <p className="mt-1">
            All calculators, charts, comparisons, and exported PDF/CSV reports generated on TallyRio.com are provided strictly for educational and informational estimation purposes. They do not constitute certified tax, accounting, legal, or investment advice.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900">2. Accuracy of Estimates</h2>
          <p className="mt-1">
            While we strive to keep tax brackets, marketplace fees, utility rates, and AI API pricing accurate and current, official rates change frequently and individual circumstances vary. Always verify final numbers with the IRS, your state tax agency, a licensed CPA, or the relevant platform before filing taxes or making financial commitments.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900">3. Embeddable Widgets</h2>
          <p className="mt-1">
            You are welcome to embed TallyRio calculators on your blog, publication, or website using our official embed snippet, provided the attribution link to TallyRio.com remains intact.
          </p>
        </section>
      </div>
    </div>
  );
}
