"use client";

import { useEffect } from "react";

interface AdSlotProps {
  slotId: string;
  format?: "horizontal" | "rectangle" | "in-article";
  label?: string;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * AdSense-clean, CLS-safe Google AdSense slot.
 * Renders nothing (zero empty/placeholder boxes) until NEXT_PUBLIC_ADSENSE_CLIENT_ID
 * is configured after Google AdSense approval.
 */
export default function AdSlot({ slotId, format = "horizontal", label = "Advertisement" }: AdSlotProps) {
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  useEffect(() => {
    if (!clientId) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense script not loaded or already pushed
    }
  }, [clientId, slotId]);

  if (!clientId) {
    return null;
  }

  const sizeClass =
    format === "rectangle"
      ? "min-h-[250px]"
      : format === "in-article"
      ? "min-h-[120px]"
      : "min-h-[90px]";

  return (
    <div className={`no-print my-6 w-full overflow-hidden text-center ${sizeClass}`}>
      <p className="mb-1 text-[10px] uppercase tracking-widest text-slate-400">{label}</p>
      <ins
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client={clientId}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
