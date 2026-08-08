"use client";

import { useEffect } from "react";

function send(payload: Record<string, string | undefined>) {
  const body = JSON.stringify(payload);
  if (navigator.sendBeacon) {
    navigator.sendBeacon("/api/track", new Blob([body], { type: "application/json" }));
    return;
  }
  fetch("/api/track", { method: "POST", headers: { "content-type": "application/json" }, body, keepalive: true }).catch(() => {});
}

export default function EngagementTracker() {
  useEffect(() => {
    const path = window.location.pathname;
    const params = new URLSearchParams(window.location.search);
    if (path.startsWith("/article/")) {
      const articleSlug = path.split("/").filter(Boolean)[1];
      let source = params.get("utm_source") || "";
      if (!source && document.referrer) {
        try { source = new URL(document.referrer).hostname; } catch {}
      }
      send({ eventType: "page_view", articleSlug, source: source || "Direct / other", campaign: params.get("utm_campaign") || undefined });
    }
    if (path === "/search") {
      const query = params.get("q")?.trim();
      if (query) send({ eventType: "search", searchQuery: query });
    }

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest("a") as HTMLAnchorElement | null;
      if (!link?.href) return;
      let url: URL;
      try { url = new URL(link.href, window.location.href); } catch { return; }
      if (url.origin === window.location.origin) return;
      const articleSlug = window.location.pathname.startsWith("/article/") ? window.location.pathname.split("/").filter(Boolean)[1] : undefined;
      send({ eventType: "outbound_click", articleSlug, targetUrl: url.href, targetLabel: link.textContent?.trim().slice(0, 160) || "External link" });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
