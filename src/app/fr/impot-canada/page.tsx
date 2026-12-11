import type { Metadata } from "next";
import Link from "next/link";
import { getGlobalCountry } from "@/data/globalCountries";
import GlobalTaxCalculator from "@/components/calculators/GlobalTaxCalculator";
import AdSlot from "@/components/AdSlot";
import EditorialSection from "@/components/EditorialSection";

export const metadata: Metadata = {
  title: "Calculateur d'Impôt Canada & Québec 2026 (Salarié T4, Autonome T4A & T2125)",
  description:
    "Calculez gratuitement votre revenu net après impôt fédéral (ARC), Revenu Québec / provincial et cotisations RRQ/RPC pour salarié (T4), travailleur autonome (T4A) ou entreprise (T2125).",
  alternates: {
    canonical: "/fr/impot-canada",
    languages: {
      en: "/global/canada",
      fr: "/fr/impot-canada",
    },
  },
};

export default function FrImpotCanadaPage() {
  const canada = getGlobalCountry("canada")!;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="text-[#5a6272]">
          <Link href="/fr" className="hover:text-[#1b809e]">Accueil (FR)</Link> /{" "}
          <span className="font-semibold text-[#2c3e50]">Impôt Canada &amp; Québec</span>
        </div>
        <Link href="/global/canada" className="font-semibold text-[#1b809e] hover:underline">
          View in English &rarr;
        </Link>
      </div>

      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-[#1b809e]">
          2026 ARC &amp; Revenu Québec &middot; CAD (C$)
        </span>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#2c3e50] sm:text-3xl">
          🇨🇦 Calculateur d&apos;Impôt Canada &amp; Québec (T4, T4A &amp; T2125)
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[#5a6272]">
          Sélectionnez votre statut (Salarié T4, Travailleur autonome T4A ou Revenu d&apos;entreprise T2125) ainsi que votre province (Québec, Ontario, C.-B., Alberta) pour connaître votre revenu net mensuel et annuel.
        </p>
      </div>

      <AdSlot slotId="fr-canada-top" format="horizontal" />
      <GlobalTaxCalculator country={canada} />
      <AdSlot slotId="fr-canada-mid" format="in-article" />

      <EditorialSection
        title="Calculateur d'Impôt Canada & Québec (T4, T4A & T2125)"
        urlPath="/fr/impot-canada"
        category="tax"
        methodology={[
          "Mode Salarié (T4) : applique l'impôt fédéral (ARC), l'impôt provincial, la part employé du RRQ/RPC (~5,95%) et l'assurance-emploi (AE ~1,64%).",
          "Mode Travailleur Autonome (T4A) & Entreprise (T2125) : déduit vos dépenses d'entreprise admissibles avant impôt et applique la double cotisation RRQ/RPC (~11,9%).",
          "Sélectionnez Québec dans le menu Région pour refléter les taux provinciaux estimés de Revenu Québec.",
        ]}
        workedExample={{
          heading: "Conseils Fiscaux pour Travailleurs Autonomes au Québec",
          points: [
            "Dès que vos revenus taxables dépassent 30 000 C$ sur 4 trimestres consécutifs, l'inscription à la TPS et à la TVQ devient obligatoire.",
            "Conservez vos factures de bureau à domicile, logiciels, ordinateur et frais comptables pour votre formulaire T2125 / TP-80.",
            "Mettez de côté 30% à 38% de vos revenus nets mensuels dans un compte séparé pour vos acomptes provisionnels.",
          ],
        }}
        faqs={[
          {
            q: "Quelle est la différence entre T4, T4A et T2125 au Canada ?",
            a: "Le feuillet T4 concerne les employés salariés. Le T4A rapporte les honoraires reçus comme pigiste/contractuel, et le formulaire T2125 permet de déclarer les revenus et dépenses d'entreprise d'un travailleur autonome.",
          },
          {
            q: "Mes données financières sont-elles enregistrées sur TallyRio ?",
            a: "Non. Tous les calculs sont effectués à 100% localement dans votre navigateur. Aucune donnée financière n'est transmise à nos serveurs.",
          },
        ]}
      />
    </div>
  );
}
