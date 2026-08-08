import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import EngagementTracker from "./components/EngagementTracker";
import { NewsletterPopup } from "./components/NewsletterSignup";

const sans = DM_Sans({ variable: "--font-sans", subsets: ["latin"] });
const display = Playfair_Display({ variable: "--font-display", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "The Curated Pin",
  description: "Ideas worth saving and practical guides for pets, style, home, beauty and creative projects.",
  other: { "codex-preview": "development" },
};

export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body className={`${sans.variable} ${display.variable}`}><EngagementTracker/>{children}<NewsletterPopup/></body></html>;
}
