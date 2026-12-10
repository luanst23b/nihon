import fs from "node:fs";
import path from "node:path";

function resolveLocalDatabaseUrl(): string | null {
  if (process.env.DATABASE_URL?.trim()) {
    return process.env.DATABASE_URL.trim();
  }
  const envPath = path.resolve(__dirname, "../backend/.env");
  if (!fs.existsSync(envPath)) {
    return null;
  }
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    if (trimmed.startsWith("DATABASE_URL=")) {
      return trimmed
        .slice("DATABASE_URL=".length)
        .trim()
        .replace(/^["']|["']$/g, "");
    }
  }
  return null;
}

export default async function globalTeardown() {
  const dbUrl = resolveLocalDatabaseUrl();
  if (!dbUrl) {
    console.warn("[e2e-teardown] Skipped cleanup: DATABASE_URL not found.");
    return;
  }

  if (
    /neon\.tech|supabase|amazonaws\.com|render\.com/i.test(dbUrl) ||
    !/(localhost|127\.0\.0\.1)/i.test(dbUrl)
  ) {
    throw new Error(
      "[SAFETY BLOCK] Refusing to run E2E cleanup against a non-local DATABASE_URL!",
    );
  }

  process.env.DATABASE_URL = dbUrl;
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { PrismaClient } = require(
    path.resolve(__dirname, "../backend/node_modules/@prisma/client"),
  );
  const prisma = new PrismaClient();

  try {
    const testUsers = await prisma.user.findMany({
      where: {
        email: { startsWith: "e2e-test-" },
      },
      select: { id: true, email: true },
    });

    if (testUsers.length === 0) {
      console.log("[e2e-teardown] No leftover e2e-test-* users to clean.");
      return;
    }

    const userIds = testUsers.map((u: { id: string }) => u.id);

    await prisma.subscriptionOrder.deleteMany({
      where: { userId: { in: userIds } },
    });
    await prisma.userProgress.deleteMany({
      where: { userId: { in: userIds } },
    });
    await prisma.srsCard.deleteMany({
      where: { userId: { in: userIds } },
    });
    await prisma.testAttempt.deleteMany({
      where: { userId: { in: userIds } },
    });
    await prisma.comment.deleteMany({
      where: { userId: { in: userIds } },
    });

    const deleted = await prisma.user.deleteMany({
      where: { id: { in: userIds } },
    });

    console.log(
      `[e2e-teardown] Cleaned ${deleted.count} temporary e2e-test-* user(s).`,
    );
  } finally {
    await prisma.$disconnect();
  }
}

