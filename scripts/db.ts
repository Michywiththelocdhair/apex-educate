// Shared database connection for the scripts in this folder (same rules as the website).
import { neon } from "@neondatabase/serverless";
import { drizzle as drizzleNeon } from "drizzle-orm/neon-http";
import { drizzle as drizzlePglite } from "drizzle-orm/pglite";
import { PGlite } from "@electric-sql/pglite";
import { mkdirSync } from "node:fs";
import * as schema from "../src/lib/db/schema.ts";

try { process.loadEnvFile(".env.local"); } catch {}

export function connect() {
  if (process.env.DATABASE_URL) return drizzleNeon(neon(process.env.DATABASE_URL), { schema });
  mkdirSync("./.data", { recursive: true });
  return drizzlePglite(new PGlite("./.data/local-db"), { schema }) as unknown as ReturnType<typeof drizzleNeon<typeof schema>>;
}
export { schema };
