import { z } from "zod";
import { userRoles } from "../../db/types";

const normalizedEmail = z
  .string()
  .trim()
  .toLowerCase()
  .email()
  .max(254);

const password = z
  .string()
  .min(12)
  .max(128)
  .regex(/[a-z]/)
  .regex(/[A-Z]/)
  .regex(/[0-9]/)
  .regex(/[^A-Za-z0-9]/);

export const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: normalizedEmail,
  password,
  acceptTerms: z.literal(true),
});

export const loginSchema = z.object({
  email: normalizedEmail,
  password: z.string().min(1).max(128),
});

export const newsletterSchema = z.object({
  email: normalizedEmail,
  source: z.string().trim().max(40).default("website"),
});

const safeExternalUrl = z
  .string()
  .trim()
  .max(2000)
  .refine((value) => {
    if (!value) return true;
    try {
      return ["http:", "https:"].includes(new URL(value).protocol);
    } catch {
      return false;
    }
  });

export const trackingSchema = z.object({
  eventType: z.enum(["page_view", "outbound_click", "favorite", "read_later", "search"]),
  articleSlug: z.string().trim().regex(/^[a-z0-9-]+$/).max(120).optional(),
  targetUrl: safeExternalUrl.optional(),
  targetLabel: z.string().trim().max(180).optional(),
  source: z.string().trim().max(120).optional(),
  campaign: z.string().trim().max(160).optional(),
  searchQuery: z.string().trim().max(200).optional(),
});

export const saveSchema = z.object({
  slug: z.string().trim().regex(/^[a-z0-9-]+$/).max(120),
  kind: z.enum(["favorite", "read_later"]),
  saved: z.boolean(),
});

export const roleSchema = z.object({ role: z.enum(userRoles) });

export const articleSchema = z.object({
  categorySlug: z.enum(["cats", "dogs", "jewelry", "nails", "home-and-decor", "digital-studio"]),
  title: z.string().trim().min(4).max(180),
  dek: z.string().trim().min(20).max(700),
  image: safeExternalUrl.refine(Boolean),
  slug: z.string().trim().regex(/^[a-z0-9-]*$/).max(100),
  readTime: z.string().trim().min(3).max(30),
  status: z.enum(["draft", "published"]),
  seoTitle: z.string().trim().max(180),
  seoDescription: z.string().trim().max(180),
  affiliateUrl: safeExternalUrl,
  affiliateLabel: z.string().trim().max(160),
  sections: z.array(z.object({ heading: z.string().trim().min(2).max(180), body: z.string().trim().min(20).max(6000) })).min(1).max(12),
});
