import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "TallyRio Privacy Policy covering client-side calculation privacy, cookies, Google AdSense, and GDPR/CCPA rights.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold text-slate-900">Privacy Policy</h1>
      <p className="mt-2 text-xs text-slate-500">Last Updated: December 2026</p>

      <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="text-base font-bold text-slate-900">1. 100% Client-Side Calculations</h2>
          <p className="mt-1">
            All financial, tax, e-commerce, energy, AI cost, and creator inputs entered into TallyRio calculators are processed strictly inside your local browser. We do not collect, transmit, or store your entered financial figures on our servers. Saved scenarios use your browser&apos;s local storage and can be cleared by you at any time.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900">2. Google AdSense &amp; Third-Party Advertising Cookies</h2>
          <p className="mt-1">
            TallyRio uses Google AdSense and third-party ad networks to keep our calculators free. Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this website or other websites. Google&apos;s use of advertising cookies enables it and its partners to serve ads based on your visit to TallyRio and other sites on the Internet.
          </p>
          <p className="mt-2">
            You may opt out of personalized advertising at any time by visiting{" "}
            <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-700 underline">
              Google Ads Settings
            </a>{" "}
            or{" "}
            <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-700 underline">
              aboutads.info
            </a>.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900">3. Analytics &amp; Log Data</h2>
          <p className="mt-1">
            We may use privacy-respecting web analytics to understand aggregate page traffic, browser types, and site performance so we can improve calculator speed and accuracy.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900">4. GDPR &amp; CCPA Rights</h2>
          <p className="mt-1">
            Visitors from the EEA, UK, and California have the right to request information about cookies, opt out of personalized advertising, and contact us regarding any privacy concern at <strong>support@tallyrio.com</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}
