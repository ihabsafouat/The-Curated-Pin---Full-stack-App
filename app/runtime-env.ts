export type SiteRuntimeEnv = {
  DB?: D1Database;
  ADMIN_EMAIL?: string;
  APP_ORIGIN?: string;
  DATABASE_URL?: string;
  JWT_SECRET?: string;
  RATE_LIMIT_SECRET?: string;
  NODE_ENV?: string;
  NEXT_PUBLIC_GA_ID?: string;
  NEXT_PUBLIC_SITE_URL?: string;
};

declare global {
  // Populated by the Worker entry before the request reaches the app router.
  // This keeps server modules portable while preserving server-only bindings.
  var __THE_CURATED_PIN_ENV__: SiteRuntimeEnv | undefined;
}

export function getSiteRuntimeEnv(): SiteRuntimeEnv {
  return globalThis.__THE_CURATED_PIN_ENV__ ?? {};
}

export function getRuntimeValue(key: keyof SiteRuntimeEnv): string | undefined {
  const bound = getSiteRuntimeEnv()[key];
  if (typeof bound === "string" && bound.length > 0) return bound;
  if (typeof process !== "undefined") {
    const value = process.env[String(key)];
    if (value) return value;
  }
  return undefined;
}
