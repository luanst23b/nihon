import { secureStorage } from './storage';

const BLOCKED_TERMS_RX: RegExp[] = [
  /\b(fuck|shit|bitch|asshole|cunt|porn|nude|hentai|kill yourself|suicide)\b/i,
  /(?:^|[^a-zA-ZÀ-ỹ])(đụ|địt|cặc|lồn|buồi|chết mẹ|tự tử|hiếp dâm|ấu dâm|khiêu dâm)(?=[^a-zA-ZÀ-ỹ]|$)/i,
  /(殺す|死ね|自殺しろ|エロ|アダルト|違法薬物)/u,
];

const BLOCKED_USERS_STORAGE_KEY = 'haru:blocked-leaderboard-users:v1';

export function containsBlockedContent(text: string): boolean {
  const clean = text.trim();
  if (!clean) return false;
  return BLOCKED_TERMS_RX.some((rx) => rx.test(clean));
}

export function filterAiSafeDisplayText(text: string): {
  text: string;
  filtered: boolean;
} {
  if (!containsBlockedContent(text)) {
    return { text, filtered: false };
  }
  return {
    text: 'Nội dung này đã được bộ lọc an toàn tự động ẩn do phát hiện ngôn từ chưa phù hợp. Bạn có thể đặt câu hỏi học tập khác hoặc báo cáo.',
    filtered: true,
  };
}

export async function getBlockedLeaderboardUserIds(): Promise<string[]> {
  try {
    const raw = await secureStorage.getCustomItem(BLOCKED_USERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === 'string')
      : [];
  } catch {
    return [];
  }
}

export async function saveBlockedLeaderboardUserIds(
  ids: string[],
): Promise<void> {
  try {
    await secureStorage.setCustomItem(
      BLOCKED_USERS_STORAGE_KEY,
      JSON.stringify(ids),
    );
  } catch {
    // Ignore persistence quota errors
  }
}

