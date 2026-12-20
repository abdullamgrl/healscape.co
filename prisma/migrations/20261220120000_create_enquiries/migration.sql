-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "EnquiryStatus" AS ENUM ('NEW', 'CONTACTED', 'IN_PROGRESS', 'CLOSED', 'SPAM');

-- CreateTable
CREATE TABLE "enquiries" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" "EnquiryStatus" NOT NULL DEFAULT 'NEW',
    "name" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "contact" TEXT NOT NULL,
    "topic" TEXT NOT NULL,
    "speciality" TEXT,
    "language" TEXT,
    "message" TEXT,
    "channel" TEXT NOT NULL,
    "page_path" TEXT,
    "consent_at" TIMESTAMPTZ NOT NULL,
    "ip_hash" TEXT,

    CONSTRAINT "enquiries_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "enquiries_created_at_idx" ON "enquiries"("created_at");

-- CreateIndex
CREATE INDEX "enquiries_ip_hash_created_at_idx" ON "enquiries"("ip_hash", "created_at");

-- Supabase exposes tables in the public schema through its Data API. Turning on row-level
-- security with no policies blocks that API completely; the website connects as the
-- database owner through Prisma, which is not affected.
ALTER TABLE "enquiries" ENABLE ROW LEVEL SECURITY;
