import { defineConfig } from "drizzle-kit";

// Reads DATABASE_URL from .env.local. Without it, sets up the local database in .data/
try { process.loadEnvFile(".env.local"); } catch {}

export default process.env.DATABASE_URL
  ? defineConfig({ schema: "./src/lib/db/schema.ts", out: "./drizzle", dialect: "postgresql", dbCredentials: { url: process.env.DATABASE_URL } })
  : defineConfig({ schema: "./src/lib/db/schema.ts", out: "./drizzle", dialect: "postgresql", driver: "pglite", dbCredentials: { url: "./.data/local-db" } });
