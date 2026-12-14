"use client";

import { useState } from "react";
import { Share2, Download, Printer, BookmarkPlus, Code2, Check, X } from "lucide-react";
import { useI18n } from "@/context/I18nContext";

export interface CsvRow {
  metric: string;
  value: string;
}

interface CalculatorToolbarProps {
  calculatorId: string;
  calculatorTitle: string;
  shareQuery: Record<string, string | number>;
  csvRows: CsvRow[];
  onSaveHistory?: () => void;
  embedPath: string;
}

export default function CalculatorToolbar({
  calculatorTitle,
  shareQuery,
  csvRows,
  onSaveHistory,
  embedPath,
}: CalculatorToolbarProps) {
  const { lang } = useI18n();
  const [copiedShare, setCopiedShare] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [embedOpen, setEmbedOpen] = useState(false);
  const [copiedEmbed, setCopiedEmbed] = useState(false);

  const handleShare = async () => {
    const params = new URLSearchParams();
    Object.entries(shareQuery).forEach(([k, v]) => params.set(k, String(v)));
    const url = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    await navigator.clipboard.writeText(url);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  const sanitizeCsvCell = (raw: string) => {
    const str = String(raw ?? "");
    const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
    return `"${safe.replace(/"/g, '""')}"`;
  };

  const handleCsv = () => {
    const header = "Metric,Value\n";
    const body = csvRows
      .map((r) => `${sanitizeCsvCell(r.metric)},${sanitizeCsvCell(r.value)}`)
      .join("\n");
    const blob = new Blob([header + body], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${calculatorTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-tallyrio.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSave = () => {
    if (!onSaveHistory) return;
    onSaveHistory();
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 1800);
  };

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.tallyrio.com";
  const embedSnippet = `<iframe src="${siteUrl}${embedPath}?embed=1" width="100%" height="760" style="border:1px solid #dee2e6;border-radius:10px;" loading="lazy" title="${calculatorTitle} - TallyRio"></iframe>\n<p style="font-size:12px;color:#5a6272;">Powered by <a href="${siteUrl}${embedPath}" target="_blank" rel="noopener">TallyRio.com</a></p>`;

  return (
    <>
      <div className="no-print flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#dee2e6] bg-white px-3 py-1.5 text-xs font-semibold text-[#2c3e50] hover:bg-[#f3f7fb] transition"
        >
          {copiedShare ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Share2 className="h-3.5 w-3.5" />}
          {copiedShare
            ? lang === "fr"
              ? "Lien Copié !"
              : lang === "es"
              ? "¡Enlace Copiado!"
              : "Link Copied!"
            : lang === "fr"
            ? "Partager"
            : lang === "es"
            ? "Compartir"
            : "Share Link"}
        </button>

        <button
          type="button"
          onClick={handleCsv}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#dee2e6] bg-white px-3 py-1.5 text-xs font-semibold text-[#2c3e50] hover:bg-[#f3f7fb] transition"
        >
          <Download className="h-3.5 w-3.5" />
          {lang === "fr" ? "Exporter CSV" : lang === "es" ? "Exportar CSV" : "Export CSV"}
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#dee2e6] bg-white px-3 py-1.5 text-xs font-semibold text-[#2c3e50] hover:bg-[#f3f7fb] transition"
        >
          <Printer className="h-3.5 w-3.5" />
          {lang === "fr" ? "PDF / Imprimer" : lang === "es" ? "Guardar PDF" : "Save PDF"}
        </button>

        {onSaveHistory && (
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#dee2e6] bg-white px-3 py-1.5 text-xs font-semibold text-[#2c3e50] hover:bg-[#f3f7fb] transition"
          >
            {savedToast ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <BookmarkPlus className="h-3.5 w-3.5" />}
            {savedToast
              ? lang === "fr"
                ? "Enregistré !"
                : lang === "es"
                ? "¡Guardado!"
                : "Saved Locally!"
              : lang === "fr"
              ? "Sauvegarder"
              : lang === "es"
              ? "Guardar"
              : "Save Scenario"}
          </button>
        )}

        <button
          type="button"
          onClick={() => setEmbedOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#1b809e]/30 bg-[#eaf4fa] px-3 py-1.5 text-xs font-semibold text-[#1b809e] hover:bg-[#d8edf8] transition"
        >
          <Code2 className="h-3.5 w-3.5" />
          {lang === "fr" ? "Intégrer" : lang === "es" ? "Incrustar" : "Embed Widget"}
        </button>
      </div>

      {embedOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#2c3e50]">
                {lang === "fr" ? "Intégrer ce Calculateur Gratuitement" : "Embed This Calculator Free"}
              </h3>
              <button type="button" onClick={() => setEmbedOpen(false)} className="rounded-lg p-1 text-slate-500 hover:bg-slate-100">
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-1 text-xs text-[#5a6272]">
              {lang === "fr"
                ? "Ajoutez ce calculateur interactif à votre blog, Notion ou WordPress en collant ce code :"
                : "Add this interactive calculator to your blog, Notion site, or WordPress page by pasting the code below:"}
            </p>
            <textarea
              readOnly
              rows={5}
              value={embedSnippet}
              className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-xs text-slate-800"
            />
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={async () => {
                  await navigator.clipboard.writeText(embedSnippet);
                  setCopiedEmbed(true);
                  setTimeout(() => setCopiedEmbed(false), 2000);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1b809e] px-4 py-2 text-xs font-semibold text-white hover:bg-[#18708c]"
              >
                {copiedEmbed ? <Check className="h-3.5 w-3.5" /> : <Code2 className="h-3.5 w-3.5" />}
                {copiedEmbed ? (lang === "fr" ? "Copié !" : "Copied!") : (lang === "fr" ? "Copier le Code" : "Copy Embed Code")}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
