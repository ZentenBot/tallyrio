import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe2 } from "lucide-react";
import AdSlot from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "TallyRio Français — Calculateurs d'Impôts (Canada/Québec, USA), Salaires & E-Commerce",
  description:
    "Calculateurs gratuits et 100% privés en français : impôts travailleur autonome Canada & Québec (T4, T4A, T2125), salaire net USA (50 États), marges Amazon FBA / Shopify / Etsy et coûts IA.",
  alternates: {
    canonical: "/fr",
    languages: {
      en: "/",
      fr: "/fr",
      es: "/es",
    },
  },
};

const FR_SUITES = [
  {
    href: "/fr/impot-canada",
    badge: "T4 · T4A · T2125",
    category: "Impôts Canada & Québec",
    title: "Impôt Canada & Québec",
    desc: "Calculez votre revenu net après impôt fédéral (ARC), Revenu Québec / provincial et RRQ/RPC.",
    points: ["Salarié (T4), Autonome (T4A) & T2125", "Québec, Ontario, C.-B. & Alberta", "Export PDF & CSV en 1 clic"],
  },
  {
    href: "/fr/salaire-us",
    badge: "50 États US",
    category: "Salaire USA",
    title: "Salaire Net USA (W-2)",
    desc: "Estimez votre salaire net américain après impôts fédéraux, d'État, FICA et 401(k).",
    points: ["Mensuel, Bimensuel & Horaire", "Comparatif Californie vs Texas", "100% Privé dans le navigateur"],
  },
  {
    href: "/fr/ecommerce",
    badge: "7 Plateformes",
    category: "E-Commerce",
    title: "Marge & Frais E-Commerce",
    desc: "Comparez vos frais réels, marges nettes et ROAS de rentabilité sur Amazon FBA, Shopify, Etsy et TikTok Shop.",
    points: ["Comparaison Plateforme A vs B", "Mode Prix de Vente Inversé", "Calcul du ROAS Seuil"],
  },
  {
    href: "/global/uk",
    badge: "GBP £",
    category: "Royaume-Uni",
    title: "Impôt Royaume-Uni (HMRC)",
    desc: "Calculez l'impôt sur le revenu UK, National Insurance (PAYE / Indépendant) et société Ltd.",
    points: ["Abattement 12 570 £ inclus", "PAYE, Indépendant & Ltd", "Comparatif annuel & mensuel"],
  },
  {
    href: "/ai-cost",
    badge: "8 Modèles IA",
    category: "Coût IA & SaaS",
    title: "Coût API IA & ROI",
    desc: "Comparez les tarifs mensuels Gemini 2.5, GPT-4o, Claude 3.7 Sonnet et DeepSeek V3.",
    points: ["Tableau comparatif 8 LLM", "Projection mensuelle & annuelle", "ROI Automatisation vs Humain"],
  },
  {
    href: "/creator",
    badge: "RPM Niche",
    category: "Créateurs",
    title: "Revenus Créateurs",
    desc: "Estimez vos revenus YouTube, TikTok, Instagram et Substack avec sponsors et provision fiscale.",
    points: ["AdSense + Sponsoring", "6 Niches à fort RPM", "Objectif de revenu inversé"],
  },
];

export default function FrenchHomePage() {
  return (
    <div>
      <section className="border-b border-[#dee2e6] bg-[#eff3f7]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#1b809e] ring-1 ring-[#dee2e6]">
              100% Privé dans le Navigateur &middot; Zéro Envoi Serveur &middot; Gratuit
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#2c3e50] sm:text-4xl">
              Calculateurs Financiers &amp; Fiscaux{" "}
              <span className="border-b-4 border-[#f2690d] pb-0.5 text-[#1b809e]">en Français</span>
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#5a6272] sm:text-base">
              Conçus pour les salariés, travailleurs autonomes et entrepreneurs au Canada (Québec), en France, en Belgique, en Suisse et aux États-Unis.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2 text-xs font-bold">
              <Link href="/fr/impot-canada" className="rounded-md bg-[#1b809e] px-3.5 py-2 text-white hover:bg-[#18708c] transition">
                🇨🇦 Impôt Canada &amp; Québec
              </Link>
              <Link href="/fr/salaire-us" className="rounded-md border border-[#dee2e6] bg-white px-3.5 py-2 text-[#2c3e50] hover:border-[#1b809e]">
                🇺🇸 Salaire Net USA
              </Link>
              <Link href="/fr/ecommerce" className="rounded-md border border-[#dee2e6] bg-white px-3.5 py-2 text-[#2c3e50] hover:border-[#1b809e]">
                🛒 Marge E-Commerce
              </Link>
              <Link href="/" className="rounded-md border border-[#dee2e6] bg-white px-3.5 py-2 text-[#5a6272] hover:text-[#1b809e]">
                🇬🇧 English Version
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <AdSlot slotId="fr-home-top" format="horizontal" />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FR_SUITES.map((s) => (
            <Link key={s.href} href={s.href} className="sat-card group flex flex-col justify-between p-5 transition hover:border-[#1b809e]">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1b809e]">{s.category}</span>
                  <span className="rounded bg-[#eaf4fa] px-2 py-0.5 text-[11px] font-bold text-[#1b809e]">{s.badge}</span>
                </div>
                <h2 className="mt-2.5 text-base font-bold text-[#2c3e50] group-hover:text-[#1b809e]">{s.title}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5a6272]">{s.desc}</p>
                <ul className="mt-3.5 space-y-1">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-1.5 text-xs font-medium text-[#2c3e50]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#f2690d]" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 flex items-center gap-1 border-t border-[#eff3f7] pt-3 text-xs font-bold text-[#1b809e] group-hover:text-[#f2690d]">
                Ouvrir le Calculateur <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>

        <section className="sat-card mt-10 p-6">
          <div className="flex items-center gap-2">
            <Globe2 className="h-4 w-4 text-[#f2690d]" />
            <h2 className="text-base font-bold text-[#2c3e50]">Pourquoi utiliser TallyRio ?</h2>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#5a6272]">
            Tous nos calculs s&apos;exécutent directement dans votre navigateur : vos revenus, dépenses d&apos;entreprise (T2125, T4A, 1099) et marges produits ne sont jamais envoyés sur un serveur externe. Exportez vos résultats en PDF ou CSV gratuitement et sans inscription.
          </p>
        </section>
      </div>
    </div>
  );
}
