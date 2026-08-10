import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import EngagementTracker from "./components/EngagementTracker";
import { NewsletterPopup } from "./components/NewsletterSignup";
import AnalyticsConsent from "./components/AnalyticsConsent";
import MobileCta from "./components/MobileCta";
import StructuredData from "./components/StructuredData";
import { DEFAULT_SOCIAL_IMAGE, SITE_NAME, SITE_URL } from "./site";
import { getRuntimeValue } from "./runtime-env";

const sans = DM_Sans({ variable: "--font-sans", subsets: ["latin"] });
const display = Playfair_Display({ variable: "--font-display", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "The Curated Pin | Ideas Worth Saving", template: "%s | The Curated Pin" },
  description: "Practical, reader-first guides for pets, jewelry, nails, home and decor, and digital products—carefully edited and worth saving.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "The Curated Pin | Ideas Worth Saving",
    description: "Practical guides for pets, style, home and creative projects—carefully edited and worth saving.",
    url: "/",
    images: [{ url: DEFAULT_SOCIAL_IMAGE, width: 1600, height: 900, alt: "A calm editorial workspace representing The Curated Pin" }],
  },
  twitter: { card: "summary_large_image", title: "The Curated Pin | Ideas Worth Saving", description: "Practical, reader-first guides for everyday life.", images: [DEFAULT_SOCIAL_IMAGE] },
  other: { "codex-preview": "development" },
};

export default function RootLayout({children}:{children:React.ReactNode}) {
  const schema = [{
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.svg`,
    description: "An independent online editorial publication for practical lifestyle and creative guides.",
  }, {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: { "@type": "SearchAction", target: `${SITE_URL}/search?q={search_term_string}`, "query-input": "required name=search_term_string" },
  }];
  return <html lang="en"><body className={`${sans.variable} ${display.variable}`}><StructuredData data={schema}/><EngagementTracker/>{children}<NewsletterPopup/><MobileCta/><AnalyticsConsent measurementId={getRuntimeValue("NEXT_PUBLIC_GA_ID")}/></body></html>;
}
