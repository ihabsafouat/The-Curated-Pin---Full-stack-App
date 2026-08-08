import { execute, queryOne, queryRows } from "./client";
import type { SafeUser, UserRole } from "./types";

type UserRow = {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  role: UserRole;
  status: "active" | "suspended";
  token_version: number;
  created_at: string | Date;
};

export type UserWithPassword = SafeUser & { passwordHash: string };

function dateString(value: string | Date): string {
  return value instanceof Date ? value.toISOString() : String(value);
}

function mapUser(row: UserRow): UserWithPassword {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    passwordHash: row.password_hash,
    role: row.role,
    status: row.status,
    tokenVersion: Number(row.token_version),
    createdAt: dateString(row.created_at),
  };
}

export async function findUserByEmail(email: string): Promise<UserWithPassword | null> {
  const row = await queryOne<UserRow>("SELECT * FROM users WHERE email = ? LIMIT 1", [email]);
  return row ? mapUser(row) : null;
}

export async function findUserById(id: string): Promise<UserWithPassword | null> {
  const row = await queryOne<UserRow>("SELECT * FROM users WHERE id = ? LIMIT 1", [id]);
  return row ? mapUser(row) : null;
}

export async function createUser(input: {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
}): Promise<UserWithPassword> {
  const row = await queryOne<UserRow>(
    `INSERT INTO users (id, name, email, password_hash, role)
     VALUES (?, ?, ?, ?, ?) RETURNING *`,
    [input.id, input.name, input.email, input.passwordHash, input.role],
  );
  if (!row) throw new Error("Unable to create user.");
  return mapUser(row);
}

export async function listUsers(): Promise<SafeUser[]> {
  const rows = await queryRows<UserRow>("SELECT * FROM users ORDER BY created_at DESC");
  return rows.map((row) => {
    const user = mapUser(row);
    return { id: user.id, name: user.name, email: user.email, role: user.role, status: user.status, tokenVersion: user.tokenVersion, createdAt: user.createdAt };
  });
}

export async function setUserRole(userId: string, role: UserRole): Promise<SafeUser | null> {
  const row = await queryOne<UserRow>(
    `UPDATE users SET role = ?, token_version = token_version + 1, updated_at = CURRENT_TIMESTAMP
     WHERE id = ? RETURNING *`,
    [role, userId],
  );
  if (!row) return null;
  await execute("UPDATE refresh_sessions SET revoked_at = CURRENT_TIMESTAMP WHERE user_id = ? AND revoked_at IS NULL", [
    userId,
  ]);
  return mapUser(row);
}

export async function createRefreshSession(input: {
  id: string;
  userId: string;
  tokenHash: string;
  ipHash: string | null;
  userAgentHash: string | null;
  expiresAt: string;
}) {
  await execute(
    `INSERT INTO refresh_sessions (id, user_id, token_hash, ip_hash, user_agent_hash, expires_at)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [input.id, input.userId, input.tokenHash, input.ipHash, input.userAgentHash, input.expiresAt],
  );
}

export async function rotateRefreshSession(input: {
  id: string;
  userId: string;
  oldTokenHash: string;
  newTokenHash: string;
  expiresAt: string;
}): Promise<boolean> {
  const row = await queryOne<{ id: string }>(
    `UPDATE refresh_sessions SET token_hash = ?, expires_at = ?
     WHERE id = ? AND user_id = ? AND token_hash = ? AND revoked_at IS NULL AND expires_at > ?
     RETURNING id`,
    [input.newTokenHash, input.expiresAt, input.id, input.userId, input.oldTokenHash, new Date().toISOString()],
  );
  return Boolean(row);
}

export async function revokeRefreshSession(id: string, tokenHash: string) {
  await execute(
    "UPDATE refresh_sessions SET revoked_at = CURRENT_TIMESTAMP WHERE id = ? AND token_hash = ? AND revoked_at IS NULL",
    [id, tokenHash],
  );
}

export async function consumeRateLimitBucket(input: {
  bucketKey: string;
  scope: string;
  windowStart: number;
  expiresAt: string;
}): Promise<number> {
  const row = await queryOne<{ count: number | string }>(
    `INSERT INTO rate_limit_buckets (bucket_key, scope, window_start, count, expires_at)
     VALUES (?, ?, ?, 1, ?)
     ON CONFLICT(bucket_key, scope, window_start)
     DO UPDATE SET count = rate_limit_buckets.count + 1, expires_at = excluded.expires_at
     RETURNING count`,
    [input.bucketKey, input.scope, input.windowStart, input.expiresAt],
  );
  if (Math.random() < 0.01) {
    await execute("DELETE FROM rate_limit_buckets WHERE expires_at < ?", [new Date().toISOString()]).catch(() => {});
  }
  return Number(row?.count ?? 1);
}

export async function writeAuditLog(input: {
  actorUserId: string | null;
  action: string;
  targetType: string;
  targetId?: string | null;
  metadata?: Record<string, unknown>;
  ipHash?: string | null;
}) {
  await execute(
    `INSERT INTO audit_logs (actor_user_id, action, target_type, target_id, metadata_json, ip_hash)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      input.actorUserId,
      input.action.slice(0, 100),
      input.targetType.slice(0, 60),
      input.targetId?.slice(0, 120) ?? null,
      JSON.stringify(input.metadata ?? {}).slice(0, 4000),
      input.ipHash ?? null,
    ],
  );
}
