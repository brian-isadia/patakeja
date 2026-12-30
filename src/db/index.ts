import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

export type Database = PostgresJsDatabase<typeof schema>;

// Cache the client on globalThis in development to prevent
// exhausting PostgreSQL connections during Next.js hot reloads.
const globalForDb = globalThis as unknown as {
  conn?: postgres.Sql;
  db?: Database;
};

let productionDb: Database | null = null;

export function hasDatabaseUrl(): boolean {
  return Boolean(process.env.DATABASE_URL?.trim());
}

export function getDb(): Database | null {
  const connectionString = process.env.DATABASE_URL?.trim();
  if (!connectionString) return null;

  if (process.env.NODE_ENV !== "production") {
    if (!globalForDb.db) {
      const conn = globalForDb.conn ?? postgres(connectionString);
      globalForDb.conn = conn;
      globalForDb.db = drizzle(conn, { schema });
    }
    return globalForDb.db;
  }

  if (!productionDb) {
    const conn = postgres(connectionString);
    productionDb = drizzle(conn, { schema });
  }

  return productionDb;
}
