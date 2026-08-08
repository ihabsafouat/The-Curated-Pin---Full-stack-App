import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getArticleBySlug, getPublishedArticles } from "../../../db/data";
import SubFooter from "../../components/SubFooter";
import SubHeader from "../../components/SubHeader";
import SaveActions from "../../components/SaveActions";
import { getCurrentUser } from "../../security/auth";

export const dynamic = "force-dynamic";

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params;
  const article=await getArticleBySlug(slug);
  if(!article) return {};
  return {title:`${article.seoTitle || article.title} | The Curated Pin`,description:article.seoDescription || article.dek,openGraph:{title:article.seoTitle || article.title,description:article.seoDescription || article.dek,images:[article.image],type:"article"}};
}

export default async function ArticlePage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const article=await getArticleBySlug(slug);
  if(!article) notFound();
  const [allArticles,user]=await Promise.all([getPublishedArticles(),getCurrentUser()]);
  const related=allArticles.filter((item)=>item.categorySlug===article.categorySlug&&item.slug!==article.slug).slice(0,2);
  return <main><SubHeader/>
    <article className="articlePage" data-article-slug={article.slug}>
      <header className="articleTitle shell"><a href={`/category/${article.categorySlug}`}>{article.category}</a><h1>{article.title}</h1><p>{article.dek}</p><div><span>By The Curated Pin editors</span><span>{article.readTime}</span><span>Updated August 2026</span></div></header>
      <div className="articleHero shell"><img src={article.image} alt=""/><span>Save-worthy ideas, carefully edited.</span></div>
      <div className="articleLayout shell"><aside><div><b>IN THIS GUIDE</b>{article.sections.map((section,i)=><a href={`#section-${i}`} key={section.heading}>{section.heading}</a>)}</div></aside><div className="articleBody"><p className="affiliateNote"><b>A quick note:</b> When a guide includes affiliate links, we label them clearly. If you buy through one, we may earn a commission at no extra cost to you.</p><p className="intro">{article.dek} Here is the useful, no-fuss version to keep in mind.</p>{article.sections.map((section,i)=><section id={`section-${i}`} key={section.heading}><span>0{i+1}</span><h2>{section.heading}</h2><p>{section.body}</p></section>)}{article.affiliateUrl&&<aside className="affiliateCta"><small>CURATED FIND · AFFILIATE LINK</small><h3>{article.affiliateLabel || "Explore the recommendation"}</h3><p>Selected to complement this guide. If you buy through this link, we may earn a commission at no extra cost to you.</p><a href={article.affiliateUrl} target="_blank" rel="nofollow sponsored noopener">{article.affiliateLabel || "View recommendation"} ↗</a></aside>}<div className="saveBox"><small>THE QUICK SAVE</small><h3>Keep the idea, skip the overwhelm.</h3><p>Add this guide to your favorites or your read-later list so it&apos;s easy to find again.</p><SaveActions slug={article.slug} signedIn={Boolean(user)}/></div></div></div>
    </article>
    {related.length>0&&<section className="related shell"><small>MORE IN {article.category.toUpperCase()}</small><h2>Keep reading</h2><div>{related.map((item)=><a href={`/article/${item.slug}`} key={item.slug}><img src={item.image} alt=""/><span>{item.title}</span></a>)}</div></section>}
    <SubFooter/></main>
}
