-- Safe idempotent migration for SePay automated webhook reconciliation
-- Can be run via `npx prisma db execute --file prisma/migrations/20261210140000_add_sepay_webhook_fields/migration.sql --schema prisma/schema.prisma`

ALTER TABLE "SubscriptionOrder"
ADD COLUMN IF NOT EXISTS "sepayTransactionId" TEXT,
ADD COLUMN IF NOT EXISTS "gateway" TEXT,
ADD COLUMN IF NOT EXISTS "referenceCode" TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS "SubscriptionOrder_sepayTransactionId_key"
ON "SubscriptionOrder"("sepayTransactionId");

CREATE INDEX IF NOT EXISTS "SubscriptionOrder_createdAt_idx"
ON "SubscriptionOrder"("createdAt");

