-- Add unique Google and Apple OIDC subject identifiers to prevent email-takeover & support repeat Sign in with Apple
ALTER TABLE "User"
ADD COLUMN IF NOT EXISTS "googleSub" TEXT,
ADD COLUMN IF NOT EXISTS "appleSub" TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS "User_googleSub_key" ON "User"("googleSub");
CREATE UNIQUE INDEX IF NOT EXISTS "User_appleSub_key" ON "User"("appleSub");

