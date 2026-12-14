import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "TallyRio Privacy Policy covering 100% client-side calculation privacy, Google Analytics 4 aggregate metrics, future advertising disclosures, and GDPR/CCPA rights.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold text-[#2c3e50]">Privacy Policy</h1>
      <p className="mt-2 text-xs text-[#5a6272]">Effective Date: December 14, 2026</p>

      <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#2c3e50]">
        <section>
          <h2 className="text-base font-bold">1. 100% Client-Side Calculator Inputs</h2>
          <p className="mt-1 text-[#5a6272]">
            All financial, tax, salary, e-commerce, energy, AI cost, and creator numbers you type into TallyRio
            calculators are computed strictly inside your local browser. We do not have user accounts, and we never
            upload or store your entered financial inputs on our servers. Saved scenarios are stored solely in your
            browser&apos;s <code>localStorage</code> and can be cleared by you at any time.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold">2. Aggregate Web Analytics (Google Analytics 4)</h2>
          <p className="mt-1 text-[#5a6272]">
            To measure aggregate page views, countries, and site performance, TallyRio uses{" "}
            <strong>Google Analytics 4 (GA4)</strong>. Standard analytics requests record page URLs and device/browser
            metadata—note that if you open a shared calculator link containing query parameters (such as{" "}
            <code>?salary=...</code>), standard browser page-view logging may include that URL. You can use browser
            privacy controls or ad blockers at any time without breaking any TallyRio calculator.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold">3. Advertising (Future / When Enabled)</h2>
          <p className="mt-1 text-[#5a6272]">
            TallyRio is currently ad-free while we grow. When Google AdSense or similar display advertising is enabled
            in the future, third-party vendors (including Google) may use cookies to serve ads based on prior visits.
            You can opt out of personalized advertising anytime via{" "}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1b809e] underline"
            >
              Google Ads Settings
            </a>{" "}
            or{" "}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1b809e] underline"
            >
              aboutads.info
            </a>.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold">4. GDPR, UK GDPR &amp; CCPA Rights</h2>
          <p className="mt-1 text-[#5a6272]">
            Visitors from the EEA, UK, and California have the right to request information about cookies, opt out of
            personalized advertising, or contact us regarding any privacy question at{" "}
            <a href="mailto:support@tallyrio.com" className="font-semibold text-[#1b809e] underline">
              support@tallyrio.com
            </a>.
          </p>
        </section>
      </div>
    </div>
  );
}
