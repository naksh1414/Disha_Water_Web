"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

// One page_view per route change; honours Do Not Track; tracking never breaks the page.
export default function AnalyticsTracker() {
  const pathname = usePathname();
  useEffect(() => {
    try {
      if (navigator.doNotTrack === "1") return;
      const json = JSON.stringify({ type: "page_view", path: pathname });
      if (navigator.sendBeacon?.("/api/events", new Blob([json], { type: "application/json" }))) return;
      void fetch("/api/events", { method: "POST", headers: { "content-type": "application/json" }, body: json, keepalive: true }).catch(() => {});
    } catch {
      // ignore
    }
  }, [pathname]);
  return null;
}
