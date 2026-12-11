-- Safe idempotent migration for Grammar pedagogical ordering & difficulty tiers
-- Can be run via `npx prisma db execute --file prisma/migrations/20261211120000_add_grammar_order_difficulty/migration.sql --schema prisma/schema.prisma`

ALTER TABLE "Grammar"
ADD COLUMN IF NOT EXISTS "orderIndex" INTEGER NOT NULL DEFAULT 1,
ADD COLUMN IF NOT EXISTS "difficulty" INTEGER NOT NULL DEFAULT 1;

CREATE INDEX IF NOT EXISTS "Grammar_lessonId_orderIndex_idx"
ON "Grammar"("lessonId", "orderIndex");

CREATE INDEX IF NOT EXISTS "Grammar_level_difficulty_orderIndex_idx"
ON "Grammar"("level", "difficulty", "orderIndex");

