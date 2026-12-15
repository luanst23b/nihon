-- Safe idempotent migration for Vocabulary textbook ordering within lessons
-- Can be run via `npx prisma db execute --file prisma/migrations/20261215194000_add_vocabulary_order_index/migration.sql --schema prisma/schema.prisma`

ALTER TABLE "Vocabulary"
ADD COLUMN IF NOT EXISTS "orderIndex" INTEGER NOT NULL DEFAULT 1;

CREATE INDEX IF NOT EXISTS "Vocabulary_lessonId_orderIndex_idx"
ON "Vocabulary"("lessonId", "orderIndex");

