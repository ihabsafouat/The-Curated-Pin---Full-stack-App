import type { Metadata } from "next";
import Link from "next/link";
import SubHeader from "../components/SubHeader";
import SubFooter from "../components/SubFooter";

export const metadata: Metadata = { title: "You're on The Sunday Save", description: "Thanks for joining The Sunday Save from The Curated Pin.", robots: { index: false, follow: true } };

export default function ThankYouPage() {
  return <main><SubHeader/><section className="thankYou shell"><small>YOU&apos;RE ON THE LIST ✦</small><h1>Your Sundays just got<br/><em>a little more useful.</em></h1><p>Look for The Sunday Save in your inbox. While you wait, choose a corner to explore or build your private saved library.</p><div className="thankYouActions"><Link className="primaryCta" href="/">Read the latest edit</Link><Link className="secondaryCta" href="/register">Create a free reader account →</Link></div><div className="thankYouGrid"><Link href="/category/cats"><span>01</span><b>Happier pets</b><p>Calm, practical care guides.</p></Link><Link href="/category/home-and-decor"><span>02</span><b>Better spaces</b><p>Warm rooms that work.</p></Link><Link href="/category/digital-studio"><span>03</span><b>Creator ideas</b><p>PNGs, products and presentation.</p></Link></div></section><SubFooter/></main>;
}
