"use client";

import { useState } from "react";
import type { ManagedArticle } from "../../../db/data";
import type { UserRole } from "../../../db/types";

const categories = [
  ["Cats", "cats"], ["Dogs", "dogs"], ["Jewelry", "jewelry"], ["Nails", "nails"], ["Home & Decor", "home-and-decor"], ["Digital Studio", "digital-studio"],
];

export default function ArticleForm({ article, csrf, role }: { article?: ManagedArticle; csrf: string; role: UserRole }) {
  const [sections, setSections] = useState(article?.sections.length ? article.sections : [{ heading: "", body: "" }, { heading: "", body: "" }]);
  const action = article ? `/api/admin/articles/${article.id}` : "/api/admin/articles";
  const canPublish = role === "editor" || role === "admin";
  return <form className="editorForm" action={action} method="post"><input type="hidden" name="_csrf" value={csrf}/>
    <div className="editorBar"><div><small>{article ? "EDIT ARTICLE" : "NEW ARTICLE"}</small><h1>{article ? article.title : "Create a guide"}</h1></div><div><a href="/admin">Cancel</a><button type="submit">{article ? "Save changes" : "Create article"}</button></div></div>
    <div className="editorLayout"><div className="editorMain">
      <section className="editorCard"><h2>Story</h2><div className="field"><label>Title</label><input name="title" defaultValue={article?.title} required placeholder="A clear, useful article title"/></div><div className="field"><label>Short introduction</label><textarea name="dek" defaultValue={article?.dek} required rows={3} placeholder="What the reader will get from this guide."/></div><div className="fieldGrid"><div className="field"><label>Slug</label><input name="slug" defaultValue={article?.slug} placeholder="generated-from-title"/></div><div className="field"><label>Read time</label><input name="readTime" defaultValue={article?.readTime ?? "6 min read"}/></div></div><div className="field"><label>Hero image URL</label><input type="url" name="image" defaultValue={article?.image} required placeholder="https://…"/></div></section>
      <section className="editorCard"><div className="cardTitle"><div><h2>Article sections</h2><p>Keep each section focused on one useful idea.</p></div><button type="button" className="softButton" onClick={() => setSections([...sections, { heading: "", body: "" }])}>+ Add section</button></div>{sections.map((section, index) => <div className="sectionEditor" key={index}><div className="sectionNumber">0{index + 1}</div><div><div className="field"><label>Heading</label><input name="sectionHeading" defaultValue={section.heading} required/></div><div className="field"><label>Body</label><textarea name="sectionBody" defaultValue={section.body} rows={6} required/></div>{sections.length > 1 && <button type="button" className="removeSection" onClick={() => setSections(sections.filter((_, i) => i !== index))}>Remove section</button>}</div></div>)}</section>
      <section className="editorCard"><h2>Affiliate / product link</h2><p className="helper">Optional. Outbound clicks are tracked automatically in your dashboard.</p><div className="field"><label>Button label</label><input name="affiliateLabel" defaultValue={article?.affiliateLabel} placeholder="Shop the recommended cat tree"/></div><div className="field"><label>Destination URL</label><input type="url" name="affiliateUrl" defaultValue={article?.affiliateUrl} placeholder="https://gumroad.com/… or your affiliate URL"/></div></section>
    </div><aside className="editorSide">
      <section className="editorCard"><h2>Publishing</h2><div className="field"><label>Status</label><select name="status" defaultValue={canPublish ? article?.status ?? "draft" : "draft"}><option value="draft">Draft</option>{canPublish && <option value="published">Published</option>}</select>{!canPublish && <small className="fieldNote">Authors submit drafts; an editor or admin publishes them.</small>}</div><div className="field"><label>Category</label><select name="categorySlug" defaultValue={article?.categorySlug ?? "cats"}>{categories.map(([name, slug]) => <option value={slug} key={slug}>{name}</option>)}</select></div></section>
      <section className="editorCard"><h2>Search & Pinterest</h2><p className="helper">These fields help your article look intentional when discovered or shared.</p><div className="field"><label>SEO title</label><input name="seoTitle" defaultValue={article?.seoTitle} placeholder="Defaults to article title"/></div><div className="field"><label>Meta description</label><textarea name="seoDescription" defaultValue={article?.seoDescription} rows={5} maxLength={180} placeholder="A concise search description."/></div></section>
    </aside></div>
  </form>;
}
