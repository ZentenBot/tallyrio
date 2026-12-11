"use client";

import { useState } from "react";
import { Share2, Download, Printer, BookmarkPlus, Code2, Check, X } from "lucide-react";

export interface CsvRow {
  metric: string;
  value: string;
}

interface CalculatorToolbarProps {
  calculatorId: string;
  calculatorTitle: string;
  shareQuery: Record<string, string | number>;
  csvRows: CsvRow[];
  onSaveHistory: () => void;
  embedPath: string;
}

export default function CalculatorToolbar({
  calculatorTitle,
  shareQuery,
  csvRows,
  onSaveHistory,
  embedPath,
}: CalculatorToolbarProps) {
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

  const handleCsv = () => {
    const header = "Metric,Value\n";
    const body = csvRows
      .map((r) => `"${r.metric.replace(/"/g, '""')}","${r.value.replace(/"/g, '""')}"`)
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
    onSaveHistory();
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 1800);
  };

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tallyrio.com";
  const embedSnippet = `<iframe src="${siteUrl}${embedPath}" width="100%" height="780" style="border:1px solid #e2e8f0;border-radius:12px;" loading="lazy" title="${calculatorTitle} - TallyRio"></iframe>\n<p style="font-size:12px;color:#64748b;">Powered by <a href="${siteUrl}${embedPath}" target="_blank" rel="noopener">TallyRio.com</a></p>`;

  return (
    <>
      <div className="no-print flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
        >
          {copiedShare ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Share2 className="h-3.5 w-3.5" />}
          {copiedShare ? "Link Copied!" : "Share Link"}
        </button>

        <button
          type="button"
          onClick={handleCsv}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
        >
          <Download className="h-3.5 w-3.5" />
          Export CSV
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
        >
          <Printer className="h-3.5 w-3.5" />
          Save PDF
        </button>

        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
        >
          {savedToast ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <BookmarkPlus className="h-3.5 w-3.5" />}
          {savedToast ? "Saved Locally!" : "Save Scenario"}
        </button>

        <button
          type="button"
          onClick={() => setEmbedOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800 hover:bg-teal-100 transition"
        >
          <Code2 className="h-3.5 w-3.5" />
          Embed Widget
        </button>
      </div>

      {embedOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Embed This Calculator Free</h3>
              <button type="button" onClick={() => setEmbedOpen(false)} className="rounded-lg p-1 text-slate-500 hover:bg-slate-100">
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Add this interactive calculator to your blog, Notion site, or WordPress page by pasting the code below:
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
                className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800"
              >
                {copiedEmbed ? <Check className="h-3.5 w-3.5" /> : <Code2 className="h-3.5 w-3.5" />}
                {copiedEmbed ? "Copied!" : "Copy Embed Code"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
