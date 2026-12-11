-- Safe idempotent migration for Reading & Translation Hub (50 Reading Passages + 50 Translation Sets)
-- Can be run via `npx prisma db execute --file prisma/migrations/20261211140000_add_reading_translation_hub/migration.sql --schema prisma/schema.prisma`

CREATE TABLE IF NOT EXISTS "ReadingPassage" (
  "id" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "level" "JlptLevel" NOT NULL,
  "orderIndex" INTEGER NOT NULL DEFAULT 1,
  "lengthType" TEXT NOT NULL DEFAULT 'MEDIUM',
  "title" TEXT NOT NULL,
  "titleVi" TEXT NOT NULL,
  "topic" TEXT NOT NULL,
  "estimatedMinutes" INTEGER NOT NULL DEFAULT 5,
  "charCount" INTEGER NOT NULL,
  "contentRuby" TEXT NOT NULL,
  "paragraphsVi" JSONB NOT NULL,
  "vocabNotes" JSONB NOT NULL,
  "grammarNotes" JSONB NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ReadingPassage_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "ReadingPassage_slug_key"
ON "ReadingPassage"("slug");

CREATE INDEX IF NOT EXISTS "ReadingPassage_level_orderIndex_idx"
ON "ReadingPassage"("level", "orderIndex");

CREATE TABLE IF NOT EXISTS "ReadingQuestion" (
  "id" TEXT NOT NULL,
  "passageId" TEXT NOT NULL,
  "orderIndex" INTEGER NOT NULL,
  "questionJa" TEXT NOT NULL,
  "questionVi" TEXT NOT NULL,
  "options" JSONB NOT NULL,
  "correctIndex" INTEGER NOT NULL,
  "explanationVi" TEXT NOT NULL,
  "evidenceQuote" TEXT NOT NULL,
  CONSTRAINT "ReadingQuestion_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "ReadingQuestion_passageId_orderIndex_key"
ON "ReadingQuestion"("passageId", "orderIndex");

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'ReadingQuestion_passageId_fkey'
  ) THEN
    ALTER TABLE "ReadingQuestion"
    ADD CONSTRAINT "ReadingQuestion_passageId_fkey"
    FOREIGN KEY ("passageId") REFERENCES "ReadingPassage"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS "TranslationSet" (
  "id" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "level" "JlptLevel" NOT NULL,
  "orderIndex" INTEGER NOT NULL DEFAULT 1,
  "difficulty" INTEGER NOT NULL DEFAULT 1,
  "title" TEXT NOT NULL,
  "topic" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "targetGrammar" JSONB NOT NULL,
  "coreVocab" JSONB NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "TranslationSet_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "TranslationSet_slug_key"
ON "TranslationSet"("slug");

CREATE INDEX IF NOT EXISTS "TranslationSet_level_difficulty_orderIndex_idx"
ON "TranslationSet"("level", "difficulty", "orderIndex");

CREATE TABLE IF NOT EXISTS "TranslationItem" (
  "id" TEXT NOT NULL,
  "setId" TEXT NOT NULL,
  "orderIndex" INTEGER NOT NULL,
  "difficulty" INTEGER NOT NULL DEFAULT 1,
  "vietnamesePrompt" TEXT NOT NULL,
  "contextNote" TEXT NOT NULL,
  "focusGrammar" TEXT NOT NULL,
  "hintVocab" JSONB NOT NULL,
  "sampleAnswers" JSONB NOT NULL,
  "keyTokens" JSONB NOT NULL,
  "breakdown" JSONB NOT NULL,
  "explanationVi" TEXT NOT NULL,
  CONSTRAINT "TranslationItem_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "TranslationItem_setId_orderIndex_key"
ON "TranslationItem"("setId", "orderIndex");

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'TranslationItem_setId_fkey'
  ) THEN
    ALTER TABLE "TranslationItem"
    ADD CONSTRAINT "TranslationItem_setId_fkey"
    FOREIGN KEY ("setId") REFERENCES "TranslationSet"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS "UserPracticeAttempt" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "type" TEXT NOT NULL,
  "targetId" TEXT NOT NULL,
  "score" INTEGER NOT NULL DEFAULT 0,
  "passed" BOOLEAN NOT NULL DEFAULT false,
  "userAnswer" TEXT,
  "meta" JSONB,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "UserPracticeAttempt_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "UserPracticeAttempt_userId_type_targetId_idx"
ON "UserPracticeAttempt"("userId", "type", "targetId");

CREATE INDEX IF NOT EXISTS "UserPracticeAttempt_userId_passed_idx"
ON "UserPracticeAttempt"("userId", "passed");

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'UserPracticeAttempt_userId_fkey'
  ) THEN
    ALTER TABLE "UserPracticeAttempt"
    ADD CONSTRAINT "UserPracticeAttempt_userId_fkey"
    FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
  END IF;
END $$;
