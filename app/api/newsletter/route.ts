import { subscribeEmail } from "../../../db/data";
import { checkRateLimit, rateLimitResponse } from "../../security/rate-limit";
import { readJson, requestHasSafeOrigin } from "../../security/request";
import { newsletterSchema } from "../../security/validation";

export async function POST(request: Request) {
  if (!requestHasSafeOrigin(request)) return Response.json({ ok: false }, { status: 403 });
  const rate = await checkRateLimit(request, "newsletter", 5, 60 * 60);
  if (!rate.allowed) return rateLimitResponse(rate);
  const parsed = newsletterSchema.safeParse(await readJson(request, 8_000));
  if (!parsed.success) return Response.json({ ok: false }, { status: 400 });
  await subscribeEmail(parsed.data.email, parsed.data.source);
  return Response.json({ ok: true });
}
