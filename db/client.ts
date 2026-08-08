import type { Pool as PoolType } from "pg";
import { getRuntimeValue, getSiteRuntimeEnv } from "../app/runtime-env";

type QueryParams = readonly unknown[];
type Statement = { text: string; params?: QueryParams };

let pool: PoolType | null = null;
let poolPromise: Promise<PoolType> | null = null;

export function databaseEngine(): "postgres" | "d1" {
  return getRuntimeValue("DATABASE_URL") ? "postgres" : "d1";
}

async function getPostgresPool(): Promise<PoolType> {
  if (pool) return pool;
  if (!poolPromise) {
    poolPromise = import("pg").then(({ Pool }) => {
      const connectionString = getRuntimeValue("DATABASE_URL");
      if (!connectionString) throw new Error("DATABASE_URL is not configured.");
      pool = new Pool({ connectionString, max: 8, idleTimeoutMillis: 30_000 });
      return pool;
    });
  }
  return poolPromise;
}

function postgresPlaceholders(text: string): string {
  let index = 0;
  return text.replace(/\?/g, () => `$${++index}`);
}

function getD1(): D1Database {
  const db = getSiteRuntimeEnv().DB;
  if (!db) {
    throw new Error(
      "No database is configured. Set DATABASE_URL for PostgreSQL or provide the Cloudflare D1 DB binding.",
    );
  }
  return db;
}

export async function queryRows<T>(text: string, params: QueryParams = []): Promise<T[]> {
  if (databaseEngine() === "postgres") {
    const result = await (await getPostgresPool()).query(postgresPlaceholders(text), [...params]);
    return result.rows as T[];
  }
  const result = await getD1().prepare(text).bind(...params).all<T>();
  return result.results;
}

export async function queryOne<T>(text: string, params: QueryParams = []): Promise<T | null> {
  const rows = await queryRows<T>(text, params);
  return rows[0] ?? null;
}

export async function execute(text: string, params: QueryParams = []): Promise<number> {
  if (databaseEngine() === "postgres") {
    const result = await (await getPostgresPool()).query(postgresPlaceholders(text), [...params]);
    return result.rowCount ?? 0;
  }
  const result = await getD1().prepare(text).bind(...params).run();
  return Number(result.meta.changes ?? 0);
}

export async function executeBatch(statements: Statement[]): Promise<void> {
  if (!statements.length) return;
  if (databaseEngine() === "postgres") {
    const client = await (await getPostgresPool()).connect();
    try {
      await client.query("BEGIN");
      for (const statement of statements) {
        await client.query(postgresPlaceholders(statement.text), [...(statement.params ?? [])]);
      }
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
    return;
  }
  const d1 = getD1();
  await d1.batch(statements.map(({ text, params = [] }) => d1.prepare(text).bind(...params)));
}
