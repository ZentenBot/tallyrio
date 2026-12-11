"use client";

import { useEffect } from "react";

export default function EmbedModeWatcher() {
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("embed") === "1" || window.self !== window.top) {
        document.documentElement.classList.add("is-embed");
      }
    } catch {
      // Cross-origin iframe check fallback
      document.documentElement.classList.add("is-embed");
    }
  }, []);

  return null;
}
