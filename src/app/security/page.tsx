import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Security & Vulnerability Disclosure Policy",
  description:
    "Responsible vulnerability disclosure policy for TallyRio.com — how to report security issues, scope, and contributor recognition.",
  alternates: { canonical: "/security" },
};

export default function SecurityPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold text-[#2c3e50]">Security &amp; Vulnerability Disclosure Policy</h1>
      <p className="mt-2 text-xs text-[#5a6272]">Last Updated: December 2026</p>

      <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#2c3e50]">
        <section>
          <h2 className="text-base font-bold">1. Architecture &amp; User Privacy</h2>
          <p className="mt-1 text-[#5a6272]">
            TallyRio is a static, 100% client-side web application with no user accounts, no login database, and no server-side storage of calculator inputs. All tax, salary, and financial calculations execute strictly inside your browser.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold">2. How to Report a Security Issue</h2>
          <p className="mt-1 text-[#5a6272]">
            If you discover a security vulnerability (such as XSS, CSP bypass, CSV formula injection, or dependency exposure), please email a clear reproduction report to{" "}
            <a href="mailto:support@tallyrio.com" className="font-semibold text-[#1b809e] underline">
              support@tallyrio.com
            </a>{" "}
            with the subject line <code>[Security] Brief description</code>. We aim to acknowledge valid reports within 48 hours.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold">3. Bug Bounty &amp; Recognition</h2>
          <p className="mt-1 text-[#5a6272]">
            TallyRio is an independent, free community project and <strong>does not operate a paid cash bug bounty program</strong>. Researchers who responsibly disclose valid, actionable security issues receive public credit (with permission) in our Contributors / Security Acknowledgements section.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold">4. Out of Scope</h2>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-[#5a6272]">
            <li>Automated vulnerability scanner dumps without a working proof of concept.</li>
            <li>Intentional iframe embedding via <code>?embed=1</code> (which is explicitly permitted for blogger calculator embeds).</li>
            <li>Social engineering, spam, or denial-of-service testing.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
