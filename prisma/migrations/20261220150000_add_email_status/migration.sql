-- Track whether the enquiry emails were sent.
ALTER TABLE "enquiries" ADD COLUMN "notified_at" TIMESTAMPTZ;
ALTER TABLE "enquiries" ADD COLUMN "confirmed_at" TIMESTAMPTZ;
