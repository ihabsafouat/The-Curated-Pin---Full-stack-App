import Link from "next/link";
import AccountLink from "./AccountLink";

export default function SubHeader() {
  const nav = [["Cats","cats"],["Dogs","dogs"],["Jewelry","jewelry"],["Nails","nails"],["Home & Decor","home-and-decor"],["Digital Studio","digital-studio"]];
  return <header className="subHeader"><div className="shell subTop"><Link className="brand" href="/"><span className="brandmark"><i/><i/><i/></span><span>The Curated Pin</span></Link><nav>{nav.map(([name,slug])=><a href={`/category/${slug}`} key={slug}>{name}</a>)}<a href="/case-studies">Field Notes</a><a href="/saved">♡ Saved</a></nav><div className="subActions"><a className="subSearch" href="/search" aria-label="Search">⌕</a><AccountLink compact/></div></div></header>;
}
