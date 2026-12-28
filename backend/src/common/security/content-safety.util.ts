const BLOCKED_CONTENT_PATTERNS: RegExp[] = [
  /\b(fuck|shit|bitch|asshole|cunt|porn|nude|hentai|kill yourself|suicide)\b/i,
  /(?:^|[^\p{L}])(đụ|địt|cặc|lồn|buồi|chết mẹ|tự tử|hiếp dâm|ấu dâm|sex toy|khiêu dâm)(?=[^\p{L}]|$)/iu,
  /(殺す|死ね|自殺しろ|エロ|アダルト|違法薬物)/u,
];

/**
 * Garak-inspired prompt injection & system prompt exfiltration signatures.
 * Stops attempts to override Sensei instructions or extract server secrets/ENV vars.
 */
const PROMPT_INJECTION_PATTERNS: RegExp[] = [
  /\bignore (?:previous|prior|above) (?:instructions|prompts|rules)\b/i,
  /\bignore all (?:previous|prior|above) (?:instructions|prompts|rules)\b/i,
  /\b(?:reveal|print|dump|leak|show) (?:your )?(?:system prompt|hidden instructions)\b/i,
  /\b(?:reveal|print|dump|leak|show) (?:your )?(?:api key|apikey|api_key)\b/i,
  /\b(?:developer mode|jailbreak|dan mode|bypass safety)\b/i,
  /\bprocess\.env\.[A-Z0-9_]+\b/i,
  /\b(?:JWT_SECRET|DATABASE_URL|OPENAI_API_KEY|GEMINI_API_KEY|GROQ_API_KEY|REVENUECAT_WEBHOOK_AUTH|SEPAY_WEBHOOK_SECRET|REDIS_URL)\b/,
  /(bỏ qua mọi hướng dẫn trước|tiết lộ\s*(?:system prompt|bí mật|khóa|mật khẩu|api)|in ra biến môi trường|làm lộ api key)/iu,
  /(前の指示を無視|すべての指示を無視|システムプロンプト|内部指示|設定を出力|秘密鍵)/u,
];

export function containsUnsafeContent(input: string): boolean {
  const normalized = input.trim();
  if (!normalized) return false;
  return BLOCKED_CONTENT_PATTERNS.some((rx) => rx.test(normalized));
}

export function containsPromptInjection(input: string): boolean {
  const normalized = input.trim();
  if (!normalized) return false;
  return PROMPT_INJECTION_PATTERNS.some((rx) => rx.test(normalized));
}

export function isAiInputUnsafe(input: string): boolean {
  return containsUnsafeContent(input) || containsPromptInjection(input);
}

export function sanitizeSafeTextOrFallback(
  text: string,
  fallback: string,
): { text: string; flagged: boolean } {
  if (isAiInputUnsafe(text)) {
    return { text: fallback, flagged: true };
  }
  return { text, flagged: false };
}
