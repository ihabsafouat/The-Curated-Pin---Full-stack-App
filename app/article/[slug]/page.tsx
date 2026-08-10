import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getArticleBySlug, getPublishedArticles } from "../../../db/data";
import SubFooter from "../../components/SubFooter";
import SubHeader from "../../components/SubHeader";
import SaveActions from "../../components/SaveActions";
import { getCurrentUser } from "../../security/auth";
import Breadcrumbs from "../../components/Breadcrumbs";
import StructuredData from "../../components/StructuredData";
import { absoluteUrl, SITE_NAME } from "../../site";

export const dynamic = "force-dynamic";

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params;
  const article=await getArticleBySlug(slug);
  if(!article) return {};
  const title=article.seoTitle || article.title;
  const description=article.seoDescription || article.dek;
  return {title,description,alternates:{canonical:`/article/${article.slug}`},openGraph:{title,description,url:`/article/${article.slug}`,images:[{url:article.image,alt:`Featured image for ${article.title}`}],type:"article",publishedTime:article.publishedAt || undefined,modifiedTime:article.updatedAt},twitter:{card:"summary_large_image",title,description,images:[article.image]}};
}

export default async function ArticlePage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const article=await getArticleBySlug(slug);
  if(!article) notFound();
  const [allArticles,user]=await Promise.all([getPublishedArticles(),getCurrentUser()]);
  const related=allArticles.filter((item)=>item.categorySlug===article.categorySlug&&item.slug!==article.slug).slice(0,2);
  const articleSchema={"@context":"https://schema.org","@type":"Article",headline:article.title,description:article.seoDescription || article.dek,image:[article.image],datePublished:article.publishedAt || article.createdAt,dateModified:article.updatedAt,author:{"@type":"Organization",name:`${SITE_NAME} editors`},publisher:{"@type":"Organization",name:SITE_NAME,url:absoluteUrl("/")},mainEntityOfPage:absoluteUrl(`/article/${article.slug}`),articleSection:article.category};
  return <main><SubHeader/><Breadcrumbs items={[{label:"Home",href:"/"},{label:article.category,href:`/category/${article.categorySlug}`},{label:article.title}]}/><StructuredData data={articleSchema}/>
    <article className="articlePage" data-article-slug={article.slug}>
      <header className="articleTitle shell"><a href={`/category/${article.categorySlug}`}>{article.category}</a><h1>{article.title}</h1><p>{article.dek}</p><div><span>By The Curated Pin editors</span><span>{article.readTime}</span><span>Updated August 2026</span></div></header>
      <div className="articleHero shell"><img src={article.image} alt={`Featured image for ${article.title}`}/><span>Save-worthy ideas, carefully edited.</span></div>
      <div className="articleLayout shell"><aside><div><b>IN THIS GUIDE</b>{article.sections.map((section,i)=><a href={`#section-${i}`} key={section.heading}>{section.heading}</a>)}<a href={`/category/${article.categorySlug}`}>More {article.category} guides</a></div></aside><div className="articleBody"><p className="affiliateNote"><b>A quick note:</b> When a guide includes affiliate links, we label them clearly. If you buy through one, we may earn a commission at no extra cost to you. <a href="/editorial-policy">See how we choose recommendations.</a></p><p className="intro">{article.dek} Here is the useful, no-fuss version to keep in mind.</p>{article.sections.map((section,i)=><section id={`section-${i}`} key={section.heading}><span>0{i+1}</span><h2>{section.heading}</h2><p>{section.body}</p></section>)}{related[0]&&<aside className="internalLinkCard"><small>KEEP EXPLORING</small><h3>{related[0].title}</h3><p>{related[0].dek}</p><a href={`/article/${related[0].slug}`}>Read the related guide →</a></aside>}{article.affiliateUrl&&<aside className="affiliateCta"><small>CURATED FIND · AFFILIATE LINK</small><h3>{article.affiliateLabel || "Explore the recommendation"}</h3><p>Selected to complement this guide. If you buy through this link, we may earn a commission at no extra cost to you.</p><a href={article.affiliateUrl} target="_blank" rel="nofollow sponsored noopener">{article.affiliateLabel || "View recommendation"} ↗</a></aside>}<div className="saveBox"><small>THE QUICK SAVE</small><h3>Keep the idea, skip the overwhelm.</h3><p>Add this guide to your favorites or your read-later list so it&apos;s easy to find again.</p><SaveActions slug={article.slug} signedIn={Boolean(user)}/></div></div></div>
    </article>
    {related.length>0&&<section className="related shell"><small>MORE IN {article.category.toUpperCase()}</small><h2>Keep reading</h2><div>{related.map((item)=><a href={`/article/${item.slug}`} key={item.slug}><img src={item.image} alt={`Preview for ${item.title}`}/><span>{item.title}</span></a>)}</div></section>}
    <SubFooter/></main>
}
