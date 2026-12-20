import "dotenv/config";
import { defineConfig } from "prisma/config";

/*
 * Prisma CLI settings. Migrations use DIRECT_URL (Supabase session pooler, port 5432).
 * The running site uses DATABASE_URL (transaction pooler, port 6543) in src/lib/db.ts.
 * `prisma generate` needs no database, so the URL is optional here (Vercel builds only generate).
 */
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  ...(process.env.DIRECT_URL ? { datasource: { url: process.env.DIRECT_URL } } : {}),
});
