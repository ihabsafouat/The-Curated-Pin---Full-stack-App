import { trackEvent } from "../../../db/data";
import { checkRateLimit, rateLimitResponse } from "../../security/rate-limit";
import { readJson, requestHasSafeOrigin } from "../../security/request";
import { trackingSchema } from "../../security/validation";

export async function POST(request: Request) {
  if (!requestHasSafeOrigin(request)) return Response.json({ ok: false }, { status: 403 });
  const rate = await checkRateLimit(request, "analytics", 120, 60);
  if (!rate.allowed) return rateLimitResponse(rate);
  const parsed = trackingSchema.safeParse(await readJson(request, 12_000));
  if (!parsed.success) return Response.json({ ok: false }, { status: 400 });
  const ok = await trackEvent(parsed.data);
  return Response.json({ ok }, { status: ok ? 200 : 400 });
}
