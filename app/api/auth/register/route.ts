import { createUser, findUserByEmail, writeAuditLog } from "../../../../db/auth";
import { getRuntimeValue } from "../../../runtime-env";
import { issueAuthSession, authIsConfigured } from "../../../security/auth";
import { hashPassword } from "../../../security/password";
import { checkRateLimit, clientIpHash, rateLimitResponse } from "../../../security/rate-limit";
import { readJson, requestHasSafeOrigin } from "../../../security/request";
import { registerSchema } from "../../../security/validation";

export async function POST(request: Request) {
  if (!requestHasSafeOrigin(request)) return Response.json({ ok: false }, { status: 403 });
  if (!authIsConfigured()) return Response.json({ ok: false, error: "Account access is not configured." }, { status: 503 });
  const rate = await checkRateLimit(request, "auth:register", 3, 60 * 60);
  if (!rate.allowed) return rateLimitResponse(rate);
  const parsed = registerSchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return Response.json({ ok: false, error: "Please check every field and use a stronger password." }, { status: 400 });
  }
  const { name, email, password } = parsed.data;
  if (await findUserByEmail(email)) {
    return Response.json({ ok: false, error: "An account with this email cannot be created." }, { status: 409 });
  }
  try {
    const adminEmail = getRuntimeValue("ADMIN_EMAIL")?.trim().toLowerCase();
    const verifiedPlatformEmail = request.headers.get("oai-authenticated-user-email")?.trim().toLowerCase();
    const user = await createUser({
      id: crypto.randomUUID(),
      name,
      email,
      passwordHash: await hashPassword(password),
      role: adminEmail && email === adminEmail && verifiedPlatformEmail === email ? "admin" : "reader",
    });
    const safe = await issueAuthSession(user, request);
    await writeAuditLog({ actorUserId: user.id, action: "auth.register", targetType: "user", targetId: user.id, ipHash: await clientIpHash(request) });
    return Response.json({ ok: true, user: safe }, { status: 201 });
  } catch {
    return Response.json({ ok: false, error: "The account could not be created." }, { status: 409 });
  }
}
