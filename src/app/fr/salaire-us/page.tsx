import type { Metadata } from "next";
import Link from "next/link";
import UsSalaryCalculator from "@/components/calculators/UsSalaryCalculator";
import AdSlot from "@/components/AdSlot";
import EditorialSection from "@/components/EditorialSection";

export const metadata: Metadata = {
  title: "Calculateur de Salaire Net USA 2026 (50 États, W-2 & 401k)",
  description:
    "Estimez votre salaire net aux États-Unis (Californie, Texas, New York, Floride) après impôts fédéraux, d'État, Sécurité Sociale (FICA) et cotisations 401(k).",
  alternates: {
    canonical: "/fr/salaire-us",
    languages: {
      en: "/us-salary",
      fr: "/fr/salaire-us",
      es: "/es/salario-us",
    },
  },
};

export default function FrSalaireUsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="text-[#5a6272]">
          <Link href="/fr" className="hover:text-[#1b809e]">Accueil (FR)</Link> /{" "}
          <span className="font-semibold text-[#2c3e50]">Salaire Net USA</span>
        </div>
        <Link href="/us-salary" className="font-semibold text-[#1b809e] hover:underline">
          View in English &rarr;
        </Link>
      </div>

      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-[#1b809e]">
          Expatriés &amp; Salariés USA &middot; USD ($)
        </span>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#2c3e50] sm:text-3xl">
          🇺🇸 Calculateur de Salaire Net aux États-Unis (2026)
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[#5a6272]">
          Comparez instantanément votre salaire net mensuel, bimensuel ou horaire dans les 50 États américains — idéal pour négocier une offre d&apos;expatriation ou un poste en télétravail aux USA.
        </p>
      </div>

      <AdSlot slotId="fr-us-top" format="horizontal" />
      <UsSalaryCalculator />
      <AdSlot slotId="fr-us-mid" format="in-article" />

      <EditorialSection
        title="Calculateur de Salaire Net aux États-Unis (2026)"
        urlPath="/fr/salaire-us"
        category="tax"
        methodology={[
          "Calcule l'impôt fédéral progressif américain (barèmes 2026), la Social Security (6,2%), Medicare (1,45%) et l'impôt de l'État sélectionné.",
          "Prend en compte les cotisations retraite 401(k) avant impôt ainsi que la mutuelle santé (Health Insurance).",
          "Compare automatiquement votre salaire net dans des États sans impôt sur le revenu (Texas, Floride, Washington) face à la Californie ou New York.",
        ]}
        workedExample={{
          heading: "Exemple : Salaire de 100 000 $ en Californie vs Texas",
          points: [
            "Les impôts fédéraux et FICA (7,65%) sont identiques dans les deux États.",
            "Le Texas ne prélève aucun impôt d'État sur le revenu (0%), contre environ 7% à 9,3% en Californie.",
            "À salaire brut égal, un résident du Texas conserve généralement 6 000 $ à 8 000 $ nets de plus par an.",
          ],
        }}
        faqs={[
          {
            q: "Quels États américains n'ont pas d'impôt sur le revenu ?",
            a: "Le Texas, la Floride, le Washington, le Nevada, l'Alaska, le Tennessee, le Dakota du Sud, le Wyoming et le New Hampshire n'appliquent aucun impôt d'État sur les salaires.",
          },
        ]}
      />
    </div>
  );
}
