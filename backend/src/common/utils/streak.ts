import type { PrismaService } from '../../prisma/prisma.service';

const VN_OFFSET_MS = 7 * 60 * 60 * 1000;

export function toVnDateKey(date = new Date()): string {
  return new Date(date.getTime() + VN_OFFSET_MS).toISOString().slice(0, 10);
}

export function getYesterdayVnDateKey(date = new Date()): string {
  return toVnDateKey(new Date(date.getTime() - 86_400_000));
}

/**
 * Updates the user's consecutive VN-day study streak and lastStudyDate whenever
 * they complete a real learning action (lesson, SRS card, quiz, practice).
 */
export async function touchUserStudyStreak(
  prisma: PrismaService,
  userId: string,
  now = new Date(),
): Promise<number> {
  if (
    !userId ||
    userId === 'guest' ||
    typeof prisma?.user?.findUnique !== 'function'
  ) {
    return 0;
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { streakDays: true, lastStudyDate: true },
  });
  if (!user) return 0;

  const todayKey = toVnDateKey(now);
  const lastKey = user.lastStudyDate ? toVnDateKey(user.lastStudyDate) : null;

  if (lastKey === todayKey) {
    const safeStreak = Math.max(1, user.streakDays);
    if (
      safeStreak !== user.streakDays &&
      typeof prisma.user.update === 'function'
    ) {
      await prisma.user.update({
        where: { id: userId },
        data: { streakDays: safeStreak, lastStudyDate: now },
      });
    }
    return safeStreak;
  }

  const yesterdayKey = getYesterdayVnDateKey(now);
  const nextStreak =
    lastKey === yesterdayKey ? Math.max(1, user.streakDays) + 1 : 1;

  if (typeof prisma.user.update === 'function') {
    await prisma.user.update({
      where: { id: userId },
      data: {
        streakDays: nextStreak,
        lastStudyDate: now,
      },
    });
  }

  return nextStreak;
}
