"use client";

import { FormEvent, useEffect, useState } from "react";

function SignupForm({ source, compact = false, onSuccess }: { source: string; compact?: boolean; onSuccess?: () => void }) {
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setState("loading");
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") || "");
    try {
      const response = await fetch("/api/newsletter", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email, source }) });
      if (!response.ok) throw new Error("signup failed");
      localStorage.setItem("tcp:newsletter-subscribed", "1");
      setState("done");
      onSuccess?.();
      window.setTimeout(() => window.location.assign(`/thank-you?source=${encodeURIComponent(source)}`), 650);
    } catch { setState("error"); }
  };
  if (state === "done") return <p className="formSuccess">You&apos;re on the list. See you Sunday ✦</p>;
  return <form className={compact ? "popupForm" : "inlineNewsletterForm"} onSubmit={submit}><label htmlFor={`email-${source}`}>Your email address</label><div><input id={`email-${source}`} name="email" type="email" placeholder="you@example.com" required autoComplete="email"/><button type="submit" disabled={state === "loading"}>{state === "loading" ? "Joining…" : "Join the list →"}</button></div>{state === "error" ? <small className="formError">That didn&apos;t go through. Please try again.</small> : <small>Unsubscribe anytime. No clutter, ever.</small>}</form>;
}

export function InlineNewsletter() { return <SignupForm source="footer"/>; }

export function NewsletterPopup() {
  const [open, setOpen] = useState(false);
  const close = () => { localStorage.setItem("tcp:newsletter-dismissed", String(Date.now())); setOpen(false); };
  useEffect(() => {
    if (window.location.pathname.startsWith("/admin") || localStorage.getItem("tcp:newsletter-subscribed") === "1") return;
    const dismissedAt = Number(localStorage.getItem("tcp:newsletter-dismissed") || 0);
    if (Date.now() - dismissedAt < 1000 * 60 * 60 * 24 * 7) return;
    let shown = false;
    const show = () => { if (!shown) { shown = true; setOpen(true); } };
    const timer = window.setTimeout(show, 11000);
    const onScroll = () => { if (window.scrollY > Math.max(520, document.documentElement.scrollHeight * 0.38)) show(); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.clearTimeout(timer); window.removeEventListener("scroll", onScroll); };
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });
  if (!open) return null;
  return <div className="popupBackdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}><section className="newsletterPopup" role="dialog" aria-modal="true" aria-labelledby="popup-title"><button className="popupClose" type="button" onClick={close} aria-label="Close newsletter offer">×</button><small>THE SUNDAY SAVE</small><h2 id="popup-title">Save the good stuff.<br/><em>Skip the endless scroll.</em></h2><p>Five genuinely useful ideas for pets, style, home and creative projects — curated once a week.</p><SignupForm source="popup" compact onSuccess={() => window.setTimeout(() => setOpen(false), 900)}/><div className="popupProof"><span>✓ One email a week</span><span>✓ Easy unsubscribe</span><span>✓ Reader-first picks</span></div></section></div>;
}
