import { getPublishedArticles } from "../db/data";
import { InlineNewsletter } from "./components/NewsletterSignup";
import Link from "next/link";
import AccountLink from "./components/AccountLink";

export const dynamic = "force-dynamic";

const categories = [
  ["Cats", "Care, behavior & happy homes", "#efdcd3", "C"],
  ["Dogs", "Training, care & everyday life", "#dce6d5", "D"],
  ["Jewelry", "Styling, gifting & smart guides", "#eee1b7", "◇"],
  ["Nails", "Wearable ideas & seasonal edits", "#ead4da", "✦"],
  ["Home & Decor", "Beautiful rooms that work", "#d6e1dc", "⌂"],
  ["Digital Studio", "PNGs, printables & creator tips", "#dbd7e9", "↗"],
];

const slug = (name: string) => name.toLowerCase().replaceAll(" ", "-").replace("&", "and");

function Arrow() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 7l5 5-5 5" /></svg>; }
function Search() { return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>; }

function Brand() {
  return <Link className="brand" href="/" aria-label="The Curated Pin home"><span className="brandmark"><i/><i/><i/></span><span>The Curated Pin</span></Link>;
}

export default async function Home() {
  const allArticles = await getPublishedArticles();
  const feature = allArticles.find((item) => item.slug === "soft-french-nails") ?? allArticles[0];
  const sideStories = [allArticles.find((item) => item.slug === "15-minute-dog-training-routine"), allArticles.find((item) => item.slug === "small-space-details")].filter(Boolean) as typeof allArticles;
  const latest = allArticles.slice(0, 3);
  if (!feature) return null;
  return <main>
    <div className="announcement"><b>THE WEEKEND EDIT</b><span>Small ideas that make everyday life better.</span><a href="#newsletter">Join the list →</a></div>

    <header className="header">
      <div className="headerTop shell">
        <Brand />
        <form className="search" action="/search" role="search"><Search/><input name="q" aria-label="Search articles" placeholder="Search guides, ideas & edits"/><kbd>⌘ K</kbd></form>
        <div className="headerActions"><AccountLink/><a className="darkButton" href="#newsletter">Get the weekly edit</a></div>
        <details className="mobileMenu"><summary aria-label="Open menu">☰</summary><nav>{categories.map(([name]) => <a key={name} href={`/category/${slug(name)}`}>{name}</a>)}<a href="/saved">♡ Saved</a><AccountLink compact/></nav></details>
      </div>
      <nav className="nav shell" aria-label="Main categories">{categories.map(([name]) => <a key={name} href={`/category/${slug(name)}`}>{name}</a>)}<a href="#latest">Latest</a><a href="/saved">♡ Saved</a><span className="mobileAccount"><AccountLink compact/></span></nav>
    </header>

    <section className="hero shell">
      <p className="eyebrow"><i/> THE CURATED EDIT</p>
      <div className="heroTitle"><h1>Ideas worth saving.<br/><em>Guides worth using.</em></h1><p>Thoughtful finds for pets, personal style, beautiful homes and creative side projects—edited to help you spend less time scrolling and more time enjoying.</p></div>

      <div className="featured">
        <a className="lead" href={`/article/${feature.slug}`}>
          <div className="photo"><img src={feature.image} alt="Soft neutral French manicure"/><span>Editor&apos;s pick</span></div>
          <div className="leadCopy"><small>{feature.category}</small><h2>{feature.title}</h2><p>{feature.dek}</p><b>Read the guide <Arrow/></b></div>
        </a>
        <div className="sideList">{sideStories.map((story) => <a className="side" href={`/article/${story.slug}`} key={story.title}><img src={story.image} alt=""/><div><small>{story.category}</small><h3>{story.title}</h3><p>Practical ideas, carefully edited for real life.</p><b>↗</b></div></a>)}</div>
      </div>
    </section>

    <div className="trust"><div className="shell"><span><b>01</b> Practical, save-worthy guides</span><span><b>02</b> Clear affiliate disclosure</span><span><b>03</b> Reader-first recommendations</span></div></div>

    <section className="section shell" id="latest">
      <div className="sectionHead"><div><small>FRESHLY CURATED</small><h2>New this week</h2></div><a href="#departments">See all stories <Arrow/></a></div>
      <div className="storyGrid">{latest.map((story, i) => <article key={story.title}><a className="storyImage" href={`/article/${story.slug}`}><img src={story.image} alt=""/><b>0{i+1}</b></a><small>{story.category}</small><h3><a href={`/article/${story.slug}`}>{story.title}</a></h3><div className="meta"><span>{story.readTime}</span><a href="/saved">Saved library →</a></div></article>)}</div>
    </section>

    <section className="departments" id="departments"><div className="shell">
      <div className="sectionHead light"><div><small>EXPLORE YOUR WAY</small><h2>Find your corner</h2></div><p>Six distinct departments. One calm, carefully edited place to browse them.</p></div>
      <div className="categoryGrid">{categories.map(([name, desc, color, mark], i) => <a className="category" href={`/category/${slug(name)}`} key={name} style={{"--tint": color} as React.CSSProperties}><span>0{i+1}</span><i>{mark}</i><h3>{name}</h3><p>{desc}</p><b>Browse <Arrow/></b></a>)}</div>
    </div></section>

    <section className="shop shell">
      <div className="shopIntro"><small>THE CURATED SHOP</small><h2>Useful things,<br/><em>beautifully chosen.</em></h2><p>Our own digital downloads alongside carefully selected finds we genuinely think fit the guide.</p><blockquote>Some shop links may earn us a commission at no extra cost to you. We always label them clearly.</blockquote><a href="#newsletter">Get new finds first <Arrow/></a></div>
      <div className="products">
        <div className="product large"><div className="productArt floral"><span>PNG</span><i>✿</i><i>❀</i></div><small>DIGITAL DOWNLOAD</small><h3>Floral PNG Collection</h3><p>High-resolution transparent artwork for your next creative project.</p><b>Coming to Gumroad <Arrow/></b></div>
        <div className="product"><div className="productArt guide"><span>GUIDE</span><i>◇</i></div><small>ORIGINAL</small><h3>Jewelry Styling Mini Guide</h3><p>A simple visual guide to easier everyday styling.</p><b>Coming soon <Arrow/></b></div>
      </div>
    </section>

    <section className="newsletter" id="newsletter"><div className="shell"><div><small>A BETTER KIND OF INBOX</small><h2>The Sunday Save</h2><p>Five good ideas. One useful guide. Zero inbox clutter. A small edit of what&apos;s worth keeping, sent once a week.</p></div><InlineNewsletter/></div></section>

    <footer><div className="footerGrid shell"><div><Brand/><p>A thoughtful edit for everyday life.</p></div><div><h4>Explore</h4><Link href="/category/cats">Cats</Link><Link href="/category/dogs">Dogs</Link><Link href="/category/home-and-decor">Home & Decor</Link></div><div><h4>Style</h4><Link href="/category/jewelry">Jewelry</Link><Link href="/category/nails">Nails</Link><Link href="/category/digital-studio">Digital Studio</Link></div><div><h4>About</h4><a href="/saved">Saved guides</a><a href="#disclosure">Affiliate disclosure</a><a href="mailto:hello@thecuratedpin.com">Contact</a><a href="/admin/login">Publisher login</a></div></div><div className="footerBottom shell" id="disclosure"><span>© 2026 The Curated Pin</span><span>Independent editorial • Some links may be affiliate links.</span><span>Privacy · Terms</span></div></footer>
  </main>;
}
