import type { Metadata } from "next";
import AiCostCalculator from "@/components/calculators/AiCostCalculator";
import AdSlot from "@/components/AdSlot";
import EditorialSection from "@/components/EditorialSection";

export const metadata: Metadata = {
  title: "AI API Token Cost & Automation ROI Calculator (OpenAI, Gemini, Claude)",
  description:
    "Compare monthly and annual LLM API costs across Gemini 2.5, GPT-4o, Claude 3.7 Sonnet, DeepSeek V3, and Llama 3.3 — plus calculate AI vs human labor ROI.",
};

export default function AiCostPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-teal-700">AI &amp; SaaS Economics Suite</span>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          AI API Token Cost &amp; Automation ROI Calculator
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          Instantly compare monthly and yearly API bills across 8 leading LLMs and measure exact net ROI against manual contractor or team hours saved.
        </p>
      </div>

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
            "On budget-tier models (Gemini 2.5 Flash or GPT-4o mini), the entire monthly bill is ~$63/month.",
            "On flagship reasoning models (Claude 3.7 Sonnet or GPT-4o), the same workload costs $1,050–$1,440/month — making hybrid routing a massive cost saver.",
          ],
        }}
        faqs={[
          {
            q: "How many words equal 1,000 LLM tokens?",
            a: "In English, 1,000 tokens is approximately 750 words (roughly 4 characters per token). Code and JSON payloads typically consume slightly more tokens per word.",
          },
          {
            q: "How can SaaS teams cut their AI API bill by 70%+?",
            a: "Route simple classification, extraction, and summarization requests to fast budget models (like Gemini 2.5 Flash or GPT-4o mini) and reserve flagship models only for complex multi-step reasoning.",
          },
        ]}
      />
    </div>
  );
}
