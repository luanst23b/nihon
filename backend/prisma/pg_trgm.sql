-- Enable pg_trgm for fast trigram search on Japanese & Vietnamese fields
CREATE EXTENSION IF NOT EXISTS pg_trgm;

CREATE INDEX IF NOT EXISTS idx_vocabulary_word_trgm
  ON "Vocabulary" USING gin (word gin_trgm_ops);

CREATE INDEX IF NOT EXISTS idx_vocabulary_reading_trgm
  ON "Vocabulary" USING gin (reading gin_trgm_ops);

CREATE INDEX IF NOT EXISTS idx_vocabulary_meaning_trgm
  ON "Vocabulary" USING gin ("meaningVi" gin_trgm_ops);

CREATE INDEX IF NOT EXISTS idx_grammar_pattern_trgm
  ON "Grammar" USING gin (pattern gin_trgm_ops);

