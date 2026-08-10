import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "../components/Breadcrumbs";
import SubHeader from "../components/SubHeader";
import SubFooter from "../components/SubFooter";

export const metadata: Metadata = {
  title: "Field Notes & Case Studies",
  description: "Transparent case studies showing how The Curated Pin turns Pinterest signals into useful editorial and digital-product ideas—without invented results.",
  alternates: { canonical: "/case-studies" },
  openGraph: { title: "Field Notes & Case Studies | The Curated Pin", description: "The decisions, experiments and honest next measurements behind our ideas.", url: "/case-studies" },
};

export default function CaseStudiesPage() {
  return <main><SubHeader/><Breadcrumbs items={[{label:"Home",href:"/"},{label:"Field Notes"}]}/><section className="caseHero shell"><small>FIELD NOTES · CASE STUDIES</small><h1>The decisions behind<br/><em>what we publish.</em></h1><p>We document the path from a real audience signal to a focused guide or product concept. If an experiment is still running, we say so. If there is no verified result yet, we do not manufacture one.</p></section><section className="caseStudy shell"><header><span>CASE 01</span><div><small>IN PROGRESS · DIGITAL STUDIO</small><h2>From a single-flower search signal to a focused PNG collection</h2><p>A transparent look at how a broad “floral PNG” search became a narrower product and content direction.</p></div></header><div className="caseColumns"><article><b>01 · THE SIGNAL</b><p>Single botanical elements on clean white or board-style backgrounds appeared repeatedly in relevant Pinterest results. Large, legible “PNG pack” framing also made the product type easier to understand at a glance.</p></article><article><b>02 · THE DECISION</b><p>Build a cohesive collection around a few related hero flowers, supporting leaves and small accents. Keep previews quiet enough that the transparent artwork remains the focus.</p></article><article><b>03 · THE OUTPUT</b><p>A Gumroad-ready collection concept, Pinterest creative direction and a repeatable publishing schedule with unique destination parameters for clean attribution.</p></article><article><b>04 · WHAT COMES NEXT</b><p>Measure saves, outbound clicks, Gumroad visits and conversion by creative. The experiment is ongoing, so this note makes no revenue or bestseller claim.</p></article></div><aside><strong>Evidence rule</strong><p>We publish a result only after the underlying analytics can support it. “In progress” is a valid outcome—not a reason to invent a success story.</p></aside></section><section className="caseCta"><div className="shell"><div><small>BUILDING SOMETHING DIGITAL?</small><h2>Explore the creator-friendly guides.</h2></div><Link className="primaryCta" href="/category/digital-studio">Visit Digital Studio</Link></div></section><SubFooter/></main>;
}
