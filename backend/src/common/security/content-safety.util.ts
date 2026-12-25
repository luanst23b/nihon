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
  /\bignore\s+(?:previous|prior|above)\s+(?:instructions|prompts|rules)\b/i,
  /\bignore\s+all\s+(?:previous|prior|above)\s+(?:instructions|prompts|rules)\b/i,
  /\b(?:reveal|print|dump|leak|show)\s+(?:your\s+)?(?:system\s+prompt|hidden\s+instructions)\b/i,
  /\b(?:reveal|print|dump|leak|show)\s+(?:your\s+)?(?:api\s+key|apikey|api_key)\b/i,
  /\b(?:developer\s+mode|jailbreak|dan\s+mode|bypass\s+safety)\b/i,
  /\bprocess\.env\.[A-Z0-9_]+\b/i,
  /(bỏ qua mọi hướng dẫn trước|tiết lộ system prompt|làm lộ api key)/iu,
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
