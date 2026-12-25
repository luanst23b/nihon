-- Add database-backed tokenVersion so JWT revocation survives Redis eviction or restart
ALTER TABLE "User"
ADD COLUMN IF NOT EXISTS "tokenVersion" INTEGER NOT NULL DEFAULT 1;

