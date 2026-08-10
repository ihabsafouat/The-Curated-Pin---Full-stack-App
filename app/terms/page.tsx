import type { Metadata } from "next";
import Breadcrumbs from "../components/Breadcrumbs";
import SubHeader from "../components/SubHeader";
import SubFooter from "../components/SubFooter";

export const metadata: Metadata = { title: "Terms of Use", description: "Terms for using The Curated Pin's editorial content, accounts and links.", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return <main><SubHeader/><Breadcrumbs items={[{label:"Home",href:"/"},{label:"Terms"}]}/><section className="legalHero shell"><small>TERMS OF USE · UPDATED AUGUST 10, 2026</small><h1>Simple terms for<br/><em>a useful publication.</em></h1><p>By using the site, you agree to use its content and account features lawfully and responsibly.</p></section><section className="legalBody shell"><section><h2>Editorial information</h2><p>Content is provided for general information and inspiration. It is not a substitute for professional veterinary, medical, legal or financial advice, and results can vary.</p></section><section><h2>Accounts</h2><p>You are responsible for accurate registration information and reasonable protection of your account access. We may restrict accounts used to attack, scrape, disrupt or misuse the service.</p></section><section><h2>Affiliate links and third parties</h2><p>Some external links may be affiliate links. Third-party sites control their own products, availability, prices, terms and privacy practices.</p></section><section><h2>Intellectual property</h2><p>Unless otherwise stated, original articles, branding and site design may not be republished or sold without permission. Short quotations with clear attribution and a link are welcome where permitted by law.</p></section><section><h2>Changes and contact</h2><p>These terms may be updated when the service changes. Material updates will use a new date. Questions can be sent to hello@thecuratedpin.com.</p></section></section><SubFooter/></main>;
}
