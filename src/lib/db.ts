import "server-only";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

/*
 * One Prisma client per server instance. In development, hot reloads would create a new
 * client (and new connections) on every edit, so it is kept on globalThis.
 */
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is not set");
  // A small pool: Supabase's transaction pooler shares connections across all instances.
  return new PrismaClient({ adapter: new PrismaPg({ connectionString, max: 3 }) });
}

export function getDb(): PrismaClient {
  globalForPrisma.prisma ??= createClient();
  return globalForPrisma.prisma;
}
