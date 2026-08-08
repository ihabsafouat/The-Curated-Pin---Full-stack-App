import { createArticle, type ArticleInput } from "../../../../db/data";
import { writeAuditLog } from "../../../../db/auth";
import { categoryInfo } from "../../../content";
import { getCurrentUser, roleAtLeast } from "../../../security/auth";
import { checkRateLimit, clientIpHash, rateLimitResponse } from "../../../security/rate-limit";
import { csrfMatches, readForm, requestHasSafeOrigin } from "../../../security/request";
import { articleSchema } from "../../../security/validation";

function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 100);
}

export async function readArticleInput(form: FormData): Promise<ArticleInput | null> {
  const headings = form.getAll("sectionHeading").map(String);
  const bodies = form.getAll("sectionBody").map(String);
  const title = String(form.get("title") ?? "").trim();
  const parsed = articleSchema.safeParse({
    categorySlug: String(form.get("categorySlug") ?? ""),
    title,
    dek: String(form.get("dek") ?? ""),
    image: String(form.get("image") ?? ""),
    slug: slugify(String(form.get("slug") ?? "")) || slugify(title),
    readTime: String(form.get("readTime") ?? "6 min read"),
    status: form.get("status") === "published" ? "published" : "draft",
    seoTitle: String(form.get("seoTitle") ?? ""),
    seoDescription: String(form.get("seoDescription") ?? ""),
    affiliateUrl: String(form.get("affiliateUrl") ?? ""),
    affiliateLabel: String(form.get("affiliateLabel") ?? ""),
    sections: headings.map((heading, index) => ({ heading, body: bodies[index] ?? "" })),
  });
  if (!parsed.success) return null;
  const category = categoryInfo[parsed.data.categorySlug];
  if (!category) return null;
  return { ...parsed.data, category: category.name };
}

export async function POST(request: Request) {
  if (!requestHasSafeOrigin(request)) return new Response("Forbidden", { status: 403 });
  const rate = await checkRateLimit(request, "publisher:create", 30, 60 * 60);
  if (!rate.allowed) return rateLimitResponse(rate);
  const user = await getCurrentUser();
  if (!user || !roleAtLeast(user, "author")) return new Response("Unauthorized", { status: 401 });
  const form = await readForm(request);
  if (!form || !await csrfMatches(form.get("_csrf"))) return new Response("Invalid request", { status: 403 });
  const input = await readArticleInput(form);
  if (!input) return new Response("Please check the article fields.", { status: 400 });
  if (!roleAtLeast(user, "editor")) input.status = "draft";
  try {
    await createArticle(input, user.id);
    await writeAuditLog({ actorUserId: user.id, action: "article.create", targetType: "article", targetId: input.slug, ipHash: await clientIpHash(request) });
  } catch {
    return new Response("That slug is already in use.", { status: 409 });
  }
  return Response.redirect(new URL("/admin", request.url), 303);
}
