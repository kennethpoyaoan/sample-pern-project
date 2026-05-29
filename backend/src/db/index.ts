import { drizzle } from "drizzle-orm/postgres-js";
import { neon } from "@neondatabase/serverless";
import { drizzle as drizzleNeon } from "drizzle-orm/neon-http";
import * as schema from "./schema";
import postgres from "postgres";

let _db: ReturnType<typeof createDb> | null = null;

function createDb() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not defined");
  }

  const isProduction =
    process.env.NODE_ENV === "production" || process.env.NODE_ENV === "staging";

  // Use Neon driver for production/staging, postgres driver for local development
  if (isProduction) {
    const sql = neon(databaseUrl);
    return drizzleNeon(sql, { schema });
  } else {
    const client = postgres(databaseUrl);
    return drizzle(client, { schema });
  }
}

// Lazy initialization - only create DB connection when actually accessed
export const db = new Proxy({} as ReturnType<typeof createDb>, {
  get(target, prop) {
    if (!_db) {
      _db = createDb();
    }
    return Reflect.get(_db, prop);
  },
});
