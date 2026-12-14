import { neon } from "@neondatabase/serverless";
import { drizzle as drizzleNeon, type NeonHttpDatabase } from "drizzle-orm/neon-http";
import * as schema from "./schema";

type DB = NeonHttpDatabase<typeof schema>;

// With DATABASE_URL set (Neon, on Vercel), we use the real database.
// Without it, on your laptop, we use a small local database stored in the .data folder,
// so you can try everything without setting anything up.
function connect(): DB {
  const url = process.env.DATABASE_URL;
  if (url) return drizzleNeon(neon(url), { schema });
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { PGlite } = require("@electric-sql/pglite");
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { drizzle } = require("drizzle-orm/pglite");
  require("node:fs").mkdirSync("./.data", { recursive: true });
  const g = globalThis as unknown as { __apexLocalDb?: DB };
  g.__apexLocalDb ??= drizzle(new PGlite("./.data/local-db"), { schema }) as DB;
  return g.__apexLocalDb;
}

export const db = connect();
export * from "./schema";
