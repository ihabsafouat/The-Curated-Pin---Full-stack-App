import { articles as seedArticles, type Article } from "../app/content";
import { execute, executeBatch, queryOne, queryRows } from "./client";
import type { AnalyticsSummary, ArticleInput, ManagedArticle } from "./types";

export type { AnalyticsSummary, ArticleInput, ManagedArticle } from "./types";

type ArticleRow = {
  id: number;
  author_id: string | null;
  slug: string;
  category: string;
  category_slug: string;
  title: string;
  dek: string;
  image: string;
  read_time: string;
  sections_json: string | Article["sections"];
  status: string;
  seo_title: string;
  seo_description: string;
  affiliate_url: string;
  affiliate_label: string;
  created_at: string | Date;
  updated_at: string | Date;
  published_at: string | Date | null;
};

function dateString(value: string | Date | null): string | null {
  if (!value) return null;
  return value instanceof Date ? value.toISOString() : String(value);
}

function rowToArticle(row: ArticleRow): ManagedArticle {
  let sections: Article["sections"] = [];
  try {
    const parsed = typeof row.sections_json === "string" ? JSON.parse(row.sections_json) : row.sections_json;
    if (Array.isArray(parsed)) sections = parsed;
  } catch {}
  return {
    id: Number(row.id),
    authorId: row.author_id ?? null,
    slug: row.slug,
    category: row.category,
    categorySlug: row.category_slug,
    title: row.title,
    dek: row.dek,
    image: row.image,
    readTime: row.read_time,
    sections,
    status: row.status === "published" ? "published" : "draft",
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    affiliateUrl: row.affiliate_url,
    affiliateLabel: row.affiliate_label,
    createdAt: dateString(row.created_at) ?? "",
    updatedAt: dateString(row.updated_at) ?? "",
    publishedAt: dateString(row.published_at),
  };
}

async function ensureSeeded() {
  const marker = await queryOne<{ value: string }>(
    "SELECT value FROM site_meta WHERE key = ? LIMIT 1",
    ["seed_articles_v1"],
  );
  if (marker) return;

  const now = Date.now();
  const statements = seedArticles.map((article, index) => {
    const publishedAt = new Date(now - (index + 2) * 86_400_000).toISOString();
    return {
      text: `INSERT INTO articles
        (slug, category, category_slug, title, dek, image, read_time, sections_json, status, seo_title, seo_description, affiliate_url, affiliate_label, created_at, updated_at, published_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'published', ?, ?, '', '', ?, ?, ?)
        ON CONFLICT(slug) DO NOTHING`,
      params: [
        article.slug,
        article.category,
        article.categorySlug,
        article.title,
        article.dek,
        article.image,
        article.readTime,
        JSON.stringify(article.sections),
        article.title,
        article.dek,
        publishedAt,
        publishedAt,
        publishedAt,
      ],
    };
  });
  statements.push({
    text: "INSERT INTO site_meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
    params: ["seed_articles_v1", new Date().toISOString()],
  });
  await executeBatch(statements);
}

export async function getPublishedArticles(): Promise<ManagedArticle[]> {
  await ensureSeeded();
  const rows = await queryRows<ArticleRow>(
    "SELECT * FROM articles WHERE status = 'published' ORDER BY published_at DESC, id DESC",
  );
  return rows.map(rowToArticle);
}

export async function getArticleBySlug(slug: string): Promise<ManagedArticle | null> {
  await ensureSeeded();
  const row = await queryOne<ArticleRow>(
    "SELECT * FROM articles WHERE slug = ? AND status = 'published' LIMIT 1",
    [slug],
  );
  return row ? rowToArticle(row) : null;
}

export async function getAdminArticles(): Promise<ManagedArticle[]> {
  await ensureSeeded();
  const rows = await queryRows<ArticleRow>("SELECT * FROM articles ORDER BY updated_at DESC, id DESC");
  return rows.map(rowToArticle);
}

export async function getAdminArticleById(id: number): Promise<ManagedArticle | null> {
  await ensureSeeded();
  const row = await queryOne<ArticleRow>("SELECT * FROM articles WHERE id = ? LIMIT 1", [id]);
  return row ? rowToArticle(row) : null;
}

export async function createArticle(input: ArticleInput, authorId: string | null = null) {
  await ensureSeeded();
  const publishedAt = input.status === "published" ? new Date().toISOString() : null;
  await execute(
    `INSERT INTO articles
      (author_id, slug, category, category_slug, title, dek, image, read_time, sections_json, status, seo_title, seo_description, affiliate_url, affiliate_label, published_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      authorId,
      input.slug,
      input.category,
      input.categorySlug,
      input.title,
      input.dek,
      input.image,
      input.readTime,
      JSON.stringify(input.sections),
      input.status,
      input.seoTitle,
      input.seoDescription,
      input.affiliateUrl,
      input.affiliateLabel,
      publishedAt,
    ],
  );
}

export async function updateArticle(id: number, input: ArticleInput) {
  await ensureSeeded();
  const current = await getAdminArticleById(id);
  if (!current) return false;
  const publishedAt = input.status === "published" ? current.publishedAt ?? new Date().toISOString() : null;
  const changed = await execute(
    `UPDATE articles SET slug = ?, category = ?, category_slug = ?, title = ?, dek = ?, image = ?, read_time = ?, sections_json = ?, status = ?, seo_title = ?, seo_description = ?, affiliate_url = ?, affiliate_label = ?, updated_at = CURRENT_TIMESTAMP, published_at = ?
     WHERE id = ?`,
    [
      input.slug,
      input.category,
      input.categorySlug,
      input.title,
      input.dek,
      input.image,
      input.readTime,
      JSON.stringify(input.sections),
      input.status,
      input.seoTitle,
      input.seoDescription,
      input.affiliateUrl,
      input.affiliateLabel,
      publishedAt,
      id,
    ],
  );
  return changed > 0;
}

export async function deleteArticle(id: number) {
  await ensureSeeded();
  await execute("DELETE FROM articles WHERE id = ?", [id]);
}

export async function subscribeEmail(email: string, source: string) {
  const normalized = email.trim().toLowerCase();
  await execute(
    `INSERT INTO newsletter_subscribers (email, status, source) VALUES (?, 'subscribed', ?)
     ON CONFLICT(email) DO UPDATE SET status = 'subscribed', source = excluded.source`,
    [normalized, source.slice(0, 40)],
  );
}

export async function getNewsletterSubscribers() {
  const rows = await queryRows<{ email: string; source: string; created_at: string | Date }>(
    "SELECT email, source, created_at FROM newsletter_subscribers WHERE status = 'subscribed' ORDER BY created_at DESC",
  );
  return rows.map((row) => ({ ...row, created_at: dateString(row.created_at) ?? "" }));
}

const trackableEvents = new Set(["page_view", "outbound_click", "favorite", "read_later", "search"]);

export async function trackEvent(event: {
  eventType: string;
  articleSlug?: string;
  targetUrl?: string;
  targetLabel?: string;
  source?: string;
  campaign?: string;
  searchQuery?: string;
}) {
  if (!trackableEvents.has(event.eventType)) return false;
  const cut = (value: string | undefined, max: number) => value?.trim().slice(0, max) || null;
  await execute(
    `INSERT INTO analytics_events (event_type, article_slug, target_url, target_label, source, campaign, search_query)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      event.eventType,
      cut(event.articleSlug, 120),
      cut(event.targetUrl, 700),
      cut(event.targetLabel, 180),
      cut(event.source, 120),
      cut(event.campaign, 160),
      cut(event.searchQuery, 200),
    ],
  );
  return true;
}

export async function getAnalyticsSummary(): Promise<AnalyticsSummary> {
  await ensureSeeded();
  const [totalsRow, subRow, articleRows, linkRows, searchRows, sourceRows, statusRows] = await Promise.all([
    queryOne<{ views: number | string | null; clicks: number | string | null; saves: number | string | null }>(`SELECT
      SUM(CASE WHEN event_type = 'page_view' THEN 1 ELSE 0 END) AS views,
      SUM(CASE WHEN event_type = 'outbound_click' THEN 1 ELSE 0 END) AS clicks,
      SUM(CASE WHEN event_type IN ('favorite','read_later') THEN 1 ELSE 0 END) AS saves
      FROM analytics_events`),
    queryOne<{ subscribers: number | string }>(
      "SELECT COUNT(*) AS subscribers FROM newsletter_subscribers WHERE status = 'subscribed'",
    ),
    queryRows<{ slug: string; title: string; views: number | string }>(`SELECT e.article_slug AS slug, COALESCE(a.title, e.article_slug) AS title, COUNT(*) AS views
      FROM analytics_events e LEFT JOIN articles a ON a.slug = e.article_slug
      WHERE e.event_type = 'page_view' AND e.article_slug IS NOT NULL
      GROUP BY e.article_slug, a.title ORDER BY views DESC LIMIT 6`),
    queryRows<{ url: string; label: string; clicks: number | string }>(`SELECT COALESCE(target_url,'') AS url, COALESCE(target_label,'External link') AS label, COUNT(*) AS clicks
      FROM analytics_events WHERE event_type = 'outbound_click' AND target_url IS NOT NULL
      GROUP BY target_url, target_label ORDER BY clicks DESC LIMIT 6`),
    queryRows<{ query: string; searches: number | string }>(`SELECT search_query AS query, COUNT(*) AS searches FROM analytics_events
      WHERE event_type = 'search' AND search_query IS NOT NULL GROUP BY search_query ORDER BY searches DESC LIMIT 6`),
    queryRows<{ source: string; views: number | string }>(`SELECT COALESCE(source,'Direct / other') AS source, COUNT(*) AS views FROM analytics_events
      WHERE event_type = 'page_view' GROUP BY source ORDER BY views DESC LIMIT 6`),
    queryRows<{ status: string; count: number | string }>("SELECT status, COUNT(*) AS count FROM articles GROUP BY status"),
  ]);
  const statusMap = Object.fromEntries(statusRows.map((row) => [row.status, Number(row.count)]));
  return {
    totals: {
      views: Number(totalsRow?.views ?? 0),
      clicks: Number(totalsRow?.clicks ?? 0),
      saves: Number(totalsRow?.saves ?? 0),
      subscribers: Number(subRow?.subscribers ?? 0),
      published: Number(statusMap.published ?? 0),
      drafts: Number(statusMap.draft ?? 0),
    },
    topArticles: articleRows.map((row) => ({ ...row, views: Number(row.views) })),
    topLinks: linkRows.map((row) => ({ ...row, clicks: Number(row.clicks) })),
    topSearches: searchRows.map((row) => ({ ...row, searches: Number(row.searches) })),
    topSources: sourceRows.map((row) => ({ ...row, views: Number(row.views) })),
  };
}

export async function getSavedSlugs(userId: string, kind?: "favorite" | "read_later") {
  const rows = kind
    ? await queryRows<{ article_slug: string; kind: "favorite" | "read_later" }>(
        `SELECT a.slug AS article_slug, s.kind FROM saved_articles s
         JOIN articles a ON a.id = s.article_id WHERE s.user_id = ? AND s.kind = ? ORDER BY s.created_at DESC`,
        [userId, kind],
      )
    : await queryRows<{ article_slug: string; kind: "favorite" | "read_later" }>(
        `SELECT a.slug AS article_slug, s.kind FROM saved_articles s
         JOIN articles a ON a.id = s.article_id WHERE s.user_id = ? ORDER BY s.created_at DESC`,
        [userId],
      );
  return rows;
}

export async function setSavedArticle(
  userId: string,
  slug: string,
  kind: "favorite" | "read_later",
  saved: boolean,
) {
  const article = await queryOne<{ id: number }>(
    "SELECT id FROM articles WHERE slug = ? AND status = 'published' LIMIT 1",
    [slug],
  );
  if (!article) return false;
  if (saved) {
    await execute(
      `INSERT INTO saved_articles (user_id, article_id, kind) VALUES (?, ?, ?)
       ON CONFLICT(user_id, article_id, kind) DO NOTHING`,
      [userId, article.id, kind],
    );
  } else {
    await execute("DELETE FROM saved_articles WHERE user_id = ? AND article_id = ? AND kind = ?", [
      userId,
      article.id,
      kind,
    ]);
  }
  return true;
}
