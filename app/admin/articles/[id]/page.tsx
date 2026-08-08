import { notFound } from "next/navigation";
import { requireAdmin } from "../../../admin-auth";
import { getAdminArticleById } from "../../../../db/data";
import AdminHeader from "../../components/AdminHeader";
import ArticleForm from "../../components/ArticleForm";
import { getCsrfToken, roleAtLeast } from "../../../security/auth";

export const dynamic = "force-dynamic";

export default async function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireAdmin(`/admin/articles/${id}`);
  const article = await getAdminArticleById(Number(id));
  if (!article || (!roleAtLeast(user, "editor") && article.authorId !== user.id)) notFound();
  return <main className="admin"><AdminHeader email={user.email} role={user.role}/><div className="adminShell"><ArticleForm article={article} csrf={await getCsrfToken()} role={user.role}/></div></main>;
}
