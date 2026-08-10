import { notFound } from "next/navigation";
import { categoryInfo } from "../../content";
import { getPublishedArticles } from "../../../db/data";
import SubFooter from "../../components/SubFooter";
import SubHeader from "../../components/SubHeader";
import type { Metadata } from "next";
import Breadcrumbs from "../../components/Breadcrumbs";

export const dynamic = "force-dynamic";

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params;
  const category=categoryInfo[slug];
  if(!category) return {};
  return {title:`${category.name} Guides`,description:category.intro,alternates:{canonical:`/category/${slug}`},openGraph:{title:`${category.name} Guides | The Curated Pin`,description:category.intro,url:`/category/${slug}`}};
}

export default async function CategoryPage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const category=categoryInfo[slug];
  if(!category) notFound();
  const articles=await getPublishedArticles();
  const items=articles.filter((article)=>article.categorySlug===slug);
  const more=articles.filter((article)=>article.categorySlug!==slug).slice(0,3);
  return <main><SubHeader/><Breadcrumbs items={[{label:"Home",href:"/"},{label:category.name}]}/>
    <section className="categoryHero" style={{"--category-color":category.color} as React.CSSProperties}><div className="shell"><small>THE {category.name.toUpperCase()} EDIT</small><h1>{category.name}</h1><p>{category.intro}</p></div></section>
    <section className="listing shell"><div className="listingHead"><h2>Latest in {category.name}</h2><span>{items.length} curated guides</span></div><div className="listingGrid">{items.map((article)=><article key={article.slug}><a href={`/article/${article.slug}`}><img src={article.image} alt={`Preview for ${article.title}`}/></a><small>{article.category} · {article.readTime}</small><h3><a href={`/article/${article.slug}`}>{article.title}</a></h3><p>{article.dek}</p><a className="readMore" href={`/article/${article.slug}`}>Read guide →</a></article>)}</div></section>
    <aside className="moreSection"><div className="shell"><small>KEEP EXPLORING</small><h2>From another corner</h2><div>{more.map((article)=><a href={`/article/${article.slug}`} key={article.slug}><span>{article.category}</span><b>{article.title}</b><i>↗</i></a>)}</div></div></aside>
    <SubFooter/></main>
}
