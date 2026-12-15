-- Safe idempotent migration to add Pro gating flag to ReadingPassage & TranslationSet
-- Unlocks half of N5 (orderIndex <= 5) for free users; locks N5 (6..10) & N4..N1 for Pro.

ALTER TABLE "ReadingPassage"
ADD COLUMN IF NOT EXISTS "isPro" BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE "TranslationSet"
ADD COLUMN IF NOT EXISTS "isPro" BOOLEAN NOT NULL DEFAULT false;

UPDATE "ReadingPassage"
SET "isPro" = CASE
  WHEN "level" = 'N5' AND "orderIndex" <= 5 THEN false
  ELSE true
END;

UPDATE "TranslationSet"
SET "isPro" = CASE
  WHEN "level" = 'N5' AND "orderIndex" <= 5 THEN false
  ELSE true
END;

