"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const STORAGE_KEY = "tcp:analytics-consent";

function loadAnalytics(measurementId: string) {
  if (!measurementId || document.querySelector(`script[data-ga-id="${measurementId}"]`)) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = (...args: unknown[]) => window.dataLayer?.push(args);
  window.gtag("js", new Date());
  window.gtag("config", measurementId, { anonymize_ip: true, allow_google_signals: false });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  script.dataset.gaId = measurementId;
  document.head.appendChild(script);
}

export default function AnalyticsConsent({ measurementId }: { measurementId?: string }) {
  const [choice, setChoice] = useState<"loading" | "accepted" | "declined" | "unset">("loading");
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (!measurementId) { setChoice("declined"); return; }
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "accepted") { setChoice("accepted"); loadAnalytics(measurementId); }
      else if (stored === "declined") setChoice("declined");
      else setChoice("unset");
    });
    return () => window.cancelAnimationFrame(frame);
  }, [measurementId]);
  const decide = (next: "accepted" | "declined") => {
    localStorage.setItem(STORAGE_KEY, next);
    setChoice(next);
    if (next === "accepted" && measurementId) loadAnalytics(measurementId);
  };
  if (choice !== "unset") return null;
  return <aside className="consentBanner" aria-label="Analytics preferences"><div><b>Help us improve the edit</b><p>With your permission, privacy-conscious Google Analytics helps us understand which guides are useful. We do not load it unless you accept. <Link href="/privacy">Privacy details</Link></p></div><div><button type="button" className="consentDecline" onClick={() => decide("declined")}>Decline</button><button type="button" className="consentAccept" onClick={() => decide("accepted")}>Accept analytics</button></div></aside>;
}
