import Link from "next/link";
import { redirect } from "next/navigation";
import AuthForm from "../components/AuthForm";
import { authIsConfigured, getCurrentUser, safeReturnTo } from "../security/auth";

export const dynamic = "force-dynamic";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ returnTo?: string }> }) {
  const params = await searchParams;
  const returnTo = safeReturnTo(params.returnTo);
  if (await getCurrentUser()) redirect(returnTo);
  return <main className="authPage"><Link className="brand authBrand" href="/"><span className="brandmark"><i/><i/><i/></span><span>The Curated Pin</span></Link><section className="authCard"><div className="authIntro"><small>WELCOME BACK</small><h1>Return to your<br/><em>curated corner.</em></h1><p>Sync your favorites and read-later list across devices. Publisher tools appear automatically for approved roles.</p><div><span>✓ Secure, HTTP-only sessions</span><span>✓ Your password never reaches the browser again</span><span>✓ No social-profile tracking</span></div></div><div className="authPanel"><small>ACCOUNT ACCESS</small><h2>Log in</h2>{authIsConfigured() ? <AuthForm mode="login" returnTo={returnTo}/> : <p className="authError">Account access is being configured. Please return shortly.</p>}<Link className="backSite" href="/">← Continue reading</Link></div></section></main>;
}
