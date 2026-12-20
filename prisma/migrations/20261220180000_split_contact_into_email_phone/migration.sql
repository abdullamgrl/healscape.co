-- The form now asks for email (required) and phone (optional) separately, and has a
-- single "Send enquiry" button, so the old "contact" and "channel" columns go.
ALTER TABLE "enquiries" ADD COLUMN "email" TEXT;
ALTER TABLE "enquiries" ADD COLUMN "phone" TEXT;

-- Keep what earlier enquiries entered in "contact": emails to "email", anything else to "phone".
UPDATE "enquiries" SET "email" = btrim("contact") WHERE "contact" LIKE '%@%';
UPDATE "enquiries" SET "phone" = btrim("contact") WHERE "contact" NOT LIKE '%@%';

ALTER TABLE "enquiries" DROP COLUMN "contact";
ALTER TABLE "enquiries" DROP COLUMN "channel";
