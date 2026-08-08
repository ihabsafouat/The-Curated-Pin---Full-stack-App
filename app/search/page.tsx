import { getPublishedArticles } from "../../db/data";
import SubFooter from "../components/SubFooter";
import SubHeader from "../components/SubHeader";

export const dynamic = "force-dynamic";

export default async function SearchPage({searchParams}:{searchParams:Promise<{q?:string}>}){
  const params=await searchParams;
  const query=(params.q??"").trim();
  const normalized=query.toLowerCase();
  const articles=await getPublishedArticles();
  const results=normalized?articles.filter(a=>`${a.title} ${a.dek} ${a.category}`.toLowerCase().includes(normalized)):articles;
  return <main><SubHeader/><section className="searchPage shell"><small>SEARCH THE EDIT</small><h1>Find a useful idea</h1><form action="/search"><input name="q" defaultValue={query} placeholder="Try “cats”, “nails” or “PNG”" autoFocus/><button type="submit">Search</button></form><div className="searchSummary">{query?<><b>{results.length}</b> result{results.length===1?"":"s"} for “{query}”</>:"Browse all guides"}</div><div className="searchResults">{results.map(a=><a href={`/article/${a.slug}`} key={a.slug}><img src={a.image} alt=""/><div><small>{a.category} · {a.readTime}</small><h2>{a.title}</h2><p>{a.dek}</p></div><b>↗</b></a>)}</div></section><SubFooter/></main>
}
