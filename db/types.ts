import type { Article } from "../app/content";

export const userRoles = ["reader", "author", "editor", "admin"] as const;
export type UserRole = (typeof userRoles)[number];

export type SafeUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: "active" | "suspended";
  tokenVersion: number;
  createdAt: string;
};

export type ManagedArticle = Article & {
  id: number;
  authorId: string | null;
  status: "draft" | "published";
  seoTitle: string;
  seoDescription: string;
  affiliateUrl: string;
  affiliateLabel: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
};

export type ArticleInput = Omit<
  ManagedArticle,
  "id" | "authorId" | "createdAt" | "updatedAt" | "publishedAt"
>;

export type AnalyticsSummary = {
  totals: {
    views: number;
    clicks: number;
    saves: number;
    subscribers: number;
    published: number;
    drafts: number;
  };
  topArticles: { slug: string; title: string; views: number }[];
  topLinks: { url: string; label: string; clicks: number }[];
  topSearches: { query: string; searches: number }[];
  topSources: { source: string; views: number }[];
};
