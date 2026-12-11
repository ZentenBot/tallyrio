import Link from "next/link";
import { CATEGORIES } from "@/data/catalog";
import { US_STATES } from "@/data/usStates";

export default function Footer() {
  const featuredStates = US_STATES.filter((s) => s.featured).slice(0, 4);

  return (
    <footer className="no-print mt-16 border-t-2 border-[#1b809e] bg-[#262b32] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="text-xl font-bold tracking-tight">
              <span className="text-[#219bc0]">tally</span>
              <span className="text-[#f2690d]">rio</span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Fast, privacy-first financial, tax, e-commerce, green energy, AI cost, and creator calculators built for US, UK, Canada &amp; Australia decision makers. All calculations run 100% locally in your browser.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Calculator Suites</h3>
            <ul className="mt-3 space-y-2 text-xs">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link href={cat.href} className="text-slate-300 hover:text-[#f2690d] transition">
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Global &amp; US Tax Hubs</h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <li><Link href="/global/uk" className="text-slate-300 hover:text-[#f2690d] transition">🇬🇧 UK Tax (£)</Link></li>
              <li><Link href="/global/canada" className="text-slate-300 hover:text-[#f2690d] transition">🇨🇦 Canada / QC</Link></li>
              <li><Link href="/global/australia" className="text-slate-300 hover:text-[#f2690d] transition">🇦🇺 Australia</Link></li>
              <li><Link href="/us-salary" className="text-slate-300 hover:text-[#f2690d] transition">🇺🇸 US Salary</Link></li>
              <li><Link href="/fr" className="text-slate-300 hover:text-[#f2690d] transition">🇫🇷 Français (FR)</Link></li>
              <li><Link href="/fr/impot-canada" className="text-slate-300 hover:text-[#f2690d] transition">🇨🇦 Impôt Québec</Link></li>
              {featuredStates.map((st) => (
                <li key={st.slug}>
                  <Link href={`/tax/${st.slug}`} className="text-slate-400 hover:text-[#f2690d] transition">
                    {st.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Company &amp; Legal</h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li><Link href="/guides" className="text-slate-300 hover:text-[#f2690d] transition">Tax &amp; Finance Guides</Link></li>
              <li><Link href="/about" className="text-slate-400 hover:text-[#f2690d] transition">About TallyRio</Link></li>
              <li><Link href="/privacy-policy" className="text-slate-400 hover:text-[#f2690d] transition">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-slate-400 hover:text-[#f2690d] transition">Terms &amp; Disclaimer</Link></li>
              <li><Link href="/contact" className="text-slate-400 hover:text-[#f2690d] transition">Contact Us</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-[#222324] py-4">
        <div className="mx-auto max-w-7xl px-4 text-[11px] leading-relaxed text-slate-400 sm:px-6 lg:px-8">
          <p>
            <strong>Disclaimer:</strong> Estimates are based on published 2026 IRS, HMRC, CRA, ATO, and marketplace schedules and are for informational purposes only. Consult a licensed CPA or tax advisor for official filings.
          </p>
          <p className="mt-1.5 text-slate-500">
            &copy; {new Date().getFullYear()} TallyRio.com &middot; All calculations run 100% client-side.
          </p>
        </div>
      </div>
    </footer>
  );
}
