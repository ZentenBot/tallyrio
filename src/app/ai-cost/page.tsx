import type { Metadata } from "next";
import AiCostCalculator from "@/components/calculators/AiCostCalculator";
import AdSlot from "@/components/AdSlot";
import EditorialSection from "@/components/EditorialSection";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "AI API Token Cost & Automation ROI Calculator (OpenAI, Gemini, Claude)",
  description:
    "Compare monthly and annual LLM API costs across Gemini 2.5, GPT-5, Claude Sonnet 4.5, DeepSeek R1, and Llama 4 Maverick — plus calculate AI vs human labor ROI.",
};

export default function AiCostPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHeader
        eyebrowEn="AI & SaaS Economics Suite"
        eyebrowFr="Économie IA & SaaS"
        eyebrowEs="Costos de IA y SaaS"
        titleEn="AI API Token Cost & Automation ROI Calculator"
        titleFr="Calculateur de Coût API IA & ROI d'Automatisation"
        titleEs="Calculadora de Costo de API IA y ROI de Automatización"
        descEn="Instantly compare monthly and yearly API bills across 8 leading LLMs and measure exact net ROI against manual contractor or team hours saved."
        descFr="Comparez instantanément vos factures API mensuelles et annuelles sur 8 modèles LLM (Gemini 2.5, GPT-5, Claude 4.5, DeepSeek R1) et mesurez le ROI réel."
        descEs="Compara al instante costos mensuales y anuales de API entre 8 modelos LLM (Gemini 2.5, GPT-5, Claude 4.5, DeepSeek R1) y calcula tu ROI real."
      />

      <AdSlot slotId="ai-top" format="horizontal" />
      <AiCostCalculator />
      <AdSlot slotId="ai-mid" format="in-article" />

      <EditorialSection
        title="AI API Token Cost & Automation ROI Calculator"
        urlPath="/ai-cost"
        category="ai-cost"
        methodology={[
          "Monthly Input Tokens = Daily Requests × 30 × Average Input Tokens per request (divided by 1,000,000 to match standard per-1M pricing).",
          "Monthly Output Tokens = Daily Requests × 30 × Average Output Tokens per request.",
          "Total Monthly Bill = (Input Millions × Input Price) + (Output Millions × Output Price), automatically sorted cheapest-first across all 8 models.",
          "Automation ROI compares monthly labor value saved (Hours Saved × Hourly Rate) against your monthly API spend.",
        ]}
        workedExample={{
          heading: "Example: 5,000 Daily Support Queries (1,200 In / 400 Out Tokens)",
          points: [
            "Total monthly volume is 180M input tokens + 60M output tokens.",
            "On budget-tier models (Gemini 2.5 Flash at $63/mo or GPT-5 mini at $165/mo), monthly API spend stays low.",
            "On flagship reasoning models (Gemini 2.5 Pro or GPT-5 at $825/mo, Claude Sonnet 4.5 at $1,440/mo), the same workload costs 13x–22x more — making hybrid routing a massive cost saver.",
          ],
        }}
        faqs={[
          {
            q: "How many words equal 1,000 LLM tokens?",
            a: "In English, 1,000 tokens is approximately 750 words (roughly 4 characters per token). Code and JSON payloads typically consume slightly more tokens per word.",
          },
          {
            q: "How can SaaS teams cut their AI API bill by 70%+?",
            a: "Route simple classification, extraction, and summarization requests to fast budget models (like Gemini 2.5 Flash or GPT-5 mini) and reserve flagship models (Gemini 2.5 Pro, GPT-5, Claude Sonnet 4.5) only for complex multi-step reasoning.",
          },
        ]}
      />
    </div>
  );
}
