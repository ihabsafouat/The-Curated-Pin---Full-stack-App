import { requireAdmin } from "../../../admin-auth";
import AdminHeader from "../../components/AdminHeader";
import ArticleForm from "../../components/ArticleForm";
import { getCsrfToken } from "../../../security/auth";

export const dynamic = "force-dynamic";

export default async function NewArticlePage() {
  const user = await requireAdmin("/admin/articles/new");
  return <main className="admin"><AdminHeader email={user.email} role={user.role}/><div className="adminShell"><ArticleForm csrf={await getCsrfToken()} role={user.role}/></div></main>;
}
