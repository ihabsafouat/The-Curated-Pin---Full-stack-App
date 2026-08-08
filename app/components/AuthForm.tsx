"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

export default function AuthForm({ mode, returnTo }: { mode: "login" | "register"; returnTo: string }) {
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    setMessage("");
    const form = new FormData(event.currentTarget);
    const payload = mode === "register"
      ? {
          name: String(form.get("name") ?? ""),
          email: String(form.get("email") ?? ""),
          password: String(form.get("password") ?? ""),
          acceptTerms: form.get("acceptTerms") === "on",
        }
      : { email: String(form.get("email") ?? ""), password: String(form.get("password") ?? "") };
    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = await response.json() as { error?: string };
      if (!response.ok) throw new Error(body.error || "We couldn’t complete that request.");
      window.location.assign(returnTo);
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Please try again.");
    }
  }

  return <form className="authForm" onSubmit={submit} noValidate>
    {mode === "register" && <div className="field"><label htmlFor="auth-name">Your name</label><input id="auth-name" name="name" autoComplete="name" minLength={2} maxLength={80} required /></div>}
    <div className="field"><label htmlFor="auth-email">Email address</label><input id="auth-email" name="email" type="email" autoComplete="email" maxLength={254} required /></div>
    <div className="field"><label htmlFor="auth-password">Password</label><input id="auth-password" name="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={mode === "register" ? 12 : 1} maxLength={128} required /></div>
    {mode === "register" && <><p className="passwordHint">Use 12+ characters with upper- and lowercase letters, a number and a symbol.</p><label className="termsCheck"><input type="checkbox" name="acceptTerms" required/><span>I agree to the Privacy Policy and Terms.</span></label></>}
    {state === "error" && <p className="authError" role="alert">{message}</p>}
    <button className="authSubmit" type="submit" disabled={state === "loading"}>{state === "loading" ? "Please wait…" : mode === "login" ? "Log in securely" : "Create my account"}</button>
    <p className="authSwitch">{mode === "login" ? <>New here? <Link href={`/register?returnTo=${encodeURIComponent(returnTo)}`}>Create an account</Link></> : <>Already have an account? <Link href={`/login?returnTo=${encodeURIComponent(returnTo)}`}>Log in</Link></>}</p>
  </form>;
}
