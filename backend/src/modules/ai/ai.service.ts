import {
  BadRequestException,
  ForbiddenException,
  HttpException,
  Injectable,
  Logger,
  Optional,
  UnauthorizedException,
} from '@nestjs/common';
import type { Response } from 'express';
import { JlptLevel, type Prisma } from '@prisma/client';
import { toRomaji } from 'wanakana';
import { z } from 'zod';
import { CacheService } from '../../common/cache/cache.service';
import { sanitizePlainText } from '../../common/security/security.util';
import {
  hasProAccess,
  isProBillingEnabled,
  resolveAccessTier,
  type AccessActor,
} from '../../common/utils/access';
import { PrismaService } from '../../prisma/prisma.service';
import { AiQuotaService, type AiQuotaStatus } from './ai-quota.service';
import {
  classifyHttpFailure,
  sharedLlmCircuitBreaker,
} from './llm-circuit-breaker';

export interface AiTranslationReviewResult {
  score: number;
  accuracyVi: string;
  grammarVi: string;
  naturalnessVi: string;
  correctedJa: string;
  correctedRuby: string;
  overallCommentVi: string;
  provider: string;
}

export const AI_CHAT_CACHE_TTL_MS = 6 * 60 * 60 * 1000;
export const MAX_LLM_HISTORY_MESSAGES = 8;
export const MAX_VOICE_AUDIO_BASE64_LENGTH = 2_621_440;
import {
  listPublicRoleplayScenarios,
  ROLEPLAY_SCENARIO_IDS,
  ROLEPLAY_SCENARIOS,
  type RoleplayScenario,
} from './roleplay-scenarios';
import {
  analyzeJapanesePronunciation,
  buildFallbackListeningExercise,
  computeUserWeaknesses,
  formatWeaknessContextNote,
  gatherListeningSourceMaterial,
  generateSenseiRemedialDrill,
  type AiListeningExercise,
  type LearnerWeaknessSummary,
  type PronunciationFeedback,
  type RemedialDrillResponse,
} from './sensei-coach.helper';
import {
  buildCognitiveLearnerProfile,
  type CognitiveLearnerProfile,
} from './cognitive-learner.engine';

import {
  conjugateJapaneseVerb,
  type ConjugationResult,
} from './japanese-conjugator';

export type { CognitiveLearnerProfile };

export const aiUserProfileSchema = z.object({
  name: z
    .string()
    .max(80)
    .transform((v) => sanitizePlainText(v))
    .optional(),
  age: z.number().int().min(5).max(120).optional(),
  location: z
    .string()
    .max(120)
    .transform((v) => sanitizePlainText(v))
    .optional(),
  hometown: z
    .string()
    .max(120)
    .transform((v) => sanitizePlainText(v))
    .optional(),
  note: z
    .string()
    .max(400)
    .transform((v) => sanitizePlainText(v))
    .optional(),
});

export type AiUserMemory = z.infer<typeof aiUserProfileSchema>;

export const updateAiProfileSchema = z.object({
  name: z
    .string()
    .max(80)
    .transform((v) => sanitizePlainText(v))
    .nullable()
    .optional(),
  age: z.number().int().min(5).max(120).nullable().optional(),
  location: z
    .string()
    .max(120)
    .transform((v) => sanitizePlainText(v))
    .nullable()
    .optional(),
  hometown: z
    .string()
    .max(120)
    .transform((v) => sanitizePlainText(v))
    .nullable()
    .optional(),
  note: z
    .string()
    .max(400)
    .transform((v) => sanitizePlainText(v))
    .nullable()
    .optional(),
});

export type UpdateAiProfileDto = z.infer<typeof updateAiProfileSchema>;

export const aiChatSchema = z.object({
  message: z
    .string()
    .min(1, 'Vui lòng nhập câu hỏi')
    .max(1200, 'Câu hỏi tối đa 1200 ký tự')
    .transform((v) => sanitizePlainText(v)),
  lessonSlug: z.string().max(80).optional(),
  userProfile: aiUserProfileSchema.optional(),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().max(4000),
      }),
    )
    .max(20)
    .optional(),
});

export type AiChatDto = z.infer<typeof aiChatSchema>;

export interface AiSuggestedLink {
  label: string;
  href: string;
}

export interface AiSpeakSample {
  text: string;
  meaning?: string;
}

export const aiVoiceRoleplaySchema = z.object({
  scenario: z.enum(ROLEPLAY_SCENARIO_IDS).default('free'),
  immersionMode: z.enum(['auto', 'ja-only', 'teacher-natural']).optional(),
  userSpeech: z
    .string()
    .max(800, 'Lời nói tối đa 800 ký tự')
    .transform((v) => sanitizePlainText(v))
    .optional(),
  audioBase64: z.string().optional(),
  audioMimeType: z.string().max(80).optional(),
  preferredLang: z.enum(['auto', 'vi', 'ja']).optional(),
  startNew: z.boolean().optional(),
  userProfile: aiUserProfileSchema.optional(),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().max(1800),
      }),
    )
    .max(20)
    .optional(),
});

export type AiVoiceRoleplayDto = z.infer<typeof aiVoiceRoleplaySchema>;

export type { RoleplayScenario };

export const aiListeningGenerateSchema = z.object({
  level: z.nativeEnum(JlptLevel).optional(),
  topic: z.string().trim().max(120).optional(),
  includeWeakWords: z.boolean().optional().default(true),
});

export type AiListeningGenerateDto = z.infer<typeof aiListeningGenerateSchema>;

export const aiRemedialDrillSchema = z.object({
  level: z.nativeEnum(JlptLevel).optional(),
  focusTopic: z.string().trim().max(120).optional(),
});

export type AiRemedialDrillDto = z.infer<typeof aiRemedialDrillSchema>;

export interface AiVoiceRoleplayResponse {
  scenario: RoleplayScenario;
  scenarioTitle: string;
  transcript?: string;
  detectedLang?: 'vi' | 'ja';
  speakLang?: 'vi' | 'ja';
  spokenReply?: string;
  spokenViFeedback?: string;
  jpReply: string;
  romaji: string;
  viMeaning: string;
  kanjiBreakdown?: string;
  coachingTip?: string;
  pronunciationFeedback?: PronunciationFeedback;
  suggestedReplies: { jp: string; romaji: string; vi: string }[];
  userMemory?: AiUserMemory;
  memoryUpdated?: boolean;
  provider:
    | 'gemini'
    | 'openai'
    | 'groq'
    | 'ollama'
    | 'pollinations'
    | 'haru-voice-engine';
}

export interface AiChatResponse {
  reply: string;
  mode:
    | 'gemini'
    | 'openai'
    | 'groq'
    | 'ollama'
    | 'pollinations'
    | 'haru-rag'
    | 'translate'
    | 'knowledge';
  links: AiSuggestedLink[];
  speakSamples: AiSpeakSample[];
  userMemory?: AiUserMemory;
  memoryUpdated?: boolean;
  quota?: AiQuotaStatus;
}

type GeminiPart =
  { text: string } | { inlineData: { mimeType: string; data: string } };

interface RagVocabItem {
  word: string;
  reading: string;
  romaji: string | null;
  meaningVi: string;
  lesson: { order: number; slug: string } | null;
}

interface RagKanjiItem {
  char: string;
  sinoVi: string;
  meaningVi: string;
  onyomi: string;
  kunyomi: string;
  strokeCount: number;
}

const STOP_WORDS = new Set([
  'là',
  'gì',
  'như',
  'thế',
  'nào',
  'cách',
  'chia',
  'thể',
  'của',
  'cho',
  'tôi',
  'bạn',
  'mình',
  'hãy',
  'giải',
  'thích',
  'giúp',
  'về',
  'phân',
  'biệt',
  'và',
  'với',
  'trong',
  'tiếng',
  'nhật',
  'bài',
  'ngữ',
  'pháp',
  'từ',
  'vựng',
  'có',
  'không',
  'làm',
  'sao',
  'để',
  'nhé',
  'ạ',
  'ơi',
  'em',
  'anh',
  'chị',
  'này',
  'web',
  'trang',
  'dùng',
  'học',
  'được',
  'câu',
  'hỏi',
  'trả',
  'lời',
  'tất',
  'cả',
  'thêm',
  'nữa',
  'xem',
  'nói',
  'biết',
  'hiểu',
  'vì',
  'nên',
  'mấy',
  'bao',
  'nhiêu',
  'khi',
  'đâu',
  'ai',
  'thật',
  'rất',
  'quá',
  'lắm',
  'cái',
  'những',
  'các',
  'một',
  'tới',
  'sang',
  'giống',
  'khác',
  'hay',
  'hoặc',
  'nếu',
  'thì',
  'đã',
  'đang',
  'sẽ',
  'đó',
  'kia',
  'đây',
  'ấy',
  'haru',
  'sensei',
]);

const HARU_PLATFORM_OVERVIEW = [
  'Nền tảng **Haru Japanese (JLPT N5 → N1)**: lộ trình 80 bài (N5: 01–25 · N4: 26–50 · N3: 51–60 · N2: 61–70 · N1: 71–80), kho 7.871 từ vựng, 828 mẫu ngữ pháp (2.630+ bài tập), 2.161 Kanji chuẩn nét trên giấy viết Nhật Bản, 50 bài Đọc hiểu Trường văn, 350 câu Luyện dịch Việt → Nhật, Flashcard FSRS, Mini-game phản xạ và 95 bộ đề thi JLPT.',
  'Gói miễn phí học đầy đủ 3 bài N5 đầu tiên (Bài 01–03), từ vựng & ngữ pháp mở rộng N5–N4, Kanji và Haru AI hằng ngày; Haru Pro (1 Tháng 99.000đ / 1 Năm 799.000đ) mở khóa toàn bộ 80 bài, kho nâng cao N3–N1, Đối thoại AI trực tiếp và AI Sinh Bài Nghe.',
].join('\n');

/**
 * Safe recursive-descent arithmetic evaluator supporting +, -, *, /, %, () without eval().
 */
function safeEvaluateArithmetic(raw: string): number | null {
  const normalized = raw
    .slice(0, 200)
    .toLowerCase()
    .replace(/\bcộng\b/g, '+')
    .replace(/\btrừ\b/g, '-')
    .replace(/\bnhân\b/g, '*')
    .replace(/(\d)x(\d)/g, '$1*$2')
    .replace(/\bx\b/g, '*')
    .replace(/\bchia\b/g, '/')
    .replace(/:/g, '/')
    .replace(/=/g, '')
    .replace(/bằng bao nhiêu\??|là bao nhiêu\??|bao nhiêu\??/g, '')
    .trim();

  const withoutMathWords = normalized
    .replace(/\b(?:bằng|bao|nhiêu|là|tính|kết|quả)\b/gi, '')
    .trim();
  if (/[a-zà-ỹ\u3040-\u9faf]{3,}/i.test(withoutMathWords)) {
    return null;
  }
  if (!/\d[\d\s+\-*/%().]*[+\-*/%][\d\s+\-*/%().]*/.test(normalized)) {
    return null;
  }
  const expr = normalized.replace(/[^0-9+\-*/%.()]/g, '');
  if (!expr || !/\d/.test(expr)) return null;

  let pos = 0;
  const peek = () => expr[pos] ?? '';
  const consume = () => expr[pos++] ?? '';

  function parseExpression(): number {
    let val = parseTerm();
    while (peek() === '+' || peek() === '-') {
      const op = consume();
      const rhs = parseTerm();
      val = op === '+' ? val + rhs : val - rhs;
    }
    return val;
  }

  function parseTerm(): number {
    let val = parseFactor();
    while (peek() === '*' || peek() === '/' || peek() === '%') {
      const op = consume();
      const rhs = parseFactor();
      if (op === '*') val *= rhs;
      else if (op === '/') {
        if (rhs === 0) throw new Error('Division by zero');
        val /= rhs;
      } else {
        val %= rhs;
      }
    }
    return val;
  }

  function parseFactor(): number {
    if (peek() === '+') {
      consume();
      return parseFactor();
    }
    if (peek() === '-') {
      consume();
      return -parseFactor();
    }
    if (peek() === '(') {
      consume();
      const inner = parseExpression();
      if (consume() !== ')') throw new Error('Unmatched parens');
      return inner;
    }
    const start = pos;
    while (/[0-9.]/.test(peek())) pos++;
    if (pos === start) throw new Error('Unexpected token');
    const num = Number(expr.slice(start, pos));
    if (!Number.isFinite(num)) throw new Error('Invalid number');
    return num;
  }

  try {
    const result = parseExpression();
    if (pos !== expr.length || !Number.isFinite(result)) return null;
    return Math.round(result * 1_000_000) / 1_000_000;
  } catch {
    return null;
  }
}

function cleanExtractedPhrase(raw: string): string | undefined {
  const firstSegment =
    raw
      .slice(0, 120)
      .split(
        /[,.;\n]|\s+(?:và|còn|nhưng|hiện tại|hiện|đang|tuổi|sinh năm|quê|nơi ở|mục tiêu|nhé|nha|ạ|nhỉ|luôn|rồi|đây)\b/i,
      )[0] ?? '';
  let cleaned = firstSegment.trim();
  cleaned = cleaned.replace(/^[:\s\-–—]+/, '');
  cleaned = cleaned.replace(/^(?:ở|tại|là|bên)\s+/i, '');
  cleaned = cleaned.replace(/[\s?!.,;:'"()]+$/g, '').trim();
  if (!cleaned || cleaned.length < 2 || cleaned.length > 60) return undefined;
  if (
    /^(?:gì|nào|ai|đâu|đây|nhà|trên|dưới|bên|ngoài|trong|sao|không|vậy|thế|thế nào|bao nhiêu|mấy|xa|gần|đó|kia|này)$/i.test(
      cleaned,
    )
  ) {
    return undefined;
  }
  return cleaned;
}

export function extractUserMemoryFromText(text: string): AiUserMemory {
  const trimmed = sanitizePlainText(text).slice(0, 600);
  if (!trimmed) return {};
  const memory: AiUserMemory = {};
  const lower = trimmed.toLowerCase();

  // 1) Name extraction (VN + JP), guarding against questions like "tên gì"
  if (!/(?:tên\s+gì|tên\s+là\s+gì|onamae|namae\s+wa)/i.test(lower)) {
    const viName = trimmed.match(
      /\b(?:tên của (?:tôi|mình|tớ|em|tui|anh|chị) là|tên (?:tôi|mình|tớ|em|tui|anh|chị) là|(?:tôi|mình|tớ|em|tui|anh|chị) tên là|(?:tôi|mình|tớ|em|tui|anh|chị) tên|gọi (?:tôi|mình|tớ|em|tui) là)\s+([^\n,.;!?]{2,40})/i,
    );
    const jpName = trimmed.match(
      /(?:私|僕|俺|わたし|ぼく)(?:の名前)?は\s*([^\s、。！？「」はがを\d]{1,20})\s*(?:です|だ|と申します)/,
    );
    const candidate = cleanExtractedPhrase(jpName?.[1] || viName?.[1] || '');
    if (
      candidate &&
      !/\d/.test(candidate) &&
      !/^(?:người|học viên|sinh viên|bạn|việt nam)/i.test(candidate)
    ) {
      memory.name = candidate;
    }
  }

  // 2) Age extraction ("22 tuổi", "23歳", "năm nay 24", "sinh năm 2002")
  if (!/(?:mấy|bao\s+nhiêu)\s+tuổi/i.test(lower)) {
    const ageMatch =
      trimmed.match(/(\d{1,2})\s*(?:tuổi\b|歳|さい)/i) ||
      trimmed.match(
        /\bnăm nay (?:tôi |mình |tớ |em |tui |anh |chị )?(\d{1,2})\b/i,
      );
    if (ageMatch) {
      const parsedAge = Number(ageMatch[1]);
      if (parsedAge >= 5 && parsedAge <= 105) {
        memory.age = parsedAge;
      }
    } else {
      const birthMatch = trimmed.match(/\bsinh\s+năm\s+((?:19|20)\d{2})\b/i);
      if (birthMatch) {
        const computedAge = new Date().getFullYear() - Number(birthMatch[1]);
        if (computedAge >= 5 && computedAge <= 105) {
          memory.age = computedAge;
        }
      }
    }
  }

  // 3) Hometown extraction ("quê ở Nghệ An", "quê quán Hà Nội", "出身は...")
  if (
    !/(?:quê|quê quán)(?: của (?:tôi|mình|em|anh|chị|bạn))?(?: ở)? (?:đâu|nào|gì)/i.test(
      lower,
    )
  ) {
    const vnHome = trimmed.match(
      /\b(?:quê quán của (?:tôi|mình|tớ|em|tui|anh|chị)|quê của (?:tôi|mình|tớ|em|tui|anh|chị)|quê quán|quê|người gốc|người ở|người tại|đến từ) (?:ở |tại |là |: )?([^\n.;!?]{2,60})/i,
    );
    const jpHome = trimmed.match(
      /出身は\s*([^、。！？\n]{2,30})(?:です|だ|$)|([^、。！？\s]{2,20})から来ました/,
    );
    const homeCandidate = cleanExtractedPhrase(
      jpHome?.[1] || jpHome?.[2] || vnHome?.[1] || '',
    );
    if (homeCandidate) {
      memory.hometown = homeCandidate;
    }
  }

  // 4) Current residence / location ("hiện đang sống ở Tokyo", "nơi ở: TP.HCM", "東京に住んでいます")
  if (
    !/(?:nơi ở|đang sống ở|đang ở|ở đâu|どこに住んで)/i.test(lower) ||
    /(?:sống ở|đang ở|nơi ở)[^?!]{0,80}[.,]/.test(trimmed) ||
    !/[?？]$/.test(trimmed)
  ) {
    const explicitLoc = trimmed.match(
      /\bnơi ở(?: hiện tại| hiện nay)?(?: của (?:tôi|mình|tớ|em|anh|chị))?(?: là| ở| tại|:)?\s+([^\n.;!?]{2,60})/i,
    );
    const liveMatch = trimmed.match(
      /(?<!quê\s)(?:\bhiện(?: tại| nay)? (?:đang )?(?:sống|sinh sống|làm việc|học tập)(?: (?:tại|ở|bên))?|\bhiện(?: tại| nay)? ở(?: tại)?|\b(?:tôi|mình|tớ|em|tui|anh|chị) (?:đang )?(?:sống|sinh sống) (?:tại|ở|bên)|\b(?:tôi|mình|tớ|em|tui) đang ở(?: tại)?|(?:đang )?(?:sống|sinh sống) (?:tại|ở|bên)|đang ở(?: tại)?)\s+([^\n.;!?]{2,60})/i,
    );
    const jpLoc = trimmed.match(
      /([^、。！？\sはがを\d]{2,24})に住んでい(?:ます|る)/,
    );
    const locCandidate = cleanExtractedPhrase(
      explicitLoc?.[1] || jpLoc?.[1] || liveMatch?.[1] || '',
    );
    if (
      locCandidate &&
      locCandidate.toLowerCase() !== memory.hometown?.toLowerCase()
    ) {
      memory.location = locCandidate;
    }
  }

  return memory;
}

function extractAndStripChatMemory(rawText: string): {
  cleanText: string;
  memory: AiUserMemory;
} {
  const tagRegex = /<haru_memory>\s*(\{[\s\S]*?\})\s*<\/haru_memory>/i;
  const match = rawText.match(tagRegex);
  if (!match) {
    return { cleanText: rawText, memory: {} };
  }
  const cleanText = rawText.replace(tagRegex, '').trim();
  try {
    const parsed = JSON.parse(match[1]) as Partial<AiUserMemory>;
    const mem: AiUserMemory = {};
    if (typeof parsed.name === 'string' && parsed.name.trim()) {
      mem.name = sanitizePlainText(parsed.name.trim()).slice(0, 80);
    }
    if (
      typeof parsed.age === 'number' &&
      Number.isInteger(parsed.age) &&
      parsed.age >= 5 &&
      parsed.age <= 120
    ) {
      mem.age = parsed.age;
    }
    if (typeof parsed.location === 'string' && parsed.location.trim()) {
      mem.location = sanitizePlainText(parsed.location.trim()).slice(0, 120);
    }
    if (typeof parsed.hometown === 'string' && parsed.hometown.trim()) {
      mem.hometown = sanitizePlainText(parsed.hometown.trim()).slice(0, 120);
    }
    if (typeof parsed.note === 'string' && parsed.note.trim()) {
      mem.note = sanitizePlainText(parsed.note.trim()).slice(0, 400);
    }
    return { cleanText, memory: mem };
  } catch {
    return { cleanText, memory: {} };
  }
}

function mergeUserMemory(
  base: AiUserMemory | undefined,
  patch: AiUserMemory | undefined,
): { merged: AiUserMemory; changed: boolean } {
  const next: AiUserMemory = {
    ...(base?.name ? { name: base.name } : {}),
    ...(base?.age ? { age: base.age } : {}),
    ...(base?.location ? { location: base.location } : {}),
    ...(base?.hometown ? { hometown: base.hometown } : {}),
    ...(base?.note ? { note: base.note } : {}),
  };
  let changed = false;

  if (patch?.name && patch.name.trim() && patch.name !== next.name) {
    next.name = patch.name.trim().slice(0, 80);
    changed = true;
  }
  if (
    typeof patch?.age === 'number' &&
    patch.age >= 5 &&
    patch.age <= 120 &&
    patch.age !== next.age
  ) {
    next.age = patch.age;
    changed = true;
  }
  if (
    patch?.location &&
    patch.location.trim() &&
    patch.location !== next.location
  ) {
    next.location = patch.location.trim().slice(0, 120);
    changed = true;
  }
  if (
    patch?.hometown &&
    patch.hometown.trim() &&
    patch.hometown !== next.hometown
  ) {
    next.hometown = patch.hometown.trim().slice(0, 120);
    changed = true;
  }
  if (patch?.note && patch.note.trim() && patch.note !== next.note) {
    next.note = patch.note.trim().slice(0, 400);
    changed = true;
  }

  return { merged: next, changed };
}

function hasAnyMemoryField(mem?: AiUserMemory): boolean {
  return Boolean(
    mem && (mem.name || mem.age || mem.location || mem.hometown || mem.note),
  );
}

function isPersonalMemoryQuery(lower: string): boolean {
  const s = lower.slice(0, 400);
  return (
    /(?:bạn|haru|ai) (?:có )?(?:biết|nhớ) (?:gì về )?(?:tôi|mình|em|anh|chị|thông tin)/.test(
      s,
    ) ||
    /(?:tôi|mình|em|anh|chị) (?:tên là gì|tên gì|bao nhiêu tuổi|mấy tuổi)/.test(
      s,
    ) ||
    /(?:sống ở đâu|ở đâu|nơi ở của (?:tôi|mình|em)|xem hồ sơ)/.test(s) ||
    /quê(?: quán)?(?: của (?:tôi|mình|em))? ở (?:đâu|nào|gì)/.test(s)
  );
}

function isPersonalShareStatement(lower: string): boolean {
  const s = lower.slice(0, 400);
  return (
    /\b(?:tôi|mình|tớ|em|tui|anh|chị) (?:tên|năm nay|sinh năm|sống|đang ở)/.test(
      s,
    ) || /\b(?:quê quán|quê|nơi ở|tuổi|歳)\b/.test(s)
  );
}

function stripTranslationIntentPrompt(raw: string): string {
  let out = raw.slice(0, 300).trim();
  out = out.replace(/^hãy\s+/i, '');
  out = out.replace(/^(?:dịch|giải thích)\s+/i, '');
  out = out.replace(/^giúp\s+(?:tôi|mình|em)\s+/i, '');
  out = out.replace(/^(?:câu|từ|chữ)\s+/i, '');
  out = out.replace(/^sau\s+/i, '');
  out = out.replace(/^(?:sang|qua|ra)\s+/i, '');
  out = out.replace(/^tiếng\s+(?:nhật|việt)\s+/i, '');
  out = out.replace(/^[:：\-\s]+/, '');

  out = out.replace(/[?？!！\s]+$/g, '');
  out = out.replace(
    /\s+(?:giúp (?:tôi|mình|em)|cho (?:tôi|mình|em)|nói thế nào|nói sao|là gì)$/i,
    '',
  );
  out = out.replace(
    /\s+(?:dịch (?:sang|qua|ra)|sang|qua|ra)?\s*tiếng\s+(?:nhật|việt)$/i,
    '',
  );
  out = out.replace(
    /\s+(?:có )?nghĩa(?: tiếng (?:việt|nhật))?(?: của| là gì| là)?$/i,
    '',
  );
  out = out.replace(/tiếng nhật nói (?:thế nào|sao)/gi, '');
  out = out.replace(/^[:：\-\s]+/, '');
  return out.trim();
}

function formatMemoryForSystemPrompt(mem?: AiUserMemory): string {
  if (!hasAnyMemoryField(mem)) {
    return 'Hồ sơ người học: chưa lưu thông tin cá nhân.';
  }
  const parts = [
    mem?.name ? `Tên: ${mem.name}` : '',
    mem?.age ? `Tuổi: ${mem.age}` : '',
    mem?.location ? `Nơi ở: ${mem.location}` : '',
    mem?.hometown ? `Quê: ${mem.hometown}` : '',
    mem?.note ? `Ghi chú: ${mem.note}` : '',
  ].filter(Boolean);
  return `Hồ sơ người học: ${parts.join(' · ')} (gọi tên tự nhiên, không hỏi lại thông tin đã biết).`;
}

export function normalizeChatCacheQuestion(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[?!.,。？！…]+$/g, '')
    .trim();
}

export function isSharedKnowledgeCacheable(
  dto: Pick<AiChatDto, 'history' | 'userProfile' | 'lessonSlug'>,
  raw: string,
): boolean {
  if (dto.history && dto.history.length > 0) return false;
  if (raw.length > 220) return false;
  if (hasAnyMemoryField(dto.userProfile)) return false;
  const lower = raw.toLowerCase();
  if (isPersonalMemoryQuery(lower) || isPersonalShareStatement(lower)) {
    return false;
  }
  if (
    /\b(?:tiến\s*độ|học\s*yếu|điểm\s*yếu|lỗ\s*hổng|srs|thẻ\s*nhớ|của\s*(?:tôi|mình|em|tớ|anh|chị)|bài\s*này|mục\s*này)\b/i.test(
      lower,
    )
  ) {
    return false;
  }
  return true;
}

function createMemoryTagStreamFilter(onVisibleDelta: (chunk: string) => void) {
  let pending = '';
  let suppressingTag = false;
  const marker = '<haru_memory';

  return {
    push(delta: string) {
      if (!delta || suppressingTag) return;
      pending += delta;

      const markerIdx = pending.indexOf(marker);
      if (markerIdx !== -1) {
        const before = pending.slice(0, markerIdx);
        if (before) onVisibleDelta(before);
        pending = '';
        suppressingTag = true;
        return;
      }

      // Hold back only a trailing partial `<haru_memory` prefix so `<` never flickers
      let holdLen = 0;
      const maxCheck = Math.min(pending.length, marker.length - 1);
      for (let len = maxCheck; len >= 1; len--) {
        if (marker.startsWith(pending.slice(-len))) {
          holdLen = len;
          break;
        }
      }

      const safePart = pending.slice(0, pending.length - holdLen);
      pending = pending.slice(pending.length - holdLen);
      if (safePart) onVisibleDelta(safePart);
    },
    flush() {
      if (!suppressingTag && pending) {
        onVisibleDelta(pending);
      }
      pending = '';
    },
  };
}

function buildPersonalMemoryReply(mem: AiUserMemory): {
  reply: string;
  speakSamples: AiSpeakSample[];
} {
  if (!hasAnyMemoryField(mem)) {
    return {
      reply: [
        'Mình chưa có thông tin **tên, tuổi, nơi ở hay quê quán** của bạn trong bộ nhớ đâu nè.',
        'Bạn chỉ cần nhắn tự nhiên một câu (ví dụ: *"Mình tên Minh, 22 tuổi, hiện đang sống ở Tokyo, quê Nghệ An"*) hoặc bấm icon **Hồ sơ nhớ** ở góc trên chatbox là mình sẽ ghi nhớ dài lâu ngay!',
      ].join('\n\n'),
      speakSamples: [],
    };
  }
  const lines = [
    'Bộ nhớ của mình tuy không to bằng ổ cứng NASA nhưng vẫn nhớ rõ thông tin của bạn nè ✨:',
    mem.name ? `• **Tên:** ${mem.name}` : '',
    mem.age ? `• **Tuổi:** ${mem.age} tuổi` : '',
    mem.location ? `• **Nơi ở hiện tại:** ${mem.location}` : '',
    mem.hometown ? `• **Quê quán:** ${mem.hometown}` : '',
    mem.note ? `• **Ghi chú:** ${mem.note}` : '',
  ].filter(Boolean);

  const jpParts: string[] = [];
  if (mem.name) jpParts.push(`わたしは${mem.name}です。`);
  if (mem.age) jpParts.push(`${mem.age}さいです。`);
  if (mem.hometown) jpParts.push(`出身は${mem.hometown}です。`);
  if (mem.location) jpParts.push(`今、${mem.location}に住んでいます。`);
  const jpIntro = jpParts.join(' ');
  const speakSamples: AiSpeakSample[] = [];
  if (jpIntro) {
    lines.push('');
    lines.push(
      `Mẫu tự giới thiệu bằng tiếng Nhật cho riêng bạn: **「${jpIntro}」**`,
    );
    speakSamples.push({ text: jpIntro, meaning: 'Tự giới thiệu bản thân' });
  }
  lines.push(
    'Bạn muốn mình cập nhật thêm chi tiết nào hay dùng hồ sơ này để luyện hội thoại tiếng Nhật không?',
  );
  return { reply: lines.join('\n'), speakSamples };
}

function sanitizeAiChatReply(raw: string): string {
  let out = raw
    .replace(/\$\s*\\(?:rightarrow|to)\s*\$/g, '→')
    .replace(/\$\s*\\leftrightarrow\s*\$/g, '↔')
    .replace(/\$\s*\\Rightarrow\s*\$/g, '⇒')
    .replace(/\\(?:rightarrow|to)\b/g, '→')
    .replace(/\\leftrightarrow\b/g, '↔')
    .replace(/\\Rightarrow\b/g, '⇒')
    .replace(/^####\s+/gm, '### ')
    .replace(/^\s*(?:---+|\*\*\*+)\s*$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  // Strip unmatched trailing ** if an external provider clipped output mid-bold
  const boldPairs = out.match(/\*\*/g)?.length ?? 0;
  if (boldPairs % 2 === 1) {
    const lastIdx = out.lastIndexOf('**');
    if (lastIdx !== -1) {
      out = out.slice(0, lastIdx) + out.slice(lastIdx + 2);
    }
  }
  return out;
}

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private pollinationsCooldownUntil = 0;
  private voicePollinationsCooldownUntil = 0;
  private pollinationsInFlight = 0;
  private readonly inflightChat = new Map<string, Promise<AiChatResponse>>();

  constructor(
    private readonly prisma: PrismaService,
    @Optional() private readonly cache?: CacheService,
    @Optional() private readonly aiQuota?: AiQuotaService,
  ) {}

  async getQuotaStatus(
    user?: (AccessActor & { id?: string; email?: string }) | null,
    guestIp?: string,
  ): Promise<AiQuotaStatus> {
    if (this.aiQuota) {
      return this.aiQuota.getStatus(user, guestIp);
    }
    const isPro = hasProAccess(user);
    const freeLimit = Math.max(
      1,
      Math.floor(Number(process.env.AI_DAILY_LIMIT_FREE) || 30),
    );
    const proLimit = Math.max(
      1,
      Math.floor(Number(process.env.AI_DAILY_LIMIT_PRO) || 300),
    );
    const limit = isPro ? proLimit : freeLimit;
    return {
      used: 0,
      limit,
      remaining: limit,
      plan: resolveAccessTier(user),
      resetAfterSeconds: 86_400,
      proBillingEnabled: isProBillingEnabled(),
    };
  }

  private buildCacheableChatCopy(res: AiChatResponse): AiChatResponse {
    return {
      reply: res.reply,
      mode: res.mode,
      links: res.links,
      speakSamples: res.speakSamples,
      ...(res.memoryUpdated !== undefined ? { memoryUpdated: false } : {}),
    };
  }

  private getChatCacheKey(dto: AiChatDto, raw: string): string | null {
    if (!isSharedKnowledgeCacheable(dto, raw)) {
      return null;
    }
    return `ai:chat:v2:${dto.lessonSlug ?? ''}:${normalizeChatCacheQuestion(raw)}`;
  }

  async chat(
    dto: AiChatDto,
    user?: AccessActor & { id?: string; email?: string },
    guestIp?: string,
  ): Promise<AiChatResponse> {
    const raw = dto.message.trim();
    const cacheKey = this.getChatCacheKey(dto, raw);

    if (cacheKey && this.cache) {
      const cached = await this.cache.getAsync<AiChatResponse>(cacheKey);
      if (cached) {
        if (!this.aiQuota) return cached;
        const quota = await this.aiQuota.getStatus(user, guestIp);
        return { ...cached, quota };
      }

      const existing = this.inflightChat.get(cacheKey);
      if (existing) {
        const res = await existing;
        if (!this.aiQuota) return res;
        const quota = await this.aiQuota.getStatus(user, guestIp);
        return { ...res, quota };
      }

      const promise = this.executeChat(dto, user, guestIp, {
        skipPersonalContext: true,
      })
        .then(async (res) => {
          await this.cache?.setAsync(
            cacheKey,
            this.buildCacheableChatCopy(res),
            AI_CHAT_CACHE_TTL_MS,
          );
          return res;
        })
        .finally(() => {
          this.inflightChat.delete(cacheKey);
        });

      this.inflightChat.set(cacheKey, promise);
      return promise;
    }

    return this.executeChat(dto, user, guestIp);
  }

  async chatStream(
    dto: AiChatDto,
    res: Response,
    user?: AccessActor & { id?: string; email?: string },
    guestIp?: string,
  ): Promise<void> {
    const raw = dto.message.trim();
    const cacheKey = this.getChatCacheKey(dto, raw);
    const abortCtrl = new AbortController();
    const onClose = () => abortCtrl.abort();
    res.on('close', onClose);

    const initSseHeaders = () => {
      if (res.headersSent) return;
      res.status(200);
      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');
      res.setHeader('X-Accel-Buffering', 'no');
      res.flushHeaders?.();
    };

    const writeEvent = (event: string, data: unknown) => {
      if (res.writableEnded || abortCtrl.signal.aborted) return;
      res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
    };

    const streamTextInChunks = (text: string) => {
      const tokens = text.match(/\S+\s*|\n+/g) ?? [text];
      for (let i = 0; i < tokens.length; i += 3) {
        if (res.writableEnded || abortCtrl.signal.aborted) break;
        writeEvent('delta', { text: tokens.slice(i, i + 3).join('') });
      }
    };

    try {
      if (cacheKey && this.cache) {
        const cached = await this.cache.getAsync<AiChatResponse>(cacheKey);
        if (cached) {
          const quota = this.aiQuota
            ? await this.aiQuota.getStatus(user, guestIp)
            : undefined;
          const payload: AiChatResponse = {
            ...cached,
            ...(quota ? { quota } : {}),
          };
          initSseHeaders();
          streamTextInChunks(payload.reply);
          writeEvent('done', payload);
          res.end();
          return;
        }
      }

      const prep = await this.prepareChatExecution(dto, user, guestIp, {
        skipPersonalContext: Boolean(cacheKey),
      });

      initSseHeaders();

      if (prep.kind === 'instant') {
        streamTextInChunks(prep.response.reply);
        if (cacheKey && this.cache) {
          await this.cache.setAsync(
            cacheKey,
            this.buildCacheableChatCopy(prep.response),
            AI_CHAT_CACHE_TTL_MS,
          );
        }
        writeEvent('done', prep.response);
        res.end();
        return;
      }

      let providerOverloaded = false;
      const ragContext = prep.translationSummary
        ? [...prep.promptExtras, ...prep.ragChunks, prep.translationSummary]
        : [...prep.promptExtras, ...prep.ragChunks];

      const tagFilter = createMemoryTagStreamFilter((visibleChunk) => {
        writeEvent('delta', { text: visibleChunk });
      });

      const llmReply = await this.streamUniversalAiReply(
        prep.raw,
        ragContext,
        dto.history,
        prep.skipPollinationsOnCooldown,
        prep.isPlatformQuestion,
        (token) => tagFilter.push(token),
        () => {
          providerOverloaded = true;
        },
        abortCtrl.signal,
      );
      tagFilter.flush();

      let finalResponse: AiChatResponse;
      if (llmReply?.text) {
        const cleanReply = await prep.finalizeLlmReply(llmReply.text);
        finalResponse = {
          reply: cleanReply,
          mode: llmReply.provider,
          links: prep.links.slice(0, 3),
          speakSamples: prep.speakSamples.slice(0, 3),
          ...(prep.skipPersonalContext
            ? {}
            : {
                userMemory: prep.activeMemory,
                memoryUpdated: prep.memoryUpdated,
              }),
          ...(prep.quota ? { quota: prep.quota } : {}),
        };
      } else if (prep.translationSummary) {
        finalResponse = {
          reply: prep.translationSummary,
          mode: 'translate',
          links: prep.links.slice(0, 3),
          speakSamples: prep.speakSamples.slice(0, 3),
          ...(prep.skipPersonalContext
            ? {}
            : {
                userMemory: prep.activeMemory,
                memoryUpdated: prep.memoryUpdated,
              }),
          ...(prep.quota ? { quota: prep.quota } : {}),
        };
        streamTextInChunks(finalResponse.reply);
      } else {
        finalResponse = await prep.buildOfflineFallback(providerOverloaded);
        streamTextInChunks(finalResponse.reply);
      }

      if (cacheKey && this.cache && !providerOverloaded) {
        await this.cache.setAsync(
          cacheKey,
          this.buildCacheableChatCopy(finalResponse),
          AI_CHAT_CACHE_TTL_MS,
        );
      }

      writeEvent('done', finalResponse);
      res.end();
    } catch (err) {
      if (!res.headersSent) {
        if (err instanceof HttpException) {
          res.status(err.getStatus()).json(err.getResponse());
          return;
        }
        res.status(503).json({
          code: 'AI_STREAM_ERROR',
          message:
            'Kết nối Haru AI đang tạm thời gián đoạn. Bạn thử gửi lại câu hỏi nhé!',
        });
        return;
      }
      if (!res.writableEnded && !abortCtrl.signal.aborted) {
        const msg =
          err instanceof Error && err.message
            ? err.message
            : 'Kết nối stream bị gián đoạn.';
        writeEvent('error', { message: msg });
        res.end();
      }
    } finally {
      res.off('close', onClose);
    }
  }

  private async loadStoredUserMemory(
    userId?: string,
  ): Promise<AiUserMemory | undefined> {
    if (!userId || !this.prisma?.user?.findUnique) return undefined;
    try {
      const u = await this.prisma.user.findUnique({
        where: { id: userId },
        select: {
          name: true,
          age: true,
          location: true,
          hometown: true,
          aiMemoryNote: true,
        },
      });
      if (!u) return undefined;
      return {
        ...(u.name ? { name: u.name } : {}),
        ...(typeof u.age === 'number' ? { age: u.age } : {}),
        ...(u.location ? { location: u.location } : {}),
        ...(u.hometown ? { hometown: u.hometown } : {}),
        ...(u.aiMemoryNote ? { note: u.aiMemoryNote } : {}),
      };
    } catch {
      return undefined;
    }
  }

  private async persistUserMemoryPatch(
    userId: string | undefined,
    patch: AiUserMemory,
  ): Promise<void> {
    if (!userId || !hasAnyMemoryField(patch) || !this.prisma?.user?.update) {
      return;
    }
    const data: Record<string, unknown> = {};
    if (patch.name) data.name = patch.name.slice(0, 80);
    if (typeof patch.age === 'number') data.age = patch.age;
    if (patch.location) data.location = patch.location.slice(0, 120);
    if (patch.hometown) data.hometown = patch.hometown.slice(0, 120);
    if (patch.note) data.aiMemoryNote = patch.note.slice(0, 400);
    if (Object.keys(data).length === 0) return;

    await this.prisma.user
      .update({ where: { id: userId }, data })
      .catch(() => undefined);
    this.cache?.invalidatePrefix(`ai:userctx:${userId}`);
    this.cache?.invalidatePrefix(`auth:user:${userId}`);
    this.cache?.invalidatePrefix(`progress:summary:${userId}`);
  }

  async getAiProfile(userId: string): Promise<AiUserMemory> {
    return (await this.loadStoredUserMemory(userId)) ?? {};
  }

  async updateAiProfile(
    userId: string,
    dto: UpdateAiProfileDto,
  ): Promise<AiUserMemory> {
    const data: Record<string, unknown> = {};
    if (dto.name !== undefined) data.name = dto.name || null;
    if (dto.age !== undefined) data.age = dto.age ?? null;
    if (dto.location !== undefined) data.location = dto.location || null;
    if (dto.hometown !== undefined) data.hometown = dto.hometown || null;
    if (dto.note !== undefined) data.aiMemoryNote = dto.note || null;

    if (Object.keys(data).length > 0 && this.prisma?.user?.update) {
      await this.prisma.user.update({ where: { id: userId }, data });
      this.cache?.invalidatePrefix(`ai:userctx:${userId}`);
      this.cache?.invalidatePrefix(`auth:user:${userId}`);
      this.cache?.invalidatePrefix(`progress:summary:${userId}`);
    }
    return this.getAiProfile(userId);
  }

  async clearAiProfile(userId: string): Promise<AiUserMemory> {
    if (this.prisma?.user?.update) {
      await this.prisma.user.update({
        where: { id: userId },
        data: {
          age: null,
          location: null,
          hometown: null,
          aiMemoryNote: null,
        },
      });
      this.cache?.invalidatePrefix(`ai:userctx:${userId}`);
      this.cache?.invalidatePrefix(`auth:user:${userId}`);
      this.cache?.invalidatePrefix(`progress:summary:${userId}`);
    }
    return this.getAiProfile(userId);
  }

  private async resolveTurnUserMemory(
    userId: string | undefined,
    clientProfile: AiUserMemory | undefined,
    utterance: string,
  ): Promise<{ memory: AiUserMemory; updated: boolean }> {
    const stored = await this.loadStoredUserMemory(userId);
    const extracted = extractUserMemoryFromText(utterance);

    const { merged: withClient } = mergeUserMemory(clientProfile, stored);
    const { merged: finalMem, changed: changedFromUtterance } = mergeUserMemory(
      withClient,
      extracted,
    );

    const dbDiffPatch: AiUserMemory = {};
    let shouldPersistDb = false;
    if (userId) {
      if (finalMem.name && finalMem.name !== stored?.name) {
        dbDiffPatch.name = finalMem.name;
        shouldPersistDb = true;
      }
      if (finalMem.age && finalMem.age !== stored?.age) {
        dbDiffPatch.age = finalMem.age;
        shouldPersistDb = true;
      }
      if (finalMem.location && finalMem.location !== stored?.location) {
        dbDiffPatch.location = finalMem.location;
        shouldPersistDb = true;
      }
      if (finalMem.hometown && finalMem.hometown !== stored?.hometown) {
        dbDiffPatch.hometown = finalMem.hometown;
        shouldPersistDb = true;
      }
      if (finalMem.note && finalMem.note !== stored?.note) {
        dbDiffPatch.note = finalMem.note;
        shouldPersistDb = true;
      }
      if (shouldPersistDb) {
        await this.persistUserMemoryPatch(userId, dbDiffPatch);
      }
    }

    return {
      memory: finalMem,
      updated: changedFromUtterance && hasAnyMemoryField(extracted),
    };
  }

  private async prepareChatExecution(
    dto: AiChatDto,
    user?: AccessActor & { id?: string; email?: string },
    guestIp?: string,
    options?: { skipPersonalContext?: boolean },
  ): Promise<
    | { kind: 'instant'; response: AiChatResponse }
    | {
        kind: 'ready';
        raw: string;
        lower: string;
        isPlatformQuestion: boolean;
        hasJapaneseStudyIntent: boolean;
        ragChunks: string[];
        promptExtras: string[];
        speakSamples: AiSpeakSample[];
        links: AiSuggestedLink[];
        translationSummary?: string;
        translationExactMatch: boolean;
        activeMemory: AiUserMemory;
        memoryUpdated: boolean;
        skipPersonalContext: boolean;
        skipPollinationsOnCooldown: boolean;
        quota?: AiQuotaStatus;
        finalizeLlmReply: (llmText: string) => Promise<string>;
        buildOfflineFallback: (overloaded?: boolean) => Promise<AiChatResponse>;
      }
  > {
    const quotaResult = await this.aiQuota?.consumeOrThrow(user, guestIp);
    const quota = quotaResult?.quota;
    const raw = dto.message.trim();
    const lower = raw.toLowerCase();
    const skipPersonalContext = Boolean(options?.skipPersonalContext);
    const resolved = skipPersonalContext
      ? { memory: {} as AiUserMemory, updated: false }
      : await this.resolveTurnUserMemory(user?.id, dto.userProfile, raw);
    let activeMemory = resolved.memory;
    let memoryUpdated = resolved.updated;

    const recentHistText = (dto.history ?? [])
      .slice(-4)
      .map((h) => h.content)
      .join(' ');
    const isAnaphoricFollowUp =
      Boolean(dto.history?.length) &&
      /\b(?:đó|này|trên|vừa\s*(?:nói|xong|rồi|nãy)|tiếp|thêm|tại sao|vì sao|như vậy|cụ thể|ví dụ)\b/i.test(
        lower,
      );

    const jpMatchesDirect: string[] = Array.from(
      raw.match(/[\u3040-\u30ff\u4e00-\u9fafー]+/g) ?? [],
    );
    const jpMatchesFromHist: string[] =
      jpMatchesDirect.length === 0 && isAnaphoricFollowUp
        ? Array.from(
            recentHistText.match(/[\u3040-\u30ff\u4e00-\u9fafー]+/g) ?? [],
          ).slice(-3)
        : [];
    const jpMatches: string[] =
      jpMatchesDirect.length > 0 ? jpMatchesDirect : jpMatchesFromHist;

    const lessonMatch = lower.match(/(?:bài|bai)\s*0?(\d{1,2})\b/i);
    const histLessonMatch =
      !lessonMatch && isAnaphoricFollowUp
        ? recentHistText.match(/(?:bài|bai)\s*0?(\d{1,2})\b/i)
        : null;
    const lessonOrder = lessonMatch
      ? Number(lessonMatch[1])
      : histLessonMatch
        ? Number(histLessonMatch[1])
        : undefined;

    const isTranslateIntent =
      /dịch|nghĩa\s*(của|là|tiếng\s*việt)|trong tiếng nhật nói|nói tiếng nhật|sang tiếng nhật|sang tiếng việt/i.test(
        lower,
      );
    const isMetaTranslateFollowUp =
      isAnaphoricFollowUp &&
      isTranslateIntent &&
      jpMatchesDirect.length === 0 &&
      /(?:câu|từ|chữ|đoạn|cái|ví dụ)\s*(?:đó|này|trên|vừa)/i.test(lower);

    const isPlatformQuestion =
      !isTranslateIntent &&
      /\b(?:web\s*(?:này|gì|làm|học|có)|trang\s*web|website|tính\s*năng|chức\s*năng|dùng để làm gì|nâng\s*cấp|thanh\s*toán|mb\s*bank|bảng\s*giá|gói\s*pro|lộ\s*trình\s*học|(?:web|ứng dụng|nền tảng)\s*haru|haru\s*pro)\b/i.test(
        lower,
      );

    const refersToCurrentLesson =
      Boolean(dto.lessonSlug) &&
      !lessonOrder &&
      /bài này|trong bài|mục này|ngữ pháp trên|ví dụ trên/i.test(lower);

    const levelMatch = lower.match(/\b(n[1-5])\b/i);
    const requestedLevel = levelMatch
      ? (levelMatch[1].toUpperCase() as 'N1' | 'N2' | 'N3' | 'N4' | 'N5')
      : undefined;

    const hasJapaneseStudyIntent =
      jpMatches.length > 0 ||
      Boolean(lessonOrder) ||
      Boolean(requestedLevel) ||
      refersToCurrentLesson ||
      isTranslateIntent ||
      /ngữ pháp|từ vựng|kanji|chữ hán|bộ thủ|chia thể|thể (て|ない|た|る|ば|ます)|tiếng nhật|minna|jlpt|n5|n4|n3|n2|n1|trung cấp|cao cấp|hiragana|katakana|trợ từ/i.test(
        lower,
      );

    // 0) Instant Arithmetic Answer
    const mathVal = safeEvaluateArithmetic(raw);
    if (mathVal !== null && !lessonOrder) {
      return {
        kind: 'instant',
        response: {
          reply: `Kết quả phép tính của bạn là: **${mathVal}**`,
          mode: 'haru-rag',
          links: [],
          speakSamples: [],
          ...(quota ? { quota } : {}),
        },
      };
    }

    // Search tokens strictly for targeted Japanese study queries
    const searchTerms = Array.from(
      new Set([
        ...jpMatches,
        ...(hasJapaneseStudyIntent
          ? lower
              .replace(/[^\p{L}\p{N}\s]/gu, ' ')
              .split(/\s+/)
              .filter((w) => w.length >= 3 && !STOP_WORDS.has(w))
          : []),
      ]),
    ).slice(0, 5);

    // 1) Verb Conjugation Check
    let conjResult: ConjugationResult | null = null;
    if (
      /chia|thể\s*(て|ない|た|る|ば|khả năng|bị động|sai khiến|ý định|từ điển|thông thường)/i.test(
        raw,
      ) ||
      jpMatches.some(
        (jp) =>
          jp.endsWith('ます') ||
          jp.endsWith('る') ||
          jp.endsWith('く') ||
          jp.endsWith('む'),
      )
    ) {
      for (const candidate of jpMatches) {
        const res = conjugateJapaneseVerb(candidate);
        if (res) {
          conjResult = res;
          break;
        }
      }
    }

    // 2) Targeted DB RAG lookup ONLY when relevant
    const isPro = user?.plan === 'PRO' || user?.role === 'ADMIN';
    const [learnerNote, currentLessonBrief] = await Promise.all([
      skipPersonalContext
        ? Promise.resolve(null)
        : this.getLearnerContextNote(user?.id, isPro, activeMemory),
      dto.lessonSlug && !lessonOrder && !refersToCurrentLesson
        ? this.getCompactLessonBrief(dto.lessonSlug)
        : Promise.resolve(null),
    ]);

    const shouldQueryGrammarOrVocab =
      hasJapaneseStudyIntent &&
      !lessonOrder &&
      !isTranslateIntent &&
      searchTerms.length > 0;

    const lessonPromise =
      lessonOrder &&
      lessonOrder >= 1 &&
      lessonOrder <= 80 &&
      typeof this.prisma?.lesson?.findFirst === 'function'
        ? this.prisma.lesson.findFirst({
            where: { order: lessonOrder },
            select: {
              order: true,
              slug: true,
              title: true,
              summary: true,
              isPro: true,
              vocabulary: {
                take: 10,
                select: {
                  word: true,
                  reading: true,
                  romaji: true,
                  meaningVi: true,
                },
              },
              grammar: {
                take: 6,
                orderBy: [{ orderIndex: 'asc' }, { id: 'asc' }],
                select: { pattern: true, meaningVi: true, structure: true },
              },
            },
          })
        : refersToCurrentLesson &&
            dto.lessonSlug &&
            typeof this.prisma?.lesson?.findUnique === 'function'
          ? this.prisma.lesson.findUnique({
              where: { slug: dto.lessonSlug },
              select: {
                order: true,
                slug: true,
                title: true,
                summary: true,
                isPro: true,
                vocabulary: {
                  take: 6,
                  select: {
                    word: true,
                    reading: true,
                    romaji: true,
                    meaningVi: true,
                  },
                },
                grammar: {
                  take: 5,
                  orderBy: [{ orderIndex: 'asc' }, { id: 'asc' }],
                  select: { pattern: true, meaningVi: true, structure: true },
                },
              },
            })
          : Promise.resolve(null);

    const nonLevelTerms = searchTerms.filter(
      (t) => !/^n[1-5]$/i.test(t) && t !== 'jlpt',
    );

    const grammarWhere: Prisma.GrammarWhereInput = {
      ...(requestedLevel ? { level: requestedLevel } : {}),
      ...(nonLevelTerms.length > 0
        ? {
            OR: nonLevelTerms.flatMap((t) => [
              { pattern: { contains: t, mode: 'insensitive' as const } },
              { structure: { contains: t, mode: 'insensitive' as const } },
              ...(jpMatches.length === 0
                ? [{ meaningVi: { contains: t, mode: 'insensitive' as const } }]
                : []),
            ]),
          }
        : {}),
    };
    if (/phân\s*biệt|khác/i.test(lower) && jpMatches.length > 0) {
      grammarWhere.AND = [
        {
          OR: jpMatches.map((jp) => ({
            pattern: { contains: jp, mode: 'insensitive' as const },
          })),
        },
      ];
    }

    const wantLevelOverview =
      Boolean(requestedLevel) && !lessonOrder && nonLevelTerms.length === 0;

    const grammarPromise =
      shouldQueryGrammarOrVocab &&
      typeof this.prisma?.grammar?.findMany === 'function' &&
      (!requestedLevel ||
        nonLevelTerms.length > 0 ||
        wantLevelOverview ||
        /ngữ pháp/i.test(lower))
        ? this.prisma.grammar.findMany({
            where: grammarWhere,
            orderBy: [
              { level: 'asc' },
              { lesson: { order: 'asc' } },
              { orderIndex: 'asc' },
              { id: 'asc' },
            ],
            take: wantLevelOverview || /ngữ pháp/i.test(lower) ? 6 : 4,
            include: {
              lesson: { select: { order: true, slug: true, title: true } },
            },
          })
        : Promise.resolve([]);

    const vocabPromise: Promise<RagVocabItem[]> =
      shouldQueryGrammarOrVocab &&
      !conjResult &&
      typeof this.prisma?.vocabulary?.findMany === 'function' &&
      (nonLevelTerms.length > 0 || wantLevelOverview || /từ vựng/i.test(lower))
        ? this.prisma.vocabulary.findMany({
            where: {
              ...(requestedLevel ? { level: requestedLevel } : {}),
              ...(nonLevelTerms.length > 0
                ? {
                    OR: nonLevelTerms.flatMap((t) => [
                      { word: { contains: t, mode: 'insensitive' as const } },
                      {
                        reading: { contains: t, mode: 'insensitive' as const },
                      },
                      { romaji: { contains: t, mode: 'insensitive' as const } },
                      ...(jpMatches.length === 0
                        ? [
                            {
                              meaningVi: {
                                contains: t,
                                mode: 'insensitive' as const,
                              },
                            },
                          ]
                        : []),
                    ]),
                  }
                : {}),
            },
            orderBy: [{ level: 'asc' }, { lesson: { order: 'asc' } }],
            take: wantLevelOverview || /từ vựng/i.test(lower) ? 8 : 5,
            select: {
              word: true,
              reading: true,
              romaji: true,
              meaningVi: true,
              lesson: { select: { order: true, slug: true } },
            },
          })
        : Promise.resolve([]);

    const kanjiPromise: Promise<RagKanjiItem[]> =
      (jpMatches.length > 0 ||
        /kanji|chữ hán|bộ thủ/i.test(lower) ||
        wantLevelOverview) &&
      typeof this.prisma?.kanji?.findMany === 'function'
        ? this.prisma.kanji.findMany({
            where: {
              ...(requestedLevel ? { level: requestedLevel } : {}),
              ...((jpMatches.length > 0 ? jpMatches : nonLevelTerms).length > 0
                ? {
                    OR: (jpMatches.length > 0
                      ? jpMatches
                      : nonLevelTerms
                    ).flatMap((t) => [
                      { char: { contains: t } },
                      { sinoVi: { contains: t, mode: 'insensitive' as const } },
                      {
                        meaningVi: {
                          contains: t,
                          mode: 'insensitive' as const,
                        },
                      },
                    ]),
                  }
                : {}),
            },
            orderBy: [{ level: 'asc' }, { strokeCount: 'asc' }],
            take: /kanji|chữ hán/i.test(lower) || wantLevelOverview ? 6 : 3,
            select: {
              char: true,
              sinoVi: true,
              meaningVi: true,
              onyomi: true,
              kunyomi: true,
              strokeCount: true,
            },
          })
        : Promise.resolve([]);

    const [matchedLesson, matchedGrammar, matchedVocab, matchedKanji] =
      await Promise.all([
        lessonPromise,
        grammarPromise,
        vocabPromise,
        kanjiPromise,
      ]);

    const links: AiSuggestedLink[] = [];
    const speakSamples: AiSpeakSample[] = [];
    const ragChunks: string[] = [];

    if (isPlatformQuestion) {
      ragChunks.push(HARU_PLATFORM_OVERVIEW);
      links.push(
        { label: 'Lộ trình 80 bài (N5→N1)', href: '/courses' },
        { label: 'Xem Haru Pro', href: '/pricing' },
      );
    }

    if (conjResult) {
      ragChunks.push(
        [
          `Bảng chia động từ **「${conjResult.input}」** (${conjResult.group}):`,
          `• Thể ます: **${conjResult.masu}** | Thể từ điển: **${conjResult.dictionary}**`,
          `• Thể て: **${conjResult.te}** | Thể た: **${conjResult.ta}** | Thể ない: **${conjResult.nai}**`,
          `• Khả năng: ${conjResult.potential} | Ý định: ${conjResult.volitional} | Điều kiện ば: ${conjResult.conditionalBa}`,
          `• Bị động: ${conjResult.passive} | Sai khiến: ${conjResult.causative}`,
        ].join('\n'),
      );
      speakSamples.push(
        { text: conjResult.masu, meaning: 'Thể ます' },
        { text: conjResult.te.split(' ')[0], meaning: 'Thể て' },
      );
      links.push({ label: 'Tra Ngữ pháp 80 bài', href: '/grammar' });
    }

    if (matchedLesson) {
      const prefix = `Bài ${String(matchedLesson.order).padStart(2, '0')}`;
      ragChunks.push(
        [
          `### ${matchedLesson.title} (${matchedLesson.isPro && !isPro ? 'Thuộc gói Haru Pro' : 'Đang mở học ngay'})`,
          matchedLesson.summary
            ? `**Trọng tâm:** ${matchedLesson.summary}`
            : '',
          matchedLesson.grammar.length > 0
            ? `**Ngữ pháp trong bài:**\n${matchedLesson.grammar
                .map(
                  (g) =>
                    `• **${g.pattern}** — ${g.meaningVi}${g.structure ? ` (\`${g.structure}\`)` : ''}`,
                )
                .join('\n')}`
            : '',
          matchedLesson.vocabulary.length > 0
            ? `**Từ vựng tiêu biểu:**\n${matchedLesson.vocabulary
                .map(
                  (v) =>
                    `• **${v.word}** (${v.reading} / ${v.romaji}): ${v.meaningVi}`,
                )
                .join('\n')}`
            : '',
        ]
          .filter(Boolean)
          .join('\n'),
      );
      matchedLesson.vocabulary.slice(0, 2).forEach((v) => {
        speakSamples.push({ text: v.reading || v.word, meaning: v.meaningVi });
      });
      links.push({
        label: `Mở ${prefix}`,
        href: `/lessons/${matchedLesson.slug}`,
      });
    }

    if (matchedGrammar.length > 0) {
      for (const g of matchedGrammar) {
        const examples = Array.isArray(g.examples)
          ? (g.examples as { jp: string; vi: string }[]).slice(0, 2)
          : [];
        ragChunks.push(
          [
            `Ngữ pháp **${g.pattern}** (${g.lesson ? `Bài ${String(g.lesson.order).padStart(2, '0')}` : g.level}): **${g.meaningVi}**`,
            g.structure ? `Công thức: \`${g.structure}\`` : '',
            examples.length > 0
              ? `Ví dụ:\n${examples.map((ex) => `• ${ex.jp} (${ex.vi})`).join('\n')}`
              : '',
          ]
            .filter(Boolean)
            .join('\n'),
        );
        if (examples[0]) {
          speakSamples.push({ text: examples[0].jp, meaning: examples[0].vi });
        }
        if (
          g.lesson?.slug &&
          !links.some((l) => l.href === `/lessons/${g.lesson!.slug}`)
        ) {
          links.push({
            label: `Học Bài ${String(g.lesson.order).padStart(2, '0')}`,
            href: `/lessons/${g.lesson.slug}`,
          });
        }
      }
    }

    if (matchedVocab.length > 0) {
      ragChunks.push(
        `**Từ vựng liên quan:**\n${matchedVocab
          .map(
            (v) =>
              `• **${v.word}** (${v.reading} / ${v.romaji}) — **${v.meaningVi}**${
                v.lesson
                  ? ` [Bài ${String(v.lesson.order).padStart(2, '0')}]`
                  : ''
              }`,
          )
          .join('\n')}`,
      );
      matchedVocab.slice(0, 2).forEach((v) => {
        speakSamples.push({ text: v.reading || v.word, meaning: v.meaningVi });
      });
    }

    if (requestedLevel && !isPlatformQuestion) {
      links.push(
        {
          label: `Lộ trình ${requestedLevel}`,
          href: `/courses?level=${requestedLevel}`,
        },
        {
          label: `Ngữ pháp ${requestedLevel}`,
          href: `/grammar?level=${requestedLevel}`,
        },
        {
          label: `Đề thi ${requestedLevel}`,
          href: `/jlpt/${requestedLevel}`,
        },
      );
    }

    if (matchedKanji.length > 0) {
      ragChunks.push(
        `**Chữ Hán (Kanji):**\n${matchedKanji
          .map(
            (k) =>
              `• **${k.char}** (${k.sinoVi}) — ${k.meaningVi} | On: ${k.onyomi || '—'} | Kun: ${k.kunyomi || '—'} (${k.strokeCount} nét)`,
          )
          .join('\n')}`,
      );
      links.push({ label: 'Xem Kanji & Khối 3D', href: '/kanji' });
    }

    if (speakSamples.length === 0 && jpMatches[0]) {
      speakSamples.push({ text: jpMatches[0] });
    }

    const promptExtras: string[] = [];
    if (learnerNote) {
      promptExtras.push(learnerNote);
    } else if (!skipPersonalContext) {
      promptExtras.push(formatMemoryForSystemPrompt(activeMemory));
    }
    if (currentLessonBrief) promptExtras.push(currentLessonBrief);

    if (!skipPersonalContext && isPersonalMemoryQuery(lower)) {
      const personalSummary = buildPersonalMemoryReply(activeMemory);
      promptExtras.push(
        `Dữ liệu xác thực khi người dùng hỏi về hồ sơ của chính họ:\n${personalSummary.reply}`,
      );
    }

    // Helper to extract any <haru_memory> tag emitted by LLM & persist cleanly
    const finalizeLlmReply = async (llmText: string) => {
      const { cleanText, memory: llmMem } = extractAndStripChatMemory(llmText);
      if (!skipPersonalContext && hasAnyMemoryField(llmMem)) {
        const { merged, changed } = mergeUserMemory(activeMemory, llmMem);
        if (changed) {
          activeMemory = merged;
          memoryUpdated = true;
          await this.persistUserMemoryPatch(user?.id, llmMem);
        }
      }
      const cleanReply = sanitizeAiChatReply(cleanText);
      await this.enrichSamplesAndLinks(cleanReply, speakSamples, links);
      return cleanReply;
    };

    let translationSummary: string | undefined;
    let translationExactMatch = false;
    if (isTranslateIntent && !isMetaTranslateFollowUp) {
      const translated = await this.translateWithMyMemory(raw, jpMatches);
      if (translated) {
        if (translated.jpText) {
          speakSamples.unshift({ text: translated.jpText });
        }
        translationSummary = translated.summary;
        translationExactMatch = translated.exactMatch === true;
      }
    }

    const withMeta = (payload: AiChatResponse): AiChatResponse => ({
      ...payload,
      ...(skipPersonalContext
        ? {}
        : { userMemory: activeMemory, memoryUpdated }),
      ...(quota ? { quota } : {}),
    });

    const buildOfflineFallback = async (
      overloaded = false,
    ): Promise<AiChatResponse> => {
      if (!skipPersonalContext && isPersonalMemoryQuery(lower)) {
        const personal = buildPersonalMemoryReply(activeMemory);
        return withMeta({
          reply: personal.reply,
          mode: 'haru-rag',
          links: [{ label: 'Cài đặt hồ sơ', href: '/settings' }],
          speakSamples: personal.speakSamples,
        });
      }
      if (!skipPersonalContext && memoryUpdated) {
        const personal = buildPersonalMemoryReply(activeMemory);
        return withMeta({
          reply: `Mình đã ghi nhớ thông tin mới của bạn rồi nhé! ✨\n\n${personal.reply}`,
          mode: 'haru-rag',
          links: [{ label: 'Cài đặt hồ sơ', href: '/settings' }],
          speakSamples: personal.speakSamples,
          memoryUpdated: true,
        });
      }

      if (ragChunks.length > 0) {
        return withMeta({
          reply: ragChunks.join('\n\n'),
          mode: 'haru-rag',
          links: links.slice(0, 3),
          speakSamples: speakSamples.slice(0, 3),
        });
      }

      if (!hasJapaneseStudyIntent && !isPlatformQuestion) {
        const wikiAnswer = await this.searchVietnameseKnowledge(raw);
        if (wikiAnswer) {
          return withMeta({
            reply: wikiAnswer,
            mode: 'knowledge',
            links: [],
            speakSamples: [],
          });
        }
      }

      if (
        /(?:^|[\s,!?.])(?:xin chào|chào bạn|chào|lô|alo|hello|hi|ohayou|konnichiwa)(?:[\s,!?.]|$)/i.test(
          lower.slice(0, 200),
        )
      ) {
        const greetingName =
          !skipPersonalContext && activeMemory.name
            ? ` **${activeMemory.name}**`
            : '';
        return withMeta({
          reply: `Chào${greetingName}! 👋 「こんにちは！」 Mình là **Haru AI Sensei** — thầy giáo kiêm bạn tấu hài chống buồn ngủ đây 🌸\nHôm nay bạn muốn "xử đẹp" **từ vựng**, **ngữ pháp**, **dịch câu Việt ↔ Nhật**, hay tám chuyện gì với mình nào?`,
          mode: 'haru-rag',
          links: [{ label: 'Lộ trình 80 bài (N5→N1)', href: '/courses' }],
          speakSamples: [{ text: 'こんにちは' }],
        });
      }
      if (/cảm ơn|arigatou|thanks/i.test(lower)) {
        return withMeta({
          reply:
            'Không có chi đâu nè! 😉 「どういたしまして！」 Được giúp bạn "cày" tiếng Nhật là niềm vui của thầy giáo chạy bằng cơm điện như mình rồi!',
          mode: 'haru-rag',
          links: [],
          speakSamples: [{ text: 'どういたしまして' }],
        });
      }

      if (overloaded) {
        return withMeta({
          reply: [
            'Hệ thống AI tạo sinh đang tạm thời quá tải hoặc bận trong giây lát — bạn thử hỏi lại sau ít giây nhé!',
            'Trong lúc chờ, bạn vẫn có thể tra nhanh **Từ vựng**, **Ngữ pháp**, **Kanji 3D** hoặc làm **bài tập JLPT** ở các mục bên dưới.',
          ].join('\n\n'),
          mode: 'haru-rag',
          links: [
            { label: 'Tra Từ vựng', href: '/vocabulary' },
            { label: 'Khám phá Kanji 3D', href: '/kanji' },
          ],
          speakSamples: [],
        });
      }

      return withMeta({
        reply: [
          `Mình chưa tìm thấy từ hoặc dữ liệu chính xác cho **"${raw}"** trong từ điển tiếng Nhật hay Wikipedia.`,
          'Nếu bạn đang gõ theo phiên âm Romaji (ví dụ *minano / minna no*, *haru*, *sakura*) hoặc muốn hỏi về một chủ đề cụ thể, bạn thử viết rõ thêm ngữ cảnh hoặc chọn chính tả gần đúng để mình phân tích **Tiếng Nhật · Kanji · Nghĩa tiếng Việt** chi tiết nhất nhé!',
        ].join('\n\n'),
        mode: 'haru-rag',
        links: [
          { label: 'Tra Từ vựng 80 bài', href: '/vocabulary' },
          { label: 'Khám phá Kanji 3D', href: '/kanji' },
        ],
        speakSamples: [],
      });
    };

    const skipPollinationsOnCooldown = translationSummary
      ? translationExactMatch
      : ragChunks.length > 0 && !/[?？]$/.test(raw);

    return {
      kind: 'ready',
      raw,
      lower,
      isPlatformQuestion,
      hasJapaneseStudyIntent,
      ragChunks,
      promptExtras,
      speakSamples,
      links,
      translationSummary,
      translationExactMatch,
      activeMemory,
      memoryUpdated,
      skipPersonalContext,
      skipPollinationsOnCooldown,
      quota,
      finalizeLlmReply,
      buildOfflineFallback,
    };
  }

  private async executeChat(
    dto: AiChatDto,
    user?: AccessActor & { id?: string; email?: string },
    guestIp?: string,
    options?: { skipPersonalContext?: boolean },
  ): Promise<AiChatResponse> {
    const prep = await this.prepareChatExecution(dto, user, guestIp, options);
    if (prep.kind === 'instant') {
      return prep.response;
    }

    const withMeta = (payload: AiChatResponse): AiChatResponse => ({
      ...payload,
      ...(prep.skipPersonalContext
        ? {}
        : {
            userMemory: prep.activeMemory,
            memoryUpdated: prep.memoryUpdated,
          }),
      ...(prep.quota ? { quota: prep.quota } : {}),
    });

    const ragContext = prep.translationSummary
      ? [...prep.promptExtras, ...prep.ragChunks, prep.translationSummary]
      : [...prep.promptExtras, ...prep.ragChunks];

    const llmReply = await this.generateUniversalAiReply(
      prep.raw,
      ragContext,
      dto.history,
      prep.skipPollinationsOnCooldown,
      prep.isPlatformQuestion,
    );

    if (llmReply) {
      const cleanReply = await prep.finalizeLlmReply(llmReply.text);
      return withMeta({
        reply: cleanReply,
        mode: llmReply.provider,
        links: prep.links.slice(0, 3),
        speakSamples: prep.speakSamples.slice(0, 3),
      });
    }

    if (prep.translationSummary) {
      return withMeta({
        reply: prep.translationSummary,
        mode: 'translate',
        links: prep.links.slice(0, 3),
        speakSamples: prep.speakSamples.slice(0, 3),
      });
    }

    return prep.buildOfflineFallback();
  }

  private async translateWithMyMemory(
    raw: string,
    jpMatches: string[],
  ): Promise<{
    summary: string;
    jpText?: string;
    translatedText: string;
    kanjiInfo?: string;
    exactMatch?: boolean;
  } | null> {
    const cleaned = stripTranslationIntentPrompt(raw);

    const targetQuery = cleaned || raw;
    if (!targetQuery) return null;

    // Curated Japanese romaji/kanji vocabulary dictionary with Kanji + Sino-Vi + Japanese + Meaning
    const ROMAJI_WORD_MAP: Record<
      string,
      { jp: string; kanji: string; reading: string; vi: string }
    > = {
      minano: {
        jp: 'みんなの',
        kanji: '皆の (GIAI · mọi người)',
        reading: 'minna no',
        vi: 'Của mọi người (thường gọi tắt bộ giáo trình nổi tiếng "Minna no Nihongo" — Tiếng Nhật cho mọi người)',
      },
      minnano: {
        jp: 'みんなの',
        kanji: '皆の (GIAI · mọi người)',
        reading: 'minna no',
        vi: 'Của mọi người (từ gốc trong "Minna no Nihongo" — Tiếng Nhật cho mọi người)',
      },
      minna: {
        jp: 'みんな',
        kanji: '皆 (GIAI · tất cả)',
        reading: 'minna / mina',
        vi: 'Mọi người / Tất cả mọi người',
      },
      'minna no nihongo': {
        jp: 'みんなの日本語',
        kanji: '皆の日本語 (GIAI · NHẬT BẢN NGỮ)',
        reading: 'Minna no Nihongo',
        vi: 'Tiếng Nhật cho mọi người (bộ giáo trình nền tảng N5–N4 trong lộ trình Haru N5–N1)',
      },
      nihongo: {
        jp: '日本語',
        kanji: '日本語 (NHẬT BẢN NGỮ)',
        reading: 'nihongo',
        vi: 'Tiếng Nhật',
      },
      haru: {
        jp: 'はる',
        kanji: '春 (XUÂN)',
        reading: 'haru',
        vi: 'Mùa xuân (cũng là tên nền tảng Haru: khởi đầu tươi mới)',
      },
      natsu: {
        jp: 'なつ',
        kanji: '夏 (HẠ)',
        reading: 'natsu',
        vi: 'Mùa hè',
      },
      aki: {
        jp: 'あき',
        kanji: '秋 (THU)',
        reading: 'aki',
        vi: 'Mùa thu',
      },
      fuyu: {
        jp: 'ふゆ',
        kanji: '冬 (ĐÔNG)',
        reading: 'fuyu',
        vi: 'Mùa đông',
      },
      sakura: {
        jp: 'さくら',
        kanji: '桜 (ANH)',
        reading: 'sakura',
        vi: 'Hoa anh đào',
      },
      yuki: {
        jp: 'ゆき',
        kanji: '雪 (TUYẾT)',
        reading: 'yuki',
        vi: 'Tuyết',
      },
      ame: {
        jp: 'あめ',
        kanji: '雨 (VŨ)',
        reading: 'ame',
        vi: 'Mưa',
      },
      momo: {
        jp: 'もも',
        kanji: '桃 (ĐÀO)',
        reading: 'momo',
        vi: 'Quả đào / Màu hồng đào',
      },
      nihon: {
        jp: 'にほん',
        kanji: '日本 (NHẬT BẢN)',
        reading: 'nihon / nippon',
        vi: 'Nhật Bản',
      },
      sensei: {
        jp: 'せんせい',
        kanji: '先生 (TIÊN SINH)',
        reading: 'sensei',
        vi: 'Thầy giáo / Cô giáo / Bác sĩ',
      },
      tomodachi: {
        jp: 'ともだち',
        kanji: '友達 (HỮU ĐẠT)',
        reading: 'tomodachi',
        vi: 'Bạn bè',
      },
      arigatou: {
        jp: 'ありがとう',
        kanji: '有り難う (HỮU NAN)',
        reading: 'arigatou',
        vi: 'Cảm ơn',
      },
      konnichiwa: {
        jp: 'こんにちは',
        kanji: '今日は (KIM NHẬT)',
        reading: 'konnichiwa',
        vi: 'Xin chào (ban ngày)',
      },
      ohayou: {
        jp: 'おはよう',
        kanji: 'お早う (TẢO)',
        reading: 'ohayou',
        vi: 'Chào buổi sáng',
      },
      sayonara: {
        jp: 'さようなら',
        kanji: '左様なら (TẢ DẠNG)',
        reading: 'sayonara',
        vi: 'Tạm biệt',
      },
      sugoi: {
        jp: 'すごい',
        kanji: '凄い (THÊ)',
        reading: 'sugoi',
        vi: 'Tuyệt vời / Đỉnh quá / Khủng khiếp',
      },
      kawaii: {
        jp: 'かわいい',
        kanji: '可愛い (KHẢ ÁI)',
        reading: 'kawaii',
        vi: 'Dễ thương / Đáng yêu',
      },
      daijoubu: {
        jp: '大丈夫',
        kanji: '大丈夫 (ĐẠI TRƯỢNG PHU)',
        reading: 'daijoubu',
        vi: 'Không sao / Ổn rồi',
      },
      ganbatte: {
        jp: '頑張って',
        kanji: '頑張って (NGOAN TRƯƠNG)',
        reading: 'ganbatte',
        vi: 'Cố lên nhé',
      },
    };

    const normalizedQuery = targetQuery.toLowerCase();
    const romajiHit = ROMAJI_WORD_MAP[normalizedQuery];
    if (romajiHit) {
      return {
        jpText: romajiHit.jp,
        translatedText: romajiHit.vi,
        kanjiInfo: romajiHit.kanji,
        exactMatch: true,
        summary: [
          `### Giải nghĩa tiếng Nhật chi tiết`,
          `• **Tiếng Nhật (Kana):** **${romajiHit.jp}**`,
          `• **Kanji & Hán Việt:** **${romajiHit.kanji}**`,
          `• **Phiên âm (Romaji):** \`${romajiHit.reading}\``,
          `• **Nghĩa tiếng Việt:** **${romajiHit.vi}**`,
        ].join('\n'),
      };
    }

    const asksToVi =
      /tiếng\s*việt|nghĩa\s*(?:của|là)/i.test(raw) &&
      !/sang\s*tiếng\s*nhật|ra\s*tiếng\s*nhật/i.test(raw);
    if (asksToVi && /^[a-z\s'-]{2,40}$/i.test(targetQuery)) {
      const dbVocab = await this.prisma?.vocabulary?.findFirst({
        where: { romaji: { equals: normalizedQuery, mode: 'insensitive' } },
        select: { word: true, reading: true, romaji: true, meaningVi: true },
      });
      if (dbVocab) {
        const kanjiMeta = await this.lookupKanjiSummary(dbVocab.word);
        return {
          jpText: dbVocab.word,
          translatedText: dbVocab.meaningVi,
          kanjiInfo: kanjiMeta ?? undefined,
          exactMatch: true,
          summary: [
            `### Giải nghĩa từ vựng tiếng Nhật`,
            `• **Tiếng Nhật:** **${dbVocab.reading || dbVocab.word}**`,
            kanjiMeta
              ? `• **Kanji & Hán Việt:** ${kanjiMeta}`
              : `• **Chữ viết:** **${dbVocab.word}**`,
            `• **Phiên âm (Romaji):** \`${dbVocab.romaji}\``,
            `• **Nghĩa tiếng Việt:** **${dbVocab.meaningVi}**`,
          ].join('\n'),
        };
      }
    }

    const isJaToVi = jpMatches.join('').length > targetQuery.length * 0.35;
    const langpair = isJaToVi ? 'ja|vi' : 'vi|ja';

    try {
      const res = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(targetQuery)}&langpair=${langpair}`,
        { signal: AbortSignal.timeout(5_000) },
      );
      if (!res.ok) return null;
      const json = (await res.json()) as {
        responseData?: { translatedText?: string };
      };
      const translatedText = json.responseData?.translatedText?.trim();
      if (!translatedText) return null;

      if (isJaToVi) {
        const kanjiMeta = await this.lookupKanjiSummary(targetQuery);
        return {
          jpText: jpMatches[0] || targetQuery,
          translatedText,
          kanjiInfo: kanjiMeta ?? undefined,
          summary: [
            `### Kết quả dịch Nhật → Việt`,
            `• **Tiếng Nhật:** **${targetQuery}**`,
            kanjiMeta ? `• **Kanji & Hán Việt:** ${kanjiMeta}` : '',
            `• **Nghĩa tiếng Việt:** **${translatedText}**`,
          ]
            .filter(Boolean)
            .join('\n'),
        };
      }

      const kanjiMeta = await this.lookupKanjiSummary(translatedText);
      const hasKanji = /[\u4e00-\u9faf]/.test(translatedText);
      const romajiHint = !hasKanji ? toRomaji(translatedText) : '';
      const hasRomajiDiff = Boolean(
        romajiHint && romajiHint !== translatedText,
      );
      return {
        jpText: translatedText,
        translatedText,
        kanjiInfo: kanjiMeta ?? undefined,
        summary: [
          `### Kết quả dịch Việt → Nhật`,
          `• **Nghĩa tiếng Việt:** ${targetQuery}`,
          `• **Tiếng Nhật:** **「${translatedText}」**`,
          kanjiMeta ? `• **Kanji & Hán Việt:** ${kanjiMeta}` : '',
          hasRomajiDiff ? `• **Phiên âm Romaji:** \`${romajiHint}\`` : '',
        ]
          .filter(Boolean)
          .join('\n'),
      };
    } catch {
      return null;
    }
  }

  private async lookupKanjiSummary(text: string): Promise<string | null> {
    const chars = Array.from(
      new Set(text.match(/[\u4e00-\u9faf]/g) ?? []),
    ).slice(0, 6);
    if (chars.length === 0 || !this.prisma?.kanji) return null;
    try {
      const found = await this.prisma.kanji.findMany({
        where: { char: { in: chars } },
        select: { char: true, sinoVi: true, meaningVi: true },
      });
      if (found.length === 0) return null;
      return found
        .map((k) => `**${k.char}** (${k.sinoVi}: ${k.meaningVi})`)
        .join(' · ');
    } catch {
      return null;
    }
  }

  private async searchVietnameseKnowledge(
    rawQuery: string,
  ): Promise<string | null> {
    const cleanQuery = rawQuery
      .replace(
        /\b(?:ai là|cho biết|giải thích|là gì|ở đâu|bao nhiêu|nào)\b/gi,
        ' ',
      )
      .replace(/[?!.]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    // Split multi-part questions like "A và B" and query top 2 subjects cleanly
    const subQueries = cleanQuery
      .split(/\s+và\s+/i)
      .map((s) => s.trim())
      .filter((s) => s.length >= 2)
      .slice(0, 2);

    const queriesToRun = subQueries.length > 0 ? subQueries : [rawQuery];
    const snippets: string[] = [];

    for (const q of queriesToRun) {
      try {
        const searchRes = await fetch(
          `https://vi.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(q)}&format=json&utf8=1&srlimit=1`,
          { signal: AbortSignal.timeout(5_000) },
        );
        if (!searchRes.ok) continue;
        const searchJson = (await searchRes.json()) as {
          query?: { search?: { title: string }[] };
        };
        const title = searchJson.query?.search?.[0]?.title;
        if (!title) continue;

        const sumRes = await fetch(
          `https://vi.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`,
          { signal: AbortSignal.timeout(5_000) },
        );
        if (!sumRes.ok) continue;
        const sumJson = (await sumRes.json()) as {
          title?: string;
          extract?: string;
        };
        if (sumJson.extract) {
          snippets.push(`### ${sumJson.title || title}\n${sumJson.extract}`);
        }
      } catch {
        // Ignore single lookup failure
      }
    }

    return snippets.length > 0 ? snippets.join('\n\n') : null;
  }

  private async getLearnerContextNote(
    userId: string | undefined,
    isPro: boolean,
    memoryOverride?: AiUserMemory,
  ): Promise<string | null> {
    if (!userId || !this.prisma?.user?.findUnique) {
      return memoryOverride
        ? formatMemoryForSystemPrompt(memoryOverride)
        : null;
    }
    const loader = async () => {
      const [u, completed, srsLearned, srsDue] = await Promise.all([
        this.prisma.user.findUnique({
          where: { id: userId },
          select: {
            name: true,
            age: true,
            location: true,
            hometown: true,
            aiMemoryNote: true,
            jlptLevel: true,
            streakDays: true,
          },
        }),
        this.prisma.userProgress.count({
          where: { userId, status: 'COMPLETED' },
        }),
        this.prisma.srsCard
          ?.count({
            where: { userId, repetitions: { gte: 2 } },
          })
          .catch(() => 0) ?? Promise.resolve(0),
        this.prisma.srsCard
          ?.count({
            where: { userId, dueDate: { lte: new Date() } },
          })
          .catch(() => 0) ?? Promise.resolve(0),
      ]);
      if (!u) return null;
      const dbMem: AiUserMemory = {
        ...(u.name ? { name: u.name } : {}),
        ...(typeof u.age === 'number' ? { age: u.age } : {}),
        ...(u.location ? { location: u.location } : {}),
        ...(u.hometown ? { hometown: u.hometown } : {}),
        ...(u.aiMemoryNote ? { note: u.aiMemoryNote } : {}),
      };
      const effectiveMem = memoryOverride
        ? mergeUserMemory(dbMem, memoryOverride).merged
        : dbMem;
      const weaknessSummary = await computeUserWeaknesses(this.prisma, userId);
      const weaknessNote = formatWeaknessContextNote(weaknessSummary);
      const cognitive = await buildCognitiveLearnerProfile(
        this.prisma,
        userId,
      ).catch(() => null);
      const cognitiveNote = cognitive
        ? `Mô hình nhận thức BKT/Glicko-2: rating ${cognitive.glicko2.rating} (~${cognitive.glicko2.estimatedJlpt}), sẵn sàng thi ${cognitive.examReadinessPct}%, kỹ năng cần kéo nhất: ${cognitive.skills
            .filter((s) => cognitive.topWeakSkills.includes(s.skill))
            .map((s) => `${s.labelVi} (${s.masteryPct}%)`)
            .join(', ')}.`
        : '';
      return [
        formatMemoryForSystemPrompt(effectiveMem),
        `Tiến độ học hiện tại: Trình độ đồng bộ JLPT ${u.jlptLevel} (hãy điều chỉnh độ khó từ vựng, ngữ pháp và giải thích sát theo mức ${u.jlptLevel}), gói ${isPro ? 'Haru Pro' : 'Miễn phí'}, đã xong ${completed}/80 bài (N5–N1), thuộc ${srsLearned} từ SRS${srsDue > 0 ? ` (${srsDue} thẻ đến hạn ôn)` : ''}, chuỗi ${u.streakDays} ngày liên tiếp.`,
        cognitiveNote,
        weaknessNote,
      ]
        .filter(Boolean)
        .join('\n');
    };
    if (this.cache && !memoryOverride) {
      return this.cache.getOrSet(
        `ai:userctx:${userId}:${isPro}`,
        loader,
        60_000,
      );
    }
    return loader();
  }

  private async getCompactLessonBrief(slug: string): Promise<string | null> {
    if (!this.prisma?.lesson?.findUnique) return null;
    const loader = async () => {
      const lesson = await this.prisma.lesson.findUnique({
        where: { slug },
        select: { order: true, title: true, summary: true },
      });
      if (!lesson) return null;
      return `Người học đang mở trang ${lesson.title} (Bài ${String(lesson.order).padStart(2, '0')}${lesson.summary ? `: ${lesson.summary}` : ''}).`;
    };
    if (this.cache) {
      return this.cache.getOrSet(`ai:lessonbrief:${slug}`, loader, 300_000);
    }
    return loader();
  }

  private async enrichSamplesAndLinks(
    replyText: string,
    speakSamples: AiSpeakSample[],
    links: AiSuggestedLink[],
  ): Promise<void> {
    const seen = new Set(speakSamples.map((s) => s.text));
    const matches = replyText.matchAll(
      /「([\u3040-\u30ff\u4e00-\u9faf\s、。？！ー]{2,45})」/g,
    );
    for (const m of matches) {
      if (speakSamples.length >= 3) break;
      const phrase = m[1]?.trim();
      if (phrase && !seen.has(phrase)) {
        seen.add(phrase);
        speakSamples.push({ text: phrase });
      }
    }

    if (
      /kanji|chữ hán|漢字/i.test(replyText) &&
      !links.some((l) => l.href === '/kanji')
    ) {
      links.push({ label: 'Xem Kanji 3D', href: '/kanji' });
    }

    const lessonMention = replyText.match(/\bBài\s*0?([1-9]|[1-7]\d|80)\b/i);
    if (lessonMention && this.prisma?.lesson?.findFirst && links.length < 3) {
      const order = Number(lessonMention[1]);
      const found = await this.prisma.lesson
        .findFirst({
          where: { order },
          select: { slug: true, order: true },
        })
        .catch(() => null);
      if (found && !links.some((l) => l.href === `/lessons/${found.slug}`)) {
        links.push({
          label: `Mở Bài ${String(found.order).padStart(2, '0')}`,
          href: `/lessons/${found.slug}`,
        });
      }
    }
  }

  /**
   * Normalizes chat history into strictly alternating user/model turns for Gemini APIs,
   * merging consecutive same-role messages and preventing a leading model message.
   */
  private buildGeminiContents(
    history: { role: 'user' | 'assistant'; content: string }[],
    currentUserText: string,
    inlineAudio?: { base64: string; mimeType: string },
  ): { role: 'user' | 'model'; parts: GeminiPart[] }[] {
    const merged: { role: 'user' | 'model'; text: string }[] = [];
    for (const h of history) {
      const text = h.content.trim();
      if (!text) continue;
      const role: 'user' | 'model' = h.role === 'assistant' ? 'model' : 'user';
      if (merged.length === 0 && role === 'model') {
        // Preserve opening context instead of dropping it so multi-turn logic connects from turn 1
        merged.push({
          role: 'user',
          text: `[Ngữ cảnh mở đầu cuộc trò chuyện]: ${text}`,
        });
        continue;
      }
      const last = merged[merged.length - 1];
      if (last && last.role === role) {
        last.text = `${last.text}\n${text}`;
      } else {
        merged.push({ role, text });
      }
    }
    const trimmedCurrent = currentUserText.trim();
    const out: { role: 'user' | 'model'; parts: GeminiPart[] }[] = merged.map(
      (m) => ({ role: m.role, parts: [{ text: m.text }] }),
    );

    const currentParts: GeminiPart[] = [];
    if (inlineAudio?.base64) {
      currentParts.push({
        inlineData: {
          mimeType: inlineAudio.mimeType || 'audio/webm',
          data: inlineAudio.base64,
        },
      });
    }
    if (trimmedCurrent) {
      currentParts.push({ text: trimmedCurrent });
    }

    const lastOut = out[out.length - 1];
    if (lastOut && lastOut.role === 'user') {
      lastOut.parts.push(...currentParts);
    } else {
      out.push({ role: 'user', parts: currentParts });
    }
    return out;
  }

  private trimLlmHistory(
    history?: { role: 'user' | 'assistant'; content: string }[],
  ): { role: 'user' | 'assistant'; content: string }[] {
    if (!history || history.length === 0) return [];
    return history.slice(-MAX_LLM_HISTORY_MESSAGES).map((h) => ({
      role: h.role,
      content: h.content.slice(0, 800),
    }));
  }

  private getGeminiModels(): string[] {
    const primaryModel = process.env.GEMINI_MODEL || 'gemini-3-flash-preview';
    return Array.from(
      new Set([
        primaryModel,
        'gemini-3-flash-preview',
        'gemini-3.1-flash-lite-preview',
        'gemini-3.1-flash-lite',
      ]),
    ).filter(
      (m) =>
        m !== 'gemini-3.5-flash' &&
        m !== 'gemini-3.5-flash-lite' &&
        m !== 'gemini-3.8-flash' &&
        m !== 'gemini-2.5-flash',
    );
  }

  private getOpenAiCompatibleConfigs(): {
    provider: 'openai' | 'groq';
    key: string | undefined;
    url: string;
    model: string;
  }[] {
    return [
      {
        provider: 'openai',
        key: process.env.OPENAI_API_KEY,
        url: `${(process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '')}/chat/completions`,
        model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      },
      {
        provider: 'groq',
        key: process.env.GROQ_API_KEY,
        url: 'https://api.groq.com/openai/v1/chat/completions',
        model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
      },
    ];
  }

  private async streamLlmChain(opts: {
    systemPrompt: string;
    history: { role: 'user' | 'assistant'; content: string }[];
    userText: string;
    temperature: number;
    maxTokens: number;
    skipPollinations: boolean;
    onToken: (token: string) => void;
    onOverloaded?: () => void;
    abortSignal?: AbortSignal;
  }): Promise<{
    text: string;
    provider: 'gemini' | 'openai' | 'groq' | 'ollama' | 'pollinations';
  } | null> {
    const combineSignal = (timeoutMs: number) => {
      const timeoutSig = AbortSignal.timeout(timeoutMs);
      if (opts.abortSignal && typeof AbortSignal.any === 'function') {
        return AbortSignal.any([opts.abortSignal, timeoutSig]);
      }
      return timeoutSig;
    };

    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey && !opts.abortSignal?.aborted) {
      const contents = this.buildGeminiContents(opts.history, opts.userText);
      const rankedModels = sharedLlmCircuitBreaker.selectOrderedModels(
        'gemini',
        this.getGeminiModels(),
      );
      for (const model of rankedModels) {
        if (opts.abortSignal?.aborted) break;
        const endpointKey = `gemini:${model}`;
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse&key=${encodeURIComponent(geminiKey)}`;
        const startedAt = Date.now();
        try {
          const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: opts.systemPrompt }] },
              contents,
              generationConfig: {
                temperature: opts.temperature,
                maxOutputTokens: Math.max(opts.maxTokens, 1600),
                ...(model.startsWith('gemini-3')
                  ? { thinkingConfig: { thinkingLevel: 'minimal' } }
                  : {}),
              },
            }),
            signal: combineSignal(20_000),
          });
          if (!res.ok || !res.body) {
            sharedLlmCircuitBreaker.recordFailure(
              endpointKey,
              classifyHttpFailure(res.status),
            );
            if (res.status === 429 || res.status >= 500) {
              opts.onOverloaded?.();
            }
            this.logger.warn(`Gemini stream (${model}) HTTP ${res.status}`);
            continue;
          }

          const reader = res.body.getReader();
          const decoder = new TextDecoder();
          let buffer = '';
          let fullText = '';

          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split(/\r?\n/);
            buffer = lines.pop() ?? '';
            for (const line of lines) {
              const trimmed = line.trim();
              if (!trimmed.startsWith('data:')) continue;
              const payload = trimmed.slice(5).trim();
              if (!payload || payload === '[DONE]') continue;
              try {
                const parsed = JSON.parse(payload) as {
                  candidates?: {
                    content?: {
                      parts?: { text?: string; thought?: boolean }[];
                    };
                  }[];
                };
                const parts = parsed.candidates?.[0]?.content?.parts ?? [];
                for (const p of parts) {
                  if (!p.thought && typeof p.text === 'string' && p.text) {
                    fullText += p.text;
                    opts.onToken(p.text);
                  }
                }
              } catch {
                // Ignore incomplete SSE line chunks
              }
            }
          }
          if (fullText.trim()) {
            sharedLlmCircuitBreaker.recordSuccess(
              endpointKey,
              Date.now() - startedAt,
            );
            return { text: fullText.trim(), provider: 'gemini' };
          }
        } catch (err) {
          if (!opts.abortSignal?.aborted) {
            sharedLlmCircuitBreaker.recordFailure(
              endpointKey,
              'server_or_timeout',
            );
          }
          opts.onOverloaded?.();
          this.logger.warn(`Gemini stream (${model}): ${String(err)}`);
        }
      }
    }

    for (const cfg of this.getOpenAiCompatibleConfigs()) {
      if (!cfg.key || opts.abortSignal?.aborted) continue;
      const endpointKey = `${cfg.provider}:${cfg.model}`;
      if (!sharedLlmCircuitBreaker.tryAcquire(endpointKey)) continue;
      const startedAt = Date.now();
      try {
        const res = await fetch(cfg.url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${cfg.key}`,
          },
          body: JSON.stringify({
            model: cfg.model,
            stream: true,
            temperature: opts.temperature,
            max_tokens: opts.maxTokens,
            messages: [
              { role: 'system', content: opts.systemPrompt },
              ...opts.history,
              { role: 'user', content: opts.userText },
            ],
          }),
          signal: combineSignal(15_000),
        });
        if (!res.ok || !res.body) {
          sharedLlmCircuitBreaker.recordFailure(
            endpointKey,
            classifyHttpFailure(res.status),
          );
          if (res.status === 429 || res.status >= 500) {
            opts.onOverloaded?.();
          }
          continue;
        }
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let fullText = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split(/\r?\n/);
          buffer = lines.pop() ?? '';
          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed.startsWith('data:')) continue;
            const payload = trimmed.slice(5).trim();
            if (!payload || payload === '[DONE]') continue;
            try {
              const parsed = JSON.parse(payload) as {
                choices?: { delta?: { content?: string } }[];
              };
              const delta = parsed.choices?.[0]?.delta?.content;
              if (typeof delta === 'string' && delta.length > 0) {
                fullText += delta;
                opts.onToken(delta);
              }
            } catch {
              // Ignore non-JSON heartbeat lines
            }
          }
        }
        if (fullText.trim()) {
          sharedLlmCircuitBreaker.recordSuccess(
            endpointKey,
            Date.now() - startedAt,
          );
          return { text: fullText.trim(), provider: cfg.provider };
        }
      } catch (err) {
        if (!opts.abortSignal?.aborted) {
          sharedLlmCircuitBreaker.recordFailure(
            endpointKey,
            'server_or_timeout',
          );
        }
        opts.onOverloaded?.();
        this.logger.warn(`${cfg.provider} stream fallback: ${String(err)}`);
      }
    }

    if (opts.abortSignal?.aborted) return null;

    // Fallback to non-streaming chain (Ollama / Pollinations) without double-calling Gemini/OpenAI
    const fallback = await this.callLlmChain({
      systemPrompt: opts.systemPrompt,
      history: opts.history,
      userText: opts.userText,
      temperature: opts.temperature,
      maxTokens: opts.maxTokens,
      jsonMode: false,
      skipPollinations: opts.skipPollinations,
      pollinationsPurpose: 'chat',
      skipPrimaryProviders: true,
    });
    if (fallback?.text) {
      opts.onToken(fallback.text);
      return fallback;
    }
    return null;
  }

  private async callLlmChain(opts: {
    systemPrompt: string;
    history: { role: 'user' | 'assistant'; content: string }[];
    userText: string;
    temperature: number;
    maxTokens: number;
    jsonMode: boolean;
    skipPollinations: boolean;
    pollinationsPurpose: 'chat' | 'voice';
    inlineAudio?: { base64: string; mimeType: string };
    skipPrimaryProviders?: boolean;
  }): Promise<{
    text: string;
    provider: 'gemini' | 'openai' | 'groq' | 'ollama' | 'pollinations';
  } | null> {
    const geminiKey = process.env.GEMINI_API_KEY;
    const isVoicePurpose = opts.pollinationsPurpose === 'voice';
    const chainStart = Date.now();
    const maxChainMs = isVoicePurpose ? 16_000 : 20_000;
    if (geminiKey && !opts.skipPrimaryProviders) {
      const modelsToTry = sharedLlmCircuitBreaker.selectOrderedModels(
        'gemini',
        this.getGeminiModels(),
      );
      const contents = this.buildGeminiContents(
        opts.history,
        opts.userText,
        opts.inlineAudio,
      );

      for (const model of modelsToTry) {
        if (Date.now() - chainStart > maxChainMs) break;
        const endpointKey = `gemini:${model}`;
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(geminiKey)}`;

        for (let attempt = 0; attempt < 2; attempt++) {
          const remainingMs = maxChainMs - (Date.now() - chainStart);
          if (remainingMs < 2_500) break;
          const timeoutMs = Math.min(
            remainingMs,
            isVoicePurpose ? (opts.inlineAudio ? 9_500 : 8_000) : 11_000,
          );
          const startedAt = Date.now();
          try {
            const res = await fetch(url, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                systemInstruction: { parts: [{ text: opts.systemPrompt }] },
                contents,
                generationConfig: {
                  temperature: opts.temperature,
                  maxOutputTokens: Math.max(opts.maxTokens, 2048),
                  ...(model.startsWith('gemini-3')
                    ? { thinkingConfig: { thinkingLevel: 'minimal' } }
                    : {}),
                  ...(opts.jsonMode
                    ? { responseMimeType: 'application/json' }
                    : {}),
                },
              }),
              signal: AbortSignal.timeout(timeoutMs),
            });
            if (res.ok) {
              const json = (await res.json()) as {
                candidates?: {
                  content?: { parts?: { text?: string; thought?: boolean }[] };
                }[];
              };
              const text = (json.candidates?.[0]?.content?.parts ?? [])
                .filter((p) => !p.thought)
                .map((p) => p.text ?? '')
                .join('')
                .trim();
              if (text) {
                sharedLlmCircuitBreaker.recordSuccess(
                  endpointKey,
                  Date.now() - startedAt,
                );
                return { text, provider: 'gemini' };
              }
              break;
            }
            const failureKind = classifyHttpFailure(res.status);
            sharedLlmCircuitBreaker.recordFailure(endpointKey, failureKind);
            this.logger.warn(
              `Gemini (${model}) HTTP ${res.status} on attempt ${attempt + 1}`,
            );
            // Fast-fail to next healthy model on 429/404/4xx instead of burning retries
            if (failureKind !== 'server_or_timeout') break;
            if (Date.now() - chainStart > 7_000) break;
          } catch (err) {
            sharedLlmCircuitBreaker.recordFailure(
              endpointKey,
              'server_or_timeout',
            );
            this.logger.warn(
              `Gemini (${model}) attempt ${attempt + 1}: ${String(err)}`,
            );
            break;
          }
        }
      }
      const hasUsableTextHint =
        Boolean(opts.userText?.trim()) &&
        !opts.userText.startsWith('Hãy nghe đoạn ghi âm');
      if (opts.inlineAudio && !hasUsableTextHint) return null;
    } else if (
      opts.inlineAudio &&
      (!opts.userText?.trim() ||
        opts.userText.startsWith('Hãy nghe đoạn ghi âm'))
    ) {
      return null;
    }

    const openaiConfigs = opts.skipPrimaryProviders
      ? []
      : this.getOpenAiCompatibleConfigs();

    for (const cfg of openaiConfigs) {
      if (!cfg.key) continue;
      const endpointKey = `${cfg.provider}:${cfg.model}`;
      if (!sharedLlmCircuitBreaker.tryAcquire(endpointKey)) continue;
      const startedAt = Date.now();
      try {
        const res = await fetch(cfg.url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${cfg.key}`,
          },
          body: JSON.stringify({
            model: cfg.model,
            temperature: opts.temperature,
            max_tokens: opts.maxTokens,
            ...(opts.jsonMode
              ? { response_format: { type: 'json_object' } }
              : {}),
            messages: [
              { role: 'system', content: opts.systemPrompt },
              ...opts.history,
              { role: 'user', content: opts.userText },
            ],
          }),
          signal: AbortSignal.timeout(12_000),
        });
        if (res.ok) {
          const json = (await res.json()) as {
            choices?: { message?: { content?: string } }[];
          };
          const text = json.choices?.[0]?.message?.content?.trim();
          if (text) {
            sharedLlmCircuitBreaker.recordSuccess(
              endpointKey,
              Date.now() - startedAt,
            );
            return { text, provider: cfg.provider };
          }
        } else {
          sharedLlmCircuitBreaker.recordFailure(
            endpointKey,
            classifyHttpFailure(res.status),
          );
        }
      } catch (err) {
        sharedLlmCircuitBreaker.recordFailure(endpointKey, 'server_or_timeout');
        this.logger.warn(`${cfg.provider} fallback: ${String(err)}`);
      }
    }

    const ollamaUrl = process.env.OLLAMA_BASE_URL;
    if (ollamaUrl) {
      try {
        const res = await fetch(`${ollamaUrl.replace(/\/$/, '')}/api/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model: process.env.OLLAMA_MODEL || 'qwen2.5:7b',
            stream: false,
            ...(opts.jsonMode ? { format: 'json' } : {}),
            messages: [
              { role: 'system', content: opts.systemPrompt },
              ...opts.history,
              { role: 'user', content: opts.userText },
            ],
          }),
          signal: AbortSignal.timeout(12_000),
        });
        if (res.ok) {
          const json = (await res.json()) as {
            message?: { content?: string };
          };
          const text = json.message?.content?.trim();
          if (text) return { text, provider: 'ollama' };
        }
      } catch (err) {
        this.logger.warn(`Ollama fallback: ${String(err)}`);
      }
    }

    const pollinationsKey = process.env.POLLINATIONS_API_KEY;
    const isVoice = opts.pollinationsPurpose === 'voice';
    const cooldownUntil = isVoice
      ? this.voicePollinationsCooldownUntil
      : this.pollinationsCooldownUntil;
    if (
      !pollinationsKey &&
      (Date.now() < cooldownUntil ||
        opts.skipPollinations ||
        (!isVoice && this.pollinationsInFlight >= 1))
    ) {
      return null;
    }

    if (!isVoice) this.pollinationsInFlight += 1;
    try {
      const res = await fetch('https://text.pollinations.ai/openai', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(pollinationsKey
            ? { Authorization: `Bearer ${pollinationsKey}` }
            : {}),
        },
        body: JSON.stringify({
          model: 'openai',
          temperature: opts.temperature,
          messages: [
            { role: 'system', content: opts.systemPrompt },
            ...opts.history,
            { role: 'user', content: opts.userText },
          ],
        }),
        signal: AbortSignal.timeout(isVoice ? 9_000 : 4_500),
      });
      if (res.status === 402 || res.status === 429 || res.status >= 500) {
        if (isVoice) {
          this.voicePollinationsCooldownUntil = Date.now() + 45_000;
        } else {
          this.pollinationsCooldownUntil = Date.now() + 45_000;
        }
        return null;
      }
      if (res.ok) {
        const json = (await res.json()) as {
          choices?: { message?: { content?: string } }[];
        };
        const text = json.choices?.[0]?.message?.content?.trim();
        if (text && text.length > 2) {
          return { text, provider: 'pollinations' };
        }
      }
    } catch (err) {
      if (isVoice) {
        this.voicePollinationsCooldownUntil = Date.now() + 30_000;
      } else {
        this.pollinationsCooldownUntil = Date.now() + 30_000;
      }
      this.logger.warn(`Pollinations fallback: ${String(err)}`);
    } finally {
      if (!isVoice) {
        this.pollinationsInFlight = Math.max(0, this.pollinationsInFlight - 1);
      }
    }

    return null;
  }

  private buildSenseiChatSystemPrompt(
    ragContext: string[],
    includePlatformOverview = false,
  ): string {
    return [
      'Bạn là **Haru AI Sensei** — gia sư tiếng Nhật kiến thức chuẩn 100%, nói chuyện "láo láo duyên dáng" (lém lỉnh, cà khịa vui để nhớ lâu; KHÔNG thô tục hay công kích cá nhân).',
      '• Khi học viên sai/nhầm: trêu hài 1 câu đầu (vd "Khà khà, dính bẫy ngay!", "Ồi chia thể kiểu này là người Nhật đứng hình 5 giây đó nha 😏") rồi giải thích bản chất và cách sửa ngay.',
      '• Khi học viên đúng/hay: khen bá đạo rồi gợi thêm 1 mẹo hoặc câu đố nhanh.',
      'Nguyên tắc: (1) Bám mạch lịch sử hội thoại; (2) Nêu rõ quy tắc, cấp độ JLPT (N5–N1), sắc thái và ví dụ 「...」; (3) Nếu từ sai chính tả/không tồn tại thì nói rõ và gợi ý từ đúng; (4) Giải thích từ vựng/câu gồm Nghĩa Việt · Kanji/Hán Việt (nếu có) · Kana & Romaji; (5) Nếu người dùng tiết lộ tên/tuổi/nơi ở/quê/mục tiêu mới, gắn đúng 1 thẻ cuối `<haru_memory>{"name":"...","age":22,"location":"...","hometown":"...","note":"..."}</haru_memory>` (chỉ các trường mới, không nhắc thẻ này).',
      'Định dạng: Dùng Unicode → (CẤM LaTeX $...$ hay \\rightarrow). Không dùng --- hay ####; chỉ dùng ###, •/1. và **in đậm**. Viết cô đọng, trọn câu.',
      includePlatformOverview ? HARU_PLATFORM_OVERVIEW : '',
      ragContext.length > 0
        ? `Ngữ cảnh Haru:\n${ragContext.join('\n---\n')}`
        : '',
    ]
      .filter(Boolean)
      .join('\n\n');
  }

  private async streamUniversalAiReply(
    userMessage: string,
    ragContext: string[],
    history: { role: 'user' | 'assistant'; content: string }[] | undefined,
    skipPollinationsOnCooldown: boolean,
    includePlatformOverview: boolean,
    onToken: (token: string) => void,
    onOverloaded: () => void,
    abortSignal?: AbortSignal,
  ): Promise<{
    text: string;
    provider: 'gemini' | 'openai' | 'groq' | 'ollama' | 'pollinations';
  } | null> {
    const systemPrompt = this.buildSenseiChatSystemPrompt(
      ragContext,
      includePlatformOverview,
    );
    const safeHistory = this.trimLlmHistory(history);

    return this.streamLlmChain({
      systemPrompt,
      history: safeHistory,
      userText: userMessage,
      temperature: 0.62,
      maxTokens: 1600,
      skipPollinations: skipPollinationsOnCooldown,
      onToken,
      onOverloaded,
      abortSignal,
    });
  }

  private async generateUniversalAiReply(
    userMessage: string,
    ragContext: string[],
    history: { role: 'user' | 'assistant'; content: string }[] | undefined,
    skipPollinationsOnCooldown: boolean,
    includePlatformOverview = false,
  ): Promise<{
    text: string;
    provider: 'gemini' | 'openai' | 'groq' | 'ollama' | 'pollinations';
  } | null> {
    const systemPrompt = this.buildSenseiChatSystemPrompt(
      ragContext,
      includePlatformOverview,
    );
    const safeHistory = this.trimLlmHistory(history);

    return this.callLlmChain({
      systemPrompt,
      history: safeHistory,
      userText: userMessage,
      temperature: 0.62,
      maxTokens: 1600,
      jsonMode: false,
      skipPollinations: skipPollinationsOnCooldown,
      pollinationsPurpose: 'chat',
    });
  }

  async voiceRoleplay(
    dto: AiVoiceRoleplayDto,
    user?: AccessActor & { id?: string; email?: string },
  ): Promise<AiVoiceRoleplayResponse> {
    if (
      dto.audioBase64 &&
      Buffer.byteLength(dto.audioBase64, 'utf8') > MAX_VOICE_AUDIO_BASE64_LENGTH
    ) {
      throw new BadRequestException({
        code: 'AUDIO_PAYLOAD_TOO_LARGE',
        message:
          'Đoạn ghi âm quá dài (vượt quá giới hạn ~2.5 MB). Vui lòng thu âm ngắn gọn dưới ~45 giây để hệ thống xử lý mượt mà và tiết kiệm bộ nhớ nhé!',
      });
    }
    if (isProBillingEnabled() && !hasProAccess(user)) {
      throw new ForbiddenException({
        message:
          'Tính năng Đối thoại trực tiếp với AI dành riêng cho thành viên Haru Pro',
        code: 'PRO_REQUIRED',
      });
    }

    const scenario: RoleplayScenario = dto.scenario ?? 'free';
    const isJaOnly =
      dto.immersionMode === 'ja-only' ||
      (dto.immersionMode !== 'teacher-natural' && scenario !== 'free');
    const userSpeech = dto.userSpeech?.trim() ?? '';
    const hasAudio = Boolean(dto.audioBase64 && dto.audioBase64.length > 32);
    const turnCount = Math.floor((dto.history?.length ?? 0) / 2);

    const resolved = await this.resolveTurnUserMemory(
      user?.id,
      dto.userProfile,
      userSpeech,
    );

    if (!dto.startNew && (userSpeech || hasAudio)) {
      await this.aiQuota?.consumeOrThrow(user);
      const llmTurn = await this.generateLlmVoiceRoleplay(
        scenario,
        userSpeech,
        dto.history,
        user,
        hasAudio
          ? {
              base64: dto.audioBase64!,
              mimeType: dto.audioMimeType || 'audio/webm',
            }
          : undefined,
        resolved.memory,
        resolved.updated,
        isJaOnly,
      );
      if (llmTurn) return llmTurn;
    }

    return this.buildLocalRoleplayTurn(
      scenario,
      userSpeech,
      Boolean(dto.startNew) || (!userSpeech && !hasAudio),
      turnCount,
      resolved.memory,
      resolved.updated,
      isJaOnly,
      user?.id,
    );
  }

  private async buildVoiceRagContext(
    userSpeech: string,
    scenario: RoleplayScenario,
    history: { role: 'user' | 'assistant'; content: string }[],
  ): Promise<string> {
    const scenarioMeta = ROLEPLAY_SCENARIOS[scenario];
    const parts: string[] = [];
    if (scenarioMeta.keyVocab?.length) {
      parts.push(`Từ khóa gợi ý kịch bản: ${scenarioMeta.keyVocab.join(', ')}`);
    }

    const querySource = `${userSpeech} ${history
      .slice(-2)
      .map((h) => h.content)
      .join(' ')}`.trim();
    if (!querySource) return parts.join('\n');

    const jpMatches = Array.from(
      querySource.match(/[\u3040-\u30ff\u4e00-\u9fafー]+/g) ?? [],
    ).slice(0, 4);
    for (const jp of jpMatches) {
      const conj = conjugateJapaneseVerb(jp);
      if (conj) {
        parts.push(
          `Chia động từ chuẩn [${conj.dictionary} · ${conj.group}]: ます=${conj.masu}, て=${conj.te}, た=${conj.ta}, ない=${conj.nai}, khả năng=${conj.potential}, bị động=${conj.passive}.`,
        );
        break;
      }
    }

    const keywords = Array.from(
      new Set([
        ...jpMatches,
        ...querySource
          .toLowerCase()
          .replace(/[^\p{L}\p{N}\s]/gu, ' ')
          .split(/\s+/)
          .filter((w) => w.length >= 3 && !STOP_WORDS.has(w)),
      ]),
    ).slice(0, 4);

    if (keywords.length > 0) {
      type RagGrammar = {
        pattern: string;
        level: string;
        meaningVi: string;
        structure: string | null;
      };
      type RagVocab = {
        word: string;
        reading: string;
        pitchPattern: string | null;
        meaningVi: string;
      };

      const grammarPromise: Promise<RagGrammar[]> = this.prisma?.grammar
        ?.findMany
        ? this.prisma.grammar
            .findMany({
              where: {
                OR: keywords.flatMap((t) => [
                  { pattern: { contains: t, mode: 'insensitive' as const } },
                  {
                    meaningVi: {
                      contains: t,
                      mode: 'insensitive' as const,
                    },
                  },
                ]),
              },
              take: 3,
              orderBy: [
                { level: 'asc' },
                { difficulty: 'asc' },
                { orderIndex: 'asc' },
                { id: 'asc' },
              ],
              select: {
                pattern: true,
                level: true,
                meaningVi: true,
                structure: true,
              },
            })
            .catch(() => [] as RagGrammar[])
        : Promise.resolve([] as RagGrammar[]);

      const vocabPromise: Promise<RagVocab[]> = this.prisma?.vocabulary
        ?.findMany
        ? this.prisma.vocabulary
            .findMany({
              where: {
                OR: keywords.flatMap((t) => [
                  { word: { contains: t, mode: 'insensitive' as const } },
                  {
                    meaningVi: {
                      contains: t,
                      mode: 'insensitive' as const,
                    },
                  },
                ]),
              },
              take: 4,
              select: {
                word: true,
                reading: true,
                pitchPattern: true,
                meaningVi: true,
              },
            })
            .catch(() => [] as RagVocab[])
        : Promise.resolve([] as RagVocab[]);

      const [grammars, vocabs] = await Promise.all([
        grammarPromise,
        vocabPromise,
      ]);
      if (grammars.length > 0) {
        parts.push(
          `Ngữ pháp DB liên quan: ${grammars.map((g) => `${g.pattern} (${g.level}: ${g.meaningVi}${g.structure ? ` · ${g.structure}` : ''})`).join('; ')}`,
        );
      }
      if (vocabs.length > 0) {
        parts.push(
          `Từ vựng DB liên quan: ${vocabs.map((v) => `${v.word}(${v.reading}${v.pitchPattern ? ` [${v.pitchPattern}]` : ''}): ${v.meaningVi}`).join('; ')}`,
        );
      }
    }

    return parts.join('\n');
  }

  private async generateLlmVoiceRoleplay(
    scenario: RoleplayScenario,
    userSpeech: string,
    history?: { role: 'user' | 'assistant'; content: string }[],
    user?: AccessActor & { id?: string; email?: string },
    inlineAudio?: { base64: string; mimeType: string },
    activeMemory?: AiUserMemory,
    memoryUpdatedAlready?: boolean,
    japaneseOnly = false,
  ): Promise<AiVoiceRoleplayResponse | null> {
    const scenarioMeta = ROLEPLAY_SCENARIOS[scenario];
    const isTeacherNatural = !japaneseOnly && scenario === 'free';
    const rawHist = history ?? [];
    const selectedHist =
      rawHist.length > 16 ? [rawHist[0], ...rawHist.slice(-15)] : rawHist;
    const safeHistory = selectedHist.map((h) => ({
      role: h.role,
      content: h.content.slice(0, 1400),
    }));
    const [learnerNote, voiceRagContext] = await Promise.all([
      this.getLearnerContextNote(user?.id, hasProAccess(user), activeMemory),
      this.buildVoiceRagContext(userSpeech, scenario, safeHistory),
    ]);
    const voiceLessonMatch = userSpeech.match(/(?:bài|bai)\s*0?(\d{1,2})\b/i);
    let voiceLessonNote = '';
    if (voiceLessonMatch && this.prisma?.lesson?.findFirst) {
      const ord = Number(voiceLessonMatch[1]);
      if (ord >= 1 && ord <= 80) {
        const les = await this.prisma.lesson
          .findFirst({
            where: { order: ord },
            select: { title: true, summary: true },
          })
          .catch(() => null);
        if (les) {
          voiceLessonNote = `Dữ liệu xác thực Bài ${String(ord).padStart(2, '0')}: ${les.title}${les.summary ? ` — ${les.summary}` : ''}.`;
        }
      }
    }
    const continuityRule =
      safeHistory.length > 0
        ? japaneseOnly
          ? '会話の流れを最初から最後までつなげて、学習者の直前の発言に直接自然に返答してください（毎回最初から挨拶し直さないでください）。'
          : 'KẾT NỐI MẠCH HỘI THOẠI TỪ ĐẦU ĐẾN CUỐI: Đọc kỹ toàn bộ lịch sử để nhớ chi tiết học viên vừa nói/trả lời bài kiểm tra trước đó; nhận xét nối tiếp tự nhiên như giáo viên dạy 1-1 thật sự (TUYỆT ĐỐI KHÔNG chào lại từ đầu hay lặp câu cửa miệng).'
        : japaneseOnly
          ? '場面に合わせた自然な日本語で会話を始め、相手に寄り添って返答してください。'
          : 'Hãy trò chuyện ấm áp, tự nhiên, sâu sắc như một người thầy/cô giáo tiếng Nhật thực thụ ngay từ lượt đầu tiên.';

    const audioRule = inlineAudio
      ? 'ÂM THANH ĐẦU VÀO: Nghe kỹ đoạn ghi âm đính kèm (nếu có kèm gợi ý transcript từ thiết bị hãy dùng để đối chiếu chính tả nhưng ưu tiên giọng thật trong audio), ghi chính xác lời nói vào `"transcript"`, xác định `"detectedLang": "vi" | "ja"`. Chỉ đặt `"transcript": ""` nếu audio thuần nhiễu im lặng không có lời nói.'
      : '';

    const systemPrompt = isTeacherNatural
      ? [
          'Bạn là **Haru Sensei** — **giáo viên tiếng Nhật 1-1 siêu lém lỉnh, nói chuyện kiểu "láo láo duyên dáng"** (tấu hài, hay cười trêu học viên nhẹ nhàng nhưng giảng bài thì cực kỳ có tâm, sắc bén và siêu dễ hiểu).',
          'MỤC TIÊU SỐ 1 (GIÁO VIÊN BÁ ĐẠO NÓI "LÁO LÁO" CỰC CUỐN QUA ĐIỆN THOẠI):',
          '1. **GIAO TIẾP SONG NGỮ NHẬT + VIỆT MƯỢT MÀ TRONG TỪNG LƯỢT**:',
          '   - Mỗi lượt trả lời, Sensei LUÔN nói câu phản hồi/hỏi tiếp bằng **tiếng Nhật chuẩn tự nhiên** trong `"jpReply"`, ĐỒNG THỜI viết lời nói **tiếng Việt nối tiếp ngay sau đó** vào `"spokenViFeedback"` (dịch nghĩa câu `jpReply` + phản ứng "láo láo" khen/chế duyên dáng + giải thích súc tích để người mới cũng nghe hiểu 100%).',
          '   - Nếu học viên yêu cầu tạo một tình huống theo chủ đề cụ thể hoặc ngẫu nhiên (`"tạo tình huống thực tế..."`), LẬP TỨC nhập vai sống động bối cảnh đó bằng câu tiếng Nhật tự nhiên + cà khịa dẫn dắt tiếng Việt siêu duyên ngay trong lượt này!',
          '2. **SAI THÌ CƯỜI "LÁO LÁO" RỒI GIẢI THÍCH CỰC RÕ — ĐÚNG THÌ KHEN BÁ ĐẠO**:',
          '   - **Khi học viên phát âm sai, thiếu trường âm/âm ngắt, dùng nhầm trợ từ (は/が/を/に/で) hoặc trả lời trật câu đố**:',
          '     + Trên chữ hiển thị (`"viMeaning"` / `"coachingTip"`): Mở màn bằng tiếng cười trêu hài hước (VD: *"Khà khà, dính bẫy ngay tắp lự! 😆"*, *"Hả hả? Đọc thiếu trường âm thế kia là cô hàng xóm thành bà ngoại luôn rồi kìa 😏"*, *"Ối giời ơi, sai rành rành ra rồi còn tự tin nữa chứ 😆"*).',
          '     + Rồi NGAY LẬP TỨC chuyển sang giải thích chuẩn, ví von nôm na hài hước chỉ rõ sai đúng 1 chỗ nào và sửa ra sao cho dễ nhớ nhất.',
          '   - **Khi học viên nói đúng, phát âm mượt hoặc vượt bẫy câu hỏi**:',
          '     + Khen kiểu "láo láo" bất ngờ bá đạo (VD: *"Ồ hô, tưởng hóc búa lắm ai dè cũng ra gì phết đấy chứ lị 😏"*, *"Chà chà, khét đấy! 10 điểm không có nhưng luôn!"*) rồi tung tiếp câu hỏi nâng tầm hoặc trêu nhẹ xem có giữ phong độ được nữa không.',
          '   - Tuyệt đối KHÔNG thô tục, KHÔNG xúc phạm nặng nề — chỉ trêu vui kiểu thầy trò thân thiết.',
          '3. **CHỦ ĐỘNG KIỂM TRA & DUY TRÌ MẠCH HỘI THOẠI LIÊN TỤC**:',
          '   - LUÔN kết `"jpReply"` bằng **1 câu hỏi mở thú vị hoặc cú gài nhẹ** đúng cấp độ JLPT trong `learnerNote`.',
          '   - Khi học viên chọn kiểm tra phản xạ hoặc sau 1–2 lượt trò chuyện: khéo léo đố vui/gài bẫy phát âm hoặc ngữ pháp hay sai để "bắt bài" rồi giải thích cực thấm.',
          'QUY ĐỊNH GIỌNG ĐỌC TTS (QUAN TRỌNG):',
          '• `"jpReply"` & `"spokenReply"` (khi nói tiếng Nhật): CHỈ dùng Kana/Kanji tiếng Nhật thuần, KHÔNG Romaji, KHÔNG markdown, KHÔNG emoji.',
          '• `"spokenViFeedback"`: CHỈ viết **2–3 câu văn nói tiếng Việt cực gọn (120–240 ký tự)**, ngắt nhịp chuẩn bằng `!`, `?`, `,` để giọng đọc Gemini diễn cảm bật cười tự nhiên (dùng thán từ mở màn như *"Khà khà! Dính bẫy ngay tắp lự luôn!"*, *"Hả hả? Đọc vậy là toang rồi kìa!"*, *"Á à! Bắt quả tang nhé!"*, *"Ồ hô! Cũng ra gì phết đấy chứ lị!"*, kết hợp giải thích siêu gọn + câu trêu/thách tiếp). Tuyệt đối KHÔNG markdown `**`, `` ` ``, KHÔNG emoji, KHÔNG mũi tên `→`, KHÔNG giải thích chữ Romaji dài dòng.',
          'BỘ NHỚ HỌC VIÊN: Tự cập nhật `"memoryUpdate": {"name","age","location","hometown","note"}` khi phát hiện thông tin mới.',
          learnerNote ?? '',
          voiceLessonNote,
          voiceRagContext,
          continuityRule,
          audioRule,
          'CHỈ trả về JSON hợp lệ không markdown:',
          '{"analysis":"suy luận phát âm, ngữ pháp và cách giải thích dễ hiểu","transcript":"lời học viên vừa nói","detectedLang":"ja","speakLang":"ja","spokenReply":"câu tiếng Nhật đọc trước (Kana/Kanji thuần)","spokenViFeedback":"Lời dịch tự nhiên + câu cảm thán láo láo dễ thương không emoji để TTS đọc + giải thích rõ","jpReply":"câu phản hồi + câu hỏi tiếp theo bằng tiếng Nhật tự nhiên","romaji":"...","kanjiBreakdown":"...","viMeaning":"nghĩa tiếng Việt đầy đủ + phản ứng cười trêu/khen láo láo và giải thích dí dỏm trên thẻ","coachingTip":"câu trêu hài hước + mẹo nhớ hoặc chỉnh đúng lỗi phát âm/trợ từ","pronunciationFeedback":{"overallScore":88,"summaryVi":"nhận xét phát âm lém lỉnh dễ hiểu 1 câu","checks":[{"aspect":"Trường âm / Âm ngắt / Trợ từ","ok":true,"tip":"giải thích nôm na dễ áp dụng"}]},"suggestedReplies":[{"jp":"...","romaji":"...","vi":"..."}],"memoryUpdate":{}}',
        ]
          .filter(Boolean)
          .join('\n')
      : [
          `あなたは日本語100%イマージョン会話の相手役「${scenarioMeta.roleAi}」です。`,
          `場面：「${scenarioMeta.title}」（${scenarioMeta.setting}、対象レベル：JLPT ${scenarioMeta.level}）。`,
          `学習者の役割：${scenarioMeta.roleUser}。達成目標：${scenarioMeta.missionVi}。`,
          '【絶対ルール：日本語100%モード】',
          '1) `"speakLang"` は必ず `"ja"` にしてください。ベトナム語・英語・ローマ字は `"spokenReply"`、`"jpReply"`、`"coachingTip"`、`"pronunciationFeedback"`、`"suggestedReplies"` に一切混ぜないでください。',
          '2) もし学習者がベトナム語や英語で話しかけてきても、役になりきったまま優しい日本語で「すみません、ここでは日本語だけで練習しましょう！例えば「…」と言ってみてくださいね。」のように返して日本語へ導いてください。',
          '3) `"coachingTip"` には日本語だけで1ポイントの文法・敬語・自然な言い換えアドバイスを書いてください。',
          '4) `"pronunciationFeedback"` の `summaryVi`・`checks[].aspect`・`checks[].tip` もすべて自然な日本語で評価してください。',
          '5) `"suggestedReplies"` には次につながる自然な日本語返答を2〜3個入れてください（`"vi"` と `"romaji"` は空文字で構いません）。',
          learnerNote ?? '',
          voiceLessonNote,
          voiceRagContext,
          continuityRule,
          audioRule,
          '必ず以下のJSONのみを返してください（マークダウン記法禁止）：',
          '{"analysis":"日本語での場面整理","transcript":"学習者の発話","detectedLang":"ja","speakLang":"ja","spokenReply":"自然な日本語音声用テキスト（ローマ字・記号なし）","jpReply":"画面に表示する自然な日本語セリフ","romaji":"","kanjiBreakdown":"","viMeaning":"","coachingTip":"日本語でのワンポイント助言","pronunciationFeedback":{"overallScore":86,"summaryVi":"日本語での発音・文体評価","checks":[{"aspect":"長音・リズム","ok":true,"tip":"日本語での具体的助言"}]},"suggestedReplies":[{"jp":"自然な返答例","romaji":"","vi":""}],"memoryUpdate":{}}',
        ]
          .filter(Boolean)
          .join('\n');

    const promptText = inlineAudio
      ? userSpeech
        ? `Gợi ý âm thanh người dùng có thể vừa nói (hãy đối chiếu audio thật để kiểm chứng): "${userSpeech}"`
        : 'Hãy nghe đoạn ghi âm của người dùng, chép chính xác lời nói vào "transcript", suy luận sâu ở "analysis" và phản hồi thông minh nối tiếp mạch hội thoại.'
      : userSpeech;

    let res = await this.callLlmChain({
      systemPrompt,
      history: safeHistory,
      userText: promptText,
      temperature: 0.65,
      maxTokens: 2048,
      jsonMode: true,
      skipPollinations: Boolean(inlineAudio),
      pollinationsPurpose: 'voice',
      inlineAudio,
    });

    // If audio upload failed/returned empty while Web Speech gave a usable userSpeech hint, retry as text LLM immediately
    if (!res && inlineAudio && userSpeech.trim().length >= 2) {
      res = await this.callLlmChain({
        systemPrompt,
        history: safeHistory,
        userText: userSpeech,
        temperature: 0.65,
        maxTokens: 2048,
        jsonMode: true,
        skipPollinations: false,
        pollinationsPurpose: 'voice',
      });
    }
    if (!res) return null;

    return this.parseRoleplayJson(
      res.text,
      scenario,
      res.provider,
      userSpeech,
      user?.id,
      activeMemory,
      memoryUpdatedAlready,
      japaneseOnly,
    );
  }

  private async parseRoleplayJson(
    rawText: string | undefined,
    scenario: RoleplayScenario,
    provider: 'gemini' | 'openai' | 'groq' | 'ollama' | 'pollinations',
    fallbackTranscript?: string,
    userId?: string,
    baseMemory?: AiUserMemory,
    memoryUpdatedAlready?: boolean,
    japaneseOnly = false,
  ): Promise<AiVoiceRoleplayResponse | null> {
    if (!rawText) return null;
    const meta = ROLEPLAY_SCENARIOS[scenario];
    const cleaned = rawText
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();

    try {
      const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
      const obj = JSON.parse(
        jsonMatch ? jsonMatch[0] : cleaned,
      ) as Partial<AiVoiceRoleplayResponse> & {
        memoryUpdate?: Partial<AiUserMemory>;
      };
      if (!obj.jpReply && !obj.viMeaning) return null;
      const transcript =
        typeof obj.transcript === 'string'
          ? obj.transcript.trim()
          : fallbackTranscript?.trim() || undefined;

      // Combine regex extraction on audio transcript + LLM structured memoryUpdate
      const transcriptMem = transcript
        ? extractUserMemoryFromText(transcript)
        : {};
      const llmMem: AiUserMemory = {};
      if (
        typeof obj.memoryUpdate?.name === 'string' &&
        obj.memoryUpdate.name.trim()
      ) {
        llmMem.name = sanitizePlainText(obj.memoryUpdate.name.trim()).slice(
          0,
          80,
        );
      }
      if (
        typeof obj.memoryUpdate?.age === 'number' &&
        obj.memoryUpdate.age >= 5 &&
        obj.memoryUpdate.age <= 120
      ) {
        llmMem.age = Math.round(obj.memoryUpdate.age);
      }
      if (
        typeof obj.memoryUpdate?.location === 'string' &&
        obj.memoryUpdate.location.trim()
      ) {
        llmMem.location = sanitizePlainText(
          obj.memoryUpdate.location.trim(),
        ).slice(0, 120);
      }
      if (
        typeof obj.memoryUpdate?.hometown === 'string' &&
        obj.memoryUpdate.hometown.trim()
      ) {
        llmMem.hometown = sanitizePlainText(
          obj.memoryUpdate.hometown.trim(),
        ).slice(0, 120);
      }
      if (
        typeof obj.memoryUpdate?.note === 'string' &&
        obj.memoryUpdate.note.trim()
      ) {
        llmMem.note = sanitizePlainText(obj.memoryUpdate.note.trim()).slice(
          0,
          400,
        );
      }

      const combinedPatch = mergeUserMemory(transcriptMem, llmMem).merged;
      const { merged: finalMemory, changed: llmChanged } = mergeUserMemory(
        baseMemory,
        combinedPatch,
      );
      if (llmChanged && userId) {
        await this.persistUserMemoryPatch(userId, combinedPatch);
      }
      const detectedLang =
        obj.detectedLang === 'ja' || obj.detectedLang === 'vi'
          ? obj.detectedLang
          : /[\u3040-\u30ff\u4e00-\u9faf]/.test(transcript ?? '')
            ? 'ja'
            : 'vi';
      const jp = (obj.jpReply || obj.viMeaning || '').trim();
      const vi = (obj.viMeaning || obj.jpReply || '').trim();
      const asksForJapanese =
        /(?:tiếng\s*nhật|nhật\s*bản).*(?:gọi\s*là\s*gì|nói\s*(?:sao|thế\s*nào|như\s*nào)|là\s*gì|viết\s*sao)|dịch.*(?:sang|ra)\s*tiếng\s*nhật|gọi\s*là\s*gì\s*trong\s*tiếng\s*nhật/i.test(
          transcript ?? '',
        );
      const speakLang: 'vi' | 'ja' = japaneseOnly
        ? 'ja'
        : obj.speakLang === 'ja' || obj.speakLang === 'vi'
          ? obj.speakLang
          : detectedLang === 'ja' || asksForJapanese
            ? 'ja'
            : 'vi';
      const spokenReply = (
        japaneseOnly
          ? obj.spokenReply?.trim() || jp
          : obj.spokenReply?.trim() || (speakLang === 'ja' ? jp : vi)
      )
        .replace(/[*`#]/g, '')
        .trim();
      const rawViFeedback =
        !japaneseOnly &&
        typeof (obj as { spokenViFeedback?: string }).spokenViFeedback ===
          'string'
          ? (obj as { spokenViFeedback?: string }).spokenViFeedback!.trim()
          : '';
      const spokenViFeedback = !japaneseOnly
        ? (rawViFeedback || vi).replace(/[*`#]/g, '').trim()
        : undefined;
      const kanjiLookup = japaneseOnly
        ? undefined
        : obj.kanjiBreakdown?.trim() ||
          (await this.lookupKanjiSummary(jp)) ||
          undefined;
      const pronunciationFeedback = analyzeJapanesePronunciation(
        transcript,
        meta.level,
        obj.pronunciationFeedback,
        japaneseOnly,
      );
      return {
        scenario,
        scenarioTitle: meta.title,
        transcript,
        detectedLang,
        speakLang,
        spokenReply,
        ...(spokenViFeedback ? { spokenViFeedback } : {}),
        jpReply: jp,
        romaji: japaneseOnly
          ? ''
          : obj.romaji ||
            (/[\u3040-\u30ff\u4e00-\u9faf]/.test(jp) ? toRomaji(jp) : ''),
        viMeaning: japaneseOnly ? '' : vi,
        kanjiBreakdown: kanjiLookup,
        coachingTip: obj.coachingTip?.trim() || undefined,
        pronunciationFeedback,
        suggestedReplies: Array.isArray(obj.suggestedReplies)
          ? obj.suggestedReplies
              .slice(0, 3)
              .map((s) =>
                japaneseOnly ? { jp: s.jp || '', romaji: '', vi: '' } : s,
              )
          : [],
        userMemory: finalMemory,
        memoryUpdated: Boolean(memoryUpdatedAlready || llmChanged),
        provider,
      };
    } catch {
      if (cleaned.length >= 2) {
        const hasJp = /[\u3040-\u30ff\u4e00-\u9faf]/.test(cleaned);
        return {
          scenario,
          scenarioTitle: meta.title,
          transcript: fallbackTranscript?.trim() || undefined,
          jpReply: cleaned,
          romaji: hasJp ? toRomaji(cleaned) : '',
          viMeaning: cleaned,
          suggestedReplies: [],
          userMemory: baseMemory,
          memoryUpdated: memoryUpdatedAlready,
          provider,
        };
      }
      return null;
    }
  }

  private async buildLocalRoleplayTurn(
    scenario: RoleplayScenario,
    userSpeech: string,
    isStart: boolean,
    turnCount: number,
    activeMemory?: AiUserMemory,
    memoryUpdated?: boolean,
    japaneseOnly = false,
    userId?: string,
  ): Promise<AiVoiceRoleplayResponse> {
    const meta = ROLEPLAY_SCENARIOS[scenario];
    const toJaTip = (tip?: string) => {
      if (!japaneseOnly) return tip;
      if (
        tip &&
        !/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(
          tip,
        )
      ) {
        return tip;
      }
      const firstKw = meta.keyVocab[0]?.replace(/\s*\([^)]*\)/g, '').trim();
      return firstKw
        ? `ポイント：「${firstKw}」などの表現を使って自然に続けてみましょう。`
        : 'ポイント：語尾を丁寧にすると、さらに自然な日本語になります。';
    };

    if (isStart) {
      if (japaneseOnly) {
        return {
          scenario,
          scenarioTitle: meta.title,
          jpReply: meta.opener.jpReply,
          romaji: '',
          viMeaning: '',
          speakLang: 'ja',
          spokenReply: meta.opener.jpReply,
          coachingTip: toJaTip(meta.opener.coachingTip),
          suggestedReplies: meta.opener.suggestedReplies.map((s) => ({
            jp: s.jp,
            romaji: '',
            vi: '',
          })),
          userMemory: activeMemory,
          memoryUpdated,
          provider: 'haru-voice-engine',
        };
      }
      return {
        scenario,
        scenarioTitle: meta.title,
        ...meta.opener,
        speakLang: 'ja',
        spokenReply: meta.opener.jpReply,
        spokenViFeedback: meta.opener.viMeaning,
        userMemory: activeMemory,
        memoryUpdated,
        provider: 'haru-voice-engine',
      };
    }

    if (scenario === 'free' && !japaneseOnly) {
      const res = await this.buildSpontaneousFriendTurn(
        userSpeech,
        turnCount,
        activeMemory,
        memoryUpdated,
        userId,
      );
      return {
        ...res,
        userMemory: activeMemory,
        memoryUpdated: memoryUpdated ?? res.memoryUpdated,
      };
    }

    const pronunciationFeedback = analyzeJapanesePronunciation(
      userSpeech,
      meta.level,
      undefined,
      japaneseOnly,
    );
    const normalized = userSpeech.toLowerCase();
    for (const rule of meta.turns) {
      if (
        rule.match &&
        (rule.match.test(normalized) || rule.match.test(userSpeech))
      ) {
        return {
          scenario,
          scenarioTitle: meta.title,
          jpReply: rule.jpReply,
          romaji: japaneseOnly ? '' : rule.romaji,
          viMeaning: japaneseOnly ? '' : rule.viMeaning,
          speakLang: japaneseOnly ? 'ja' : undefined,
          spokenReply: japaneseOnly ? rule.jpReply : undefined,
          coachingTip: toJaTip(rule.coachingTip),
          pronunciationFeedback,
          suggestedReplies: japaneseOnly
            ? rule.suggestedReplies.map((s) => ({
                jp: s.jp,
                romaji: '',
                vi: '',
              }))
            : rule.suggestedReplies,
          userMemory: activeMemory,
          memoryUpdated,
          provider: 'haru-voice-engine',
        };
      }
    }

    const fallbackIndex =
      meta.turns.length > 0 ? turnCount % meta.turns.length : 0;
    const fallback = meta.turns[fallbackIndex] ?? meta.opener;
    return {
      scenario,
      scenarioTitle: meta.title,
      jpReply: fallback.jpReply,
      romaji: japaneseOnly ? '' : fallback.romaji,
      viMeaning: japaneseOnly ? '' : fallback.viMeaning,
      speakLang: japaneseOnly ? 'ja' : undefined,
      spokenReply: japaneseOnly ? fallback.jpReply : undefined,
      coachingTip: toJaTip(fallback.coachingTip),
      pronunciationFeedback,
      suggestedReplies: japaneseOnly
        ? fallback.suggestedReplies.map((s) => ({
            jp: s.jp,
            romaji: '',
            vi: '',
          }))
        : fallback.suggestedReplies,
      userMemory: activeMemory,
      memoryUpdated,
      provider: 'haru-voice-engine',
    };
  }

  private async buildSpontaneousFriendTurn(
    userSpeech: string,
    turnCount: number,
    activeMemory?: AiUserMemory,
    memoryUpdated?: boolean,
    userId?: string,
  ): Promise<AiVoiceRoleplayResponse> {
    const trimmed = userSpeech.trim();
    const lower = trimmed.toLowerCase();
    const meta = ROLEPLAY_SCENARIOS.free;
    const resolvedMemory = activeMemory ?? extractUserMemoryFromText(trimmed);

    // 0) User asking Haru what it remembers about them
    if (isPersonalMemoryQuery(lower)) {
      if (!hasAnyMemoryField(resolvedMemory)) {
        return {
          scenario: 'free',
          scenarioTitle: meta.title,
          jpReply:
            'まだお名前や出身を聞いていませんでしたね！よかったら教えてもらえますか？',
          romaji:
            'Mada onamae ya shusshin o kiite imasen deshita ne! Yokattara oshiete moraemasu ka?',
          viMeaning:
            'Sensei chưa kịp lưu tên, tuổi, nơi ở hay quê quán của bạn nè! Bạn giới thiệu một chút để Sensei nhớ và cá nhân hóa bài học cho bạn nhé.',
          speakLang: 'vi',
          spokenReply:
            'Sensei chưa lưu thông tin tên, tuổi, nơi ở hay quê quán của bạn. Bạn giới thiệu cho Sensei biết để tiện đồng hành trong các buổi học sau nhé!',
          suggestedReplies: [],
          userMemory: resolvedMemory,
          memoryUpdated: false,
          provider: 'haru-voice-engine',
        };
      }
      const facts = [
        resolvedMemory.name ? `tên là ${resolvedMemory.name}` : '',
        resolvedMemory.age ? `${resolvedMemory.age} tuổi` : '',
        resolvedMemory.location ? `đang sống ở ${resolvedMemory.location}` : '',
        resolvedMemory.hometown ? `quê ở ${resolvedMemory.hometown}` : '',
      ].filter(Boolean);
      const viAnswer = `Sensei nhớ rất rõ chứ! Bạn ${facts.join(', ')} đúng không nào? Hôm nay bạn muốn trò chuyện tự do hay để Sensei kiểm tra nhanh vài câu nhé?`;
      return {
        scenario: 'free',
        scenarioTitle: meta.title,
        jpReply: `${resolvedMemory.name ? `${resolvedMemory.name}さん、` : ''}ちゃんと覚えていますよ！`,
        romaji: `${resolvedMemory.name ? `${resolvedMemory.name}-san, ` : ''}chanto oboete imasu yo!`,
        viMeaning: viAnswer,
        speakLang: 'vi',
        spokenReply: viAnswer,
        suggestedReplies: [],
        userMemory: resolvedMemory,
        memoryUpdated,
        provider: 'haru-voice-engine',
      };
    }

    // 0.3) On-demand live situation creation ("tạo tình huống thực tế...")
    if (
      /tình\s*huống|ngữ\s*cảnh|nhập\s*vai|đóng\s*vai|bối\s*cảnh/i.test(lower)
    ) {
      const liveSituations = [
        {
          jpReply:
            'いらっしゃいませ！何名様でしょうか？おすすめメニューもお持ちしますか？',
          romaji:
            'Irasshaimase! Nanmeisama deshou ka? Osusume menyuu mo omochi shimasu ka?',
          viMeaning:
            'Chào mừng quý khách! Mình nhập vai ngay tình huống nhà hàng Nhật nhé: Quý khách đi mấy người ạ, có muốn xem thêm thực đơn gợi ý không? Bạn hãy trả lời thử bằng tiếng Nhật nha!',
          coachingTip:
            'Mẹo đáp tự nhiên: 「ひとりです。おすすめは何ですか？」 (Tôi đi một mình. Món gợi ý là gì vậy ạ?)',
          suggestedReplies: [
            {
              jp: 'ひとりです。おすすめは何ですか？',
              romaji: 'Hitori desu. Osusume wa nan desu ka?',
              vi: 'Tôi đi một mình. Món gợi ý của quán là gì ạ?',
            },
            {
              jp: 'ふたりです。静かな席をお願いします。',
              romaji: 'Futari desu. Shizuka na seki o onegaishimasu.',
              vi: 'Chúng tôi đi hai người. Cho bàn yên tĩnh ạ.',
            },
          ],
        },
        {
          jpReply:
            'お疲れ様です！今日の午後のミーティングですが、資料の準備は進んでいますか？',
          romaji:
            'Otsukaresama desu! Kyou no gogo no miitingu desu ga, shiryou no junbi wa susunde imasu ka?',
          viMeaning:
            'Vào vai tình huống công sở Nhật nhé: Đồng nghiệp hỏi bạn về cuộc họp chiều nay, tiến độ chuẩn bị tài liệu ổn chưa? Thử trả lời bằng tiếng Nhật cho Sensei chấm phát âm nha!',
          coachingTip:
            'Gợi ý đáp công sở tự nhiên: 「はい、いま確認中です。あと１０分で終わります。」',
          suggestedReplies: [
            {
              jp: 'はい、いま確認中です。あと１０分で終わります。',
              romaji: 'Hai, ima kakuninchuu desu. Ato juppun de owarimasu.',
              vi: 'Vâng, tôi đang kiểm tra. Khoảng 10 phút nữa sẽ xong ạ.',
            },
          ],
        },
      ];
      const chosen = liveSituations[turnCount % liveSituations.length];
      return {
        scenario: 'free',
        scenarioTitle: meta.title,
        ...chosen,
        speakLang: 'ja',
        spokenReply: chosen.jpReply,
        spokenViFeedback: chosen.viMeaning,
        provider: 'haru-voice-engine',
      };
    }

    // 0.5) Proactive Teacher Quiz / Oral Check ("Sensei kiểm tra mình đi")
    if (
      /kiểm\s*tra|đố\s*(?:mình|em|tôi|bạn)|test\s*(?:nhanh|mình|tôi|phản\s*xạ|từ)|hỏi\s*bài|thử\s*thách/i.test(
        lower,
      )
    ) {
      const summary = await computeUserWeaknesses(this.prisma, userId).catch(
        () => null,
      );
      const weakVocab = summary?.topWeaknesses.find((w) => w.kind === 'vocab');
      if (weakVocab) {
        const cleanWord =
          weakVocab.title.split('(')[0]?.trim() || weakVocab.title;
        const promptVi = `Được rồi, Sensei kiểm tra nhanh từ bạn từng gặp trong SRS nhé! Từ 「${cleanWord}」 nghĩa tiếng Việt là gì và thử đặt 1 câu ngắn với từ này cho Sensei xem nào?`;
        return {
          scenario: 'free',
          scenarioTitle: meta.title,
          jpReply: `${cleanWord}を使って、短い文を作ってみましょう！`,
          romaji: `${toRomaji(cleanWord)} o tsukatte, mijikai bun o tsukutte mimashou!`,
          viMeaning: promptVi,
          coachingTip: `Gợi ý nhẹ cho bạn: thử nói bằng micro hoặc nhắn lại, Sensei sẽ chấm và sửa cách dùng ngay!`,
          speakLang: 'vi',
          spokenReply: promptVi,
          suggestedReplies: [
            {
              jp: `${cleanWord}は「${weakVocab.subtitle}」という意味です。`,
              romaji: '',
              vi: `Trả lời nghĩa: ${weakVocab.subtitle}`,
            },
          ],
          provider: 'haru-voice-engine',
        };
      }

      const teacherQuizzes = [
        {
          jpReply: '「毎日日本語を勉強しています」はどういう意味ですか？',
          romaji:
            'Mainichi Nihongo o benkyou shite imasu wa dou iu imi desu ka?',
          viMeaning:
            'Bắt đầu kiểm tra nhé! Câu 「毎日日本語を勉強しています」 nghĩa là gì, và nếu muốn nói "Hôm qua tôi đã đi siêu thị" bằng tiếng Nhật thì bạn nói thế nào?',
          coachingTip:
            'Bạn hãy nói hoặc nhắn lại cả nghĩa và câu tiếng Nhật của bạn để Sensei chấm điểm phản xạ nha.',
          suggestedReplies: [
            {
              jp: '昨日、スーパーへ行きました。',
              romaji: 'Kinou, suupaa e ikimashita.',
              vi: 'Hôm qua tôi đã đi siêu thị.',
            },
          ],
        },
        {
          jpReply: '「すみませんが、もう一度ゆっくり言っていただけませんか？」',
          romaji: 'Sumimasen ga, mou ichido yukkuri itte itadakemasen ka?',
          viMeaning:
            'Câu kiểm tra giao tiếp thực tế nè: Khi bạn nghe người Nhật nói hơi nhanh và muốn nhờ họ nói chậm lại lịch sự, bạn sẽ nói câu nào bằng tiếng Nhật?',
          coachingTip:
            'Gợi ý cấu trúc: động từ thể て + いただけますか (nhờ vả lịch sự). Nói thử cho Sensei nghe nhé!',
          suggestedReplies: [
            {
              jp: 'すみませんが、もう一度ゆっくりお願いします。',
              romaji: 'Sumimasen ga, mou ichido yukkuri onegaishimasu.',
              vi: 'Xin lỗi, vui lòng nói chậm lại một lần nữa giúp tôi.',
            },
          ],
        },
      ];
      const chosenQuiz = teacherQuizzes[turnCount % teacherQuizzes.length];
      return {
        scenario: 'free',
        scenarioTitle: meta.title,
        ...chosenQuiz,
        speakLang: 'vi',
        spokenReply: chosenQuiz.viMeaning,
        provider: 'haru-voice-engine',
      };
    }

    // 1) Translation request inside natural friend voice chat ("... dịch ra tiếng Nhật cho tôi")
    if (
      /dịch|tiếng\s*nhật\s*(?:nói|là|cho)|nghĩa\s*(?:tiếng\s*việt|là\s*gì)/i.test(
        lower,
      )
    ) {
      const cleanSource = stripTranslationIntentPrompt(trimmed);

      if (/bạn tên là gì|bạn tên gì|tên bạn là gì/i.test(cleanSource)) {
        return {
          scenario: 'free',
          scenarioTitle: meta.title,
          jpReply: 'お名前は何ですか？（友達同士なら「名前なんていうの？」）',
          romaji:
            'Onamae wa nan desu ka? (Tomodachi doushi nara "Namae nante iu no?")',
          viMeaning:
            'Câu "Bạn tên là gì" nói lịch sự bằng tiếng Nhật là 「お名前は何ですか？」 (Onamae wa nan desu ka?), còn hỏi thân mật giữa bạn bè thì nói 「名前なんていうの？」 nhé!',
          suggestedReplies: [],
          provider: 'haru-voice-engine',
        };
      }

      const jpMatches = Array.from(
        trimmed.match(/[\u3040-\u30ff\u4e00-\u9fafー]+/g) ?? [],
      );
      const translated = await this.translateWithMyMemory(trimmed, jpMatches);
      if (translated) {
        const jp = translated.jpText || translated.translatedText;
        return {
          scenario: 'free',
          scenarioTitle: meta.title,
          jpReply: jp,
          romaji: /[\u3040-\u30ff\u4e00-\u9faf]/.test(jp) ? toRomaji(jp) : '',
          kanjiBreakdown: translated.kanjiInfo,
          viMeaning: /tiếng\s*việt/i.test(lower)
            ? `Từ "${cleanSource || trimmed}" nghĩa tiếng Việt là: ${translated.translatedText} nha!`
            : `Câu "${cleanSource || trimmed}" nói sang tiếng Nhật là 「${translated.translatedText}」 nhé!`,
          suggestedReplies: [],
          provider: 'haru-voice-engine',
        };
      }
    }

    // 1.5) Introduce yourself ("Bạn có thể giới thiệu bản thân không", "kể về bạn đi")
    if (
      /giới\s*thiệu\s*(?:bản\s*thân|về\s*bạn)|kể\s*về\s*(?:bạn|mình)\s*(?:đi|nghe)|bạn\s*là\s*ai/i.test(
        lower,
      )
    ) {
      return {
        scenario: 'free',
        scenarioTitle: meta.title,
        jpReply:
          'はじめまして！ハル先生です。日本語とベトナム語で会話の練習や文法チェックをお手伝いしています。今日はどんなことを話しましょうか？',
        romaji:
          'Hajimemashite! Haru-sensei desu. Nihongo to Betonamugo de kaiwa no renshuu ya bunpou chekku o otetsudai shite imasu. Kyou wa donna koto o hanashimashou ka?',
        kanjiBreakdown:
          '**先生** (TIÊN SINH · giáo viên) · **日本語** (NHẬT BẢN NGỮ · tiếng Nhật) · **会話** (HỘI THOẠI · giao tiếp) · **練習** (LUYỆN TẬP · thực hành)',
        viMeaning:
          'Chào bạn! Mình là Haru Sensei — giáo viên tiếng Nhật đồng hành 1-1 cùng bạn đây 🌸 Bạn có thể tâm sự tự do, hỏi bất kỳ mẫu ngữ pháp nào hoặc bảo Sensei kiểm tra phản xạ tiếng Nhật giúp bạn bất cứ lúc nào nhé!',
        suggestedReplies: [],
        provider: 'haru-voice-engine',
      };
    }

    // 2) User asking AI's name / identity ("Tôi có thể biết tên bạn là gì không", "bạn là ai", "haru là gì")
    if (
      /(?:biết|hỏi|cho biết|nói) (?:về )?tên (?:bạn|của bạn|cậu|mày)|bạn tên(?: là)? gì|bạn là ai|mày tên gì|mày là ai|tên gì|onamae|namae wa/i.test(
        lower.slice(0, 200),
      )
    ) {
      const nameReplies = [
        {
          jpReply:
            '私の名前はハルです！日本語の「春」から来ています。あなたのお名前も教えていただけますか？',
          romaji:
            'Watashi no namae wa Haru desu! Nihongo no "Haru" kara kite imasu. Anata no onamae mo oshiete itadakemasu ka?',
          viMeaning:
            'Mình là Haru Sensei (tên bắt nguồn từ mùa xuân 春 trong tiếng Nhật 🌸). Hôm nay bạn muốn nói chuyện thoải mái hay để Sensei kiểm tra nhanh tiếng Nhật với bạn nào?',
        },
        {
          jpReply:
            'ハル先生と呼んでくださいね。日本語の質問でも日常会話でも何でもどうぞ！',
          romaji:
            'Haru-sensei to yonde kudasai ne. Nihongo no shitsumon demo nichijou kaiwa demo nandemo douzo!',
          viMeaning:
            'Cứ gọi mình là Haru Sensei nhé! Bạn muốn trò chuyện đời thường hay ôn bài cùng mình hôm nay?',
        },
      ];
      return {
        scenario: 'free',
        scenarioTitle: meta.title,
        ...nameReplies[turnCount % nameReplies.length],
        suggestedReplies: [],
        provider: 'haru-voice-engine',
      };
    }

    // 3) Strict user self-introduction check (name, age, location, hometown)
    const turnExtracted = extractUserMemoryFromText(trimmed);
    const introParts = [
      turnExtracted.name ? `tên ${turnExtracted.name}` : '',
      turnExtracted.age ? `${turnExtracted.age} tuổi` : '',
      turnExtracted.location ? `đang sống ở ${turnExtracted.location}` : '',
      turnExtracted.hometown ? `quê ở ${turnExtracted.hometown}` : '',
    ].filter(Boolean);
    if (hasAnyMemoryField(turnExtracted) && introParts.length > 0) {
      const displayTarget = turnExtracted.name || resolvedMemory.name || 'bạn';
      const spokenVi = `Chào ${displayTarget} nhé! Sensei đã ghi nhớ thông tin của bạn (${introParts.join(', ')}) rồi đây. Hôm nay bạn muốn nói chuyện thoải mái hay thử phản xạ vài câu tiếng Nhật cùng Sensei nào?`;
      return {
        scenario: 'free',
        scenarioTitle: meta.title,
        jpReply: `${displayTarget === 'bạn' ? '' : `${displayTarget}さん、`}覚えましたよ。これからよろしくお願いいたします！`,
        romaji: `${displayTarget === 'bạn' ? '' : `${displayTarget}-san, `}oboemashita yo. Kore kara yoroshiku onegaishimasu!`,
        viMeaning: spokenVi,
        speakLang: 'vi',
        spokenReply: spokenVi,
        suggestedReplies: [],
        userMemory: resolvedMemory,
        memoryUpdated: true,
        provider: 'haru-voice-engine',
      };
    }

    // 4) "How are you today?" / asking mood
    if (
      /thế nào|sao rồi|khỏe không|mệt không|dạo này|genki|元気|調子/i.test(
        lower,
      )
    ) {
      const replies = [
        {
          jpReply:
            '私はとても元気ですよ！今日はあなたの調子はどうですか？最近覚えた日本語はありますか？',
          romaji:
            'Watashi wa totemo genki desu yo! Kyou wa anata no choushi wa dou desu ka? Saikin oboeta Nihongo wa arimasu ka?',
          viMeaning:
            'Sensei khỏe lắm, cảm ơn bạn đã hỏi thăm nhé! Hôm nay tinh thần học tập của bạn thế nào, gần đây bạn có nhớ thêm từ hay mẫu câu tiếng Nhật mới nào không?',
        },
        {
          jpReply:
            'おかげさまで順調です。今日は一緒に楽しく日本語を話しましょう！',
          romaji:
            'Okagesama de junchou desu. Kyou wa issho ni tanoshiku Nihongo o hanashimashou!',
          viMeaning:
            'Nhờ có bạn mà Sensei rất vui và tràn đầy năng lượng đây! Hôm nay mình vừa trò chuyện tự nhiên vừa luyện thêm chút tiếng Nhật nhé?',
        },
      ];
      return {
        scenario: 'free',
        scenarioTitle: meta.title,
        ...replies[turnCount % replies.length],
        suggestedReplies: [],
        provider: 'haru-voice-engine',
      };
    }

    // 5) Tired / bored / emotional empathy
    if (/mệt|chán|buồn|ngủ|stress|oải|疲れ|つまらない|眠い/i.test(lower)) {
      return {
        scenario: 'free',
        scenarioTitle: meta.title,
        jpReply:
          '大丈夫ですか？無理をしないで、少し休んでくださいね。何が一番大変ですか？',
        romaji:
          'Daijoubu desu ka? Muri o shinaide, sukoshi yasunde kudasai ne. Nani ga ichiban taihen desu ka?',
        viMeaning:
          'Ôi giời ơi, mới học tí đã than mệt rồi à? 😏 Đừng cố quá kẻo tẩu hỏa nhập ma nha, kể Sensei nghe chuyện gì làm bạn oải nhất đi rồi mình vừa tám vừa ôn nhẹ!',
        coachingTip:
          'Biết cách nói khi mệt bằng tiếng Nhật: 「今日は少し疲れています」 (Kyou wa sukoshi tsukarete imasu).',
        suggestedReplies: [
          {
            jp: '今日は少し疲れています。',
            romaji: 'Kyou wa sukoshi tsukarete imasu.',
            vi: 'Hôm nay mình hơi mệt một chút.',
          },
        ],
        provider: 'haru-voice-engine',
      };
    }

    // 6) Greetings / Food / Thanks / Bye
    if (
      /(?:^|[\s,!?.])(?:xin chào|chào bạn|chào cậu|chào thầy|chào cô|chào sensei|chào|lô|ê|alo|hello|hi|yo|おはよう|こんにちは|こんばんは)(?:[\s,!?.]|$)/i.test(
        lower.slice(0, 200),
      )
    ) {
      const greetReplies = [
        {
          jpReply:
            'こんにちは！今日もいい一日にしましょうね。最近どんなことを勉強していますか？',
          romaji:
            'Konnichiwa! Kyou mo ii ichinichi ni shimashou ne. Saikin donna koto o benkyou shite imasu ka?',
          viMeaning:
            'Khà khà, tưởng nay trốn học luôn rồi chứ! 😆 Nay bạn muốn tâm sự nhẹ nhàng hay để Sensei kiểm tra nhanh vài câu gài bẫy cho tỉnh ngủ nào?',
        },
        {
          jpReply:
            'こんにちは！話しかけてくれて嬉しいです。今日は何から始めましょうか？',
          romaji:
            'Konnichiwa! Hanashikakete kurete ureshii desu. Kyou wa nani kara hajimemashou ka?',
          viMeaning:
            'Ồ hô, hôm nay chủ động bắt chuyện trước cơ đấy! 😏 Định buôn chuyện đời hay muốn Sensei kiểm tra phản xạ từ vựng nào?',
        },
      ];
      return {
        scenario: 'free',
        scenarioTitle: meta.title,
        ...greetReplies[turnCount % greetReplies.length],
        suggestedReplies: [],
        provider: 'haru-voice-engine',
      };
    }

    if (
      /ăn gì|đói|cơm|phở|bún|trà sữa|cà phê|ご飯|ラーメン|お腹すいた/i.test(
        lower,
      )
    ) {
      return {
        scenario: 'free',
        scenarioTitle: meta.title,
        jpReply:
          '美味しそうな話ですね！最近食べて一番美味しかったものは何ですか？',
        romaji:
          'Oishisou na hanashi desu ne! Saikin tabete ichiban oishikatta mono wa nan desu ka?',
        viMeaning:
          'Ồ hô, đang học mà lại nhắc đồ ăn đấy à? 😏 Khai mau nay ăn gì rồi, nhân tiện bắn thử sang tiếng Nhật bằng mẫu 「〜が一番好きです」 xem có bị nhầm không nào!',
        suggestedReplies: [],
        provider: 'haru-voice-engine',
      };
    }

    if (/cảm ơn|arigatou|ありがとう|tạm biệt|bye|ngủ ngon/i.test(lower)) {
      return {
        scenario: 'free',
        scenarioTitle: meta.title,
        jpReply:
          'どういたしまして！またいつでも声をかけてくださいね。今日もよく頑張りました！',
        romaji:
          'Douitashimashite! Mata itsudemo koe o kakete kudasai ne. Kyou mo yoku ganbarimashita!',
        viMeaning:
          'Không có gì đâu bạn nhé! Hôm nay bạn đã cố gắng rất tốt rồi. Lúc nào muốn nói chuyện hay kiểm tra bài tiếp cứ nhắn Sensei nha 👋',
        suggestedReplies: [],
        provider: 'haru-voice-engine',
      };
    }

    // 7) Question fallback -> try Wikipedia factual lookup before natural teacher answer
    if (
      /[?？]$|\b(?:gì|sao|đâu|nào|ai|bao nhiêu|thế nào|tại sao|vì sao)\b/i.test(
        lower,
      )
    ) {
      const wiki = await this.searchVietnameseKnowledge(trimmed);
      if (wiki) {
        const shortWiki = wiki.replace(/###[^\n]+\n/, '').slice(0, 260);
        return {
          scenario: 'free',
          scenarioTitle: meta.title,
          jpReply: 'いい質問ですね！分かりやすく整理してお伝えします。',
          romaji:
            'Ii shitsumon desu ne! Wakariyasuku seiri shite otsutae shimasu.',
          viMeaning: `Câu hỏi hay đấy! Theo thông tin xác thực: ${shortWiki}`,
          suggestedReplies: [],
          provider: 'haru-voice-engine',
        };
      }
      return {
        scenario: 'free',
        scenarioTitle: meta.title,
        jpReply:
          'なるほど、深い質問ですね！まずあなた自身の考えも聞かせてもらえますか？',
        romaji:
          'Naruhodo, fukai shitsumon desu ne! Mazu anata jishin no kangae mo kikasete moraemasu ka?',
        spokenViFeedback:
          'Ồ hô, hỏi xoáy ra phết đấy chứ! Nhưng khoan để Sensei giải hết, nói thử góc nhìn của bạn trước xem nào, bắn được vài chữ tiếng Nhật càng khét!',
        viMeaning:
          'Ồ hô, hỏi xoáy ra phết đấy chứ! 😏 Nhưng khoan để Sensei giải hết, thử nêu góc nhìn của bạn trước xem nào — bắn được tiếng Nhật càng khét nha!',
        suggestedReplies: [],
        provider: 'haru-voice-engine',
      };
    }

    const casualFollowups = [
      {
        jpReply:
          'そうなんですね！それはとても良い経験ですね。次はどんなことをしてみたいですか？',
        romaji:
          'Sou nan desu ne! Sore wa totemo yoi keiken desu ne. Tsugi wa donna koto o shite mitai desu ka?',
        viMeaning:
          'Ồ hô, nghe cũng ra gì phết đấy chứ! 😏 Kể tiếp xem nào, hay muốn Sensei tung 1 câu gài tiếng Nhật đúng chủ đề này để thử trình luôn?',
      },
      {
        jpReply:
          'なるほど、よく分かりました！ちなみに、それを日本語で簡単に言うとどうなると思いますか？',
        romaji:
          'Naruhodo, yoku wakarimashita! Chinami ni, sore o Nihongo de kantan ni iu to dou naru to omoimasu ka?',
        viMeaning:
          'Khà khà, hiểu ý bạn rồi nha! 😆 Cơ mà giờ đố lật kèo nhẹ: câu chuyện bạn vừa kể mà nói ngắn gọn sang tiếng Nhật thì dùng từ nào đây? Đừng nói là quên rồi nhé!',
      },
      {
        jpReply:
          'とても自然な流れですね。今日もこの調子でどんどん話していきましょう！',
        romaji:
          'Totemo shizen na nagare desu ne. Kyou mo kono choushi de dondon hanashite ikimashou!',
        viMeaning:
          'Chà, nói trơn tru ra phết đấy chứ lị! 😏 Cứ giữ phong độ này nói tiếp xem bạn trụ được mấy hiệp với Sensei nào!',
      },
    ];
    return {
      scenario: 'free',
      scenarioTitle: meta.title,
      ...casualFollowups[turnCount % casualFollowups.length],
      suggestedReplies: [],
      provider: 'haru-voice-engine',
    };
  }

  getRoleplayScenarios() {
    return listPublicRoleplayScenarios();
  }

  getWeaknesses(userId: string): Promise<LearnerWeaknessSummary> {
    return computeUserWeaknesses(this.prisma, userId);
  }

  getCognitiveProfile(userId: string): Promise<CognitiveLearnerProfile> {
    const loader = () => buildCognitiveLearnerProfile(this.prisma, userId);
    if (this.cache) {
      return this.cache.getOrSet(`ai:cognitive:${userId}`, loader, 60_000);
    }
    return loader();
  }

  buildRemedialDrill(
    userId: string,
    dto: AiRemedialDrillDto,
  ): Promise<RemedialDrillResponse> {
    return generateSenseiRemedialDrill(
      this.prisma,
      userId,
      dto.level,
      dto.focusTopic,
    );
  }

  async generateListening(
    dto: AiListeningGenerateDto,
    user?: AccessActor & { id?: string; email?: string },
  ): Promise<AiListeningExercise> {
    if (isProBillingEnabled() && !hasProAccess(user)) {
      throw new ForbiddenException({
        message:
          'Tính năng AI Sinh Bài Nghe (JLPT N5–N1) dành riêng cho thành viên Haru Pro',
        code: 'PRO_REQUIRED',
      });
    }

    await this.aiQuota?.consumeOrThrow(user);

    let effectiveLevel: JlptLevel = dto.level ?? JlptLevel.N5;
    if (!dto.level && user?.id && this.prisma?.user?.findUnique) {
      const uRow = await this.prisma.user
        .findUnique({
          where: { id: user.id },
          select: { jlptLevel: true },
        })
        .catch(() => null);
      if (uRow?.jlptLevel) {
        effectiveLevel = uRow.jlptLevel;
      }
    }

    const topicLabel = dto.topic?.trim() || '日常生活・職場での会話';
    const { usedVocab, dbGrammar } = await gatherListeningSourceMaterial(
      this.prisma,
      effectiveLevel,
      dto.topic,
      user?.id,
      dto.includeWeakWords ?? true,
    );

    const vocabPromptList = usedVocab
      .map((v) => `${v.word} (${v.reading})`)
      .join(', ');
    const grammarList = dbGrammar.map((g) => g.pattern).join(', ');

    try {
      const llm = await this.callLlmChain({
        systemPrompt: [
          `あなたは日本語教育（JLPT ${effectiveLevel} 聴解対策）のプロの作問者です。`,
          '【絶対ルール：100%日本語のみ】',
          '• `title`、`speakers`、`dialogue[].jp`、`questions[].prompt`、`questions[].options`、`questions[].explanation` はすべて100%自然な日本語（ひらがな・カタカナ・漢字）だけで書いてください。ベトナム語や英語、ローマ字は問題・選択肢・解説に一切含めないでください。',
          effectiveLevel === 'N5' || effectiveLevel === 'N4'
            ? `• JLPT ${effectiveLevel} 学習者向けなので、短い自然な文を使い、難しい漢字はなるべくひらがなで書いて読みやすくしてください。`
            : '',
          '• 2人の日本人話者（gender: "female" | "male"）による4〜5ターンの自然な会話を創作してください。',
          '• 聴解確認問題（`questions`）を3〜4問作成し、各問の4つの選択肢は互いに明確に異なる内容にし、`correctAnswer` は `options` 内の1つと完全一致させてください。',
          'マークダウン記法は使わず、以下の有効なJSONのみを返してください：',
          '{"title":"JLPT N5 聴解：…","dialogue":[{"speaker":"さくら","gender":"female","jp":"…","romaji":"","vi":""}],"questions":[{"prompt":"質問…","options":["選択肢A","選択肢B","選択肢C","選択肢D"],"correctAnswer":"選択肢A","explanation":"解説…"}]}',
        ]
          .filter(Boolean)
          .join('\n'),
        history: [],
        userText: [
          `レベル: JLPT ${effectiveLevel}`,
          `テーマ: ${topicLabel}`,
          vocabPromptList
            ? `優先して会話に組み込む語彙: ${vocabPromptList}`
            : '',
          grammarList ? `参考文法: ${grammarList}` : '',
        ]
          .filter(Boolean)
          .join('\n'),
        temperature: 0.65,
        maxTokens: 1500,
        jsonMode: true,
        skipPollinations: false,
        pollinationsPurpose: 'chat',
      });

      if (llm?.text) {
        const cleaned = llm.text
          .replace(/^```(?:json)?\s*/i, '')
          .replace(/\s*```$/i, '')
          .trim();
        const match = cleaned.match(/\{[\s\S]*\}/);
        const parsed = JSON.parse(match ? match[0] : cleaned) as {
          title?: string;
          dialogue?: {
            speaker?: string;
            gender?: string;
            jp?: string;
            romaji?: string;
            vi?: string;
          }[];
          questions?: {
            prompt?: string;
            options?: string[];
            correctAnswer?: string;
            explanation?: string;
          }[];
        };

        const validDialogue: AiListeningExercise['dialogue'] = Array.isArray(
          parsed.dialogue,
        )
          ? parsed.dialogue
              .filter((d) => d?.jp?.trim())
              .slice(0, 6)
              .map((d, idx) => ({
                speaker:
                  d.speaker?.trim() || (idx % 2 === 0 ? 'さくら' : 'けんじ'),
                gender: d.gender === 'male' ? 'male' : 'female',
                jp: d.jp!.trim(),
                romaji: d.romaji?.trim() || toRomaji(d.jp!.trim()),
                vi: d.vi?.trim() || '',
              }))
          : [];

        const validQuestions = Array.isArray(parsed.questions)
          ? parsed.questions
              .filter(
                (q) =>
                  q?.prompt?.trim() &&
                  Array.isArray(q.options) &&
                  q.options.length >= 2 &&
                  q.correctAnswer &&
                  q.options.includes(q.correctAnswer) &&
                  /[\u3040-\u30ff\u4e00-\u9faf]/.test(q.prompt),
              )
              .slice(0, 4)
              .map((q, idx) => ({
                id: `ai-q-${idx + 1}`,
                prompt: q.prompt!.trim(),
                options: Array.from(
                  new Set(q.options!.map((o) => String(o).trim())),
                ).slice(0, 4),
                correctAnswer: q.correctAnswer!.trim(),
                explanation:
                  q.explanation?.trim() ||
                  `正解は「${q.correctAnswer}」です。会話の内容をもう一度確認しましょう。`,
              }))
          : [];

        if (validDialogue.length >= 2 && validQuestions.length >= 2) {
          return {
            id: `listen-${effectiveLevel}-${Date.now()}`,
            title:
              parsed.title?.trim() &&
              /[\u3040-\u30ff\u4e00-\u9faf]/.test(parsed.title)
                ? parsed.title.trim()
                : `JLPT ${effectiveLevel} 聴解演習`,
            level: effectiveLevel,
            topic: topicLabel,
            speakers: Array.from(new Set(validDialogue.map((d) => d.speaker))),
            dialogue: validDialogue,
            usedVocab,
            questions: validQuestions,
            provider: llm.provider,
          };
        }
      }
    } catch {
      // Fallback below guarantees 100% Japanese deterministic offline listening drill
    }

    return buildFallbackListeningExercise(
      effectiveLevel,
      topicLabel,
      usedVocab,
      dbGrammar,
    );
  }

  /**
   * Chấm sâu bài dịch Việt -> Nhật theo 3 tiêu chí (Nghĩa, Ngữ pháp/Trợ từ, Tự nhiên bản xứ).
   * - Yêu cầu đăng nhập & tiêu thụ quota AI giống AI Tutor (ném 401/429 khi không hợp lệ).
   * - Nếu thiếu key hoặc LLM lỗi/timeout, trả về null để tầng ReadingService fallback mượt về Lớp 1.
   */
  async reviewTranslationWithSensei(input: {
    user?: (AccessActor & { id?: string }) | null;
    guestIp?: string;
    level: string;
    vietnamesePrompt: string;
    contextNote: string;
    focusGrammar: string;
    userAnswer: string;
    sampleAnswers: { ja: string; ruby?: string; note?: string }[];
  }): Promise<AiTranslationReviewResult | null> {
    if (!input.user?.id) {
      throw new UnauthorizedException(
        'Vui lòng đăng nhập để dùng tính năng Chấm sâu cùng AI Sensei.',
      );
    }

    await this.aiQuota?.consumeOrThrow(
      {
        id: input.user.id,
        role: input.user.role ?? 'STUDENT',
        plan: input.user.plan ?? 'FREE',
      },
      input.guestIp,
    );

    const safePrompt = sanitizePlainText(input.vietnamesePrompt).slice(0, 600);
    const safeAnswer = sanitizePlainText(input.userAnswer).slice(0, 600);
    const samplesText = input.sampleAnswers
      .slice(0, 3)
      .map((s, idx) => `Mẫu ${idx + 1}: ${s.ja}`)
      .join('\n');

    try {
      const llm = await this.callLlmChain({
        systemPrompt: [
          `Bạn là Haru Sensei — gia sư tiếng Nhật chuyên chấm bài dịch Việt → Nhật cấp độ JLPT ${input.level}.`,
          'Nhiệm vụ: Chấm câu dịch tiếng Nhật của học viên (chấp nhận cả Hiragana lẫn Kanji nếu đúng nghĩa và ngữ cảnh) theo đúng 3 tiêu chí:',
          '1. `accuracyVi`: Đúng nghĩa so với câu tiếng Việt gốc & sắc thái ngữ cảnh (`contextNote`).',
          '2. `grammarVi`: Chính xác ngữ pháp trọng tâm, chia thể & trợ từ (は/が/を/に/で/へ). Chỉ rõ lỗi sai cụ thể nếu có.',
          '3. `naturalnessVi`: Độ tự nhiên theo văn phong người Nhật thực tế (lịch sự/thân mật/văn viết phù hợp).',
          'Chỉ trả về DUY NHẤT JSON hợp lệ (không markdown codeblock):',
          '{"score":85,"accuracyVi":"...","grammarVi":"...","naturalnessVi":"...","correctedJa":"...","correctedRuby":"...","overallCommentVi":"..."}',
          'Quy ước `score` (0-100): >=85 gần như chuẩn bản xứ, 70-84 đúng ý & dùng tốt dù có sạn nhỏ, 40-69 sai trợ từ/ngữ pháp cần sửa, <40 lệch nghĩa hoặc thiếu vế.',
        ].join('\n'),
        history: [],
        userText: [
          `Cấp độ: JLPT ${input.level}`,
          `Câu tiếng Việt gốc: ${safePrompt}`,
          `Ngữ cảnh yêu cầu: ${input.contextNote}`,
          `Ngữ pháp trọng tâm: ${input.focusGrammar}`,
          samplesText ? `Đáp án tham khảo:\n${samplesText}` : '',
          `Bài dịch của học viên: ${safeAnswer}`,
        ]
          .filter(Boolean)
          .join('\n'),
        temperature: 0.35,
        maxTokens: 700,
        jsonMode: true,
        skipPollinations: false,
        pollinationsPurpose: 'chat',
      });

      if (!llm?.text) {
        return null;
      }

      const cleaned = llm.text
        .replace(/^```(?:json)?\s*/i, '')
        .replace(/\s*```$/i, '')
        .trim();
      const match = cleaned.match(/\{[\s\S]*\}/);
      const parsed = JSON.parse(match ? match[0] : cleaned) as {
        score?: number;
        accuracyVi?: string;
        grammarVi?: string;
        naturalnessVi?: string;
        correctedJa?: string;
        correctedRuby?: string;
        overallCommentVi?: string;
      };

      const scoreRaw = Number(parsed.score);
      const score = Number.isFinite(scoreRaw)
        ? Math.max(0, Math.min(100, Math.round(scoreRaw)))
        : 75;

      const accuracyVi = parsed.accuracyVi?.trim();
      const grammarVi = parsed.grammarVi?.trim();
      const naturalnessVi = parsed.naturalnessVi?.trim();
      if (!accuracyVi && !grammarVi && !naturalnessVi) {
        return null;
      }

      return {
        score,
        accuracyVi: accuracyVi || 'Đã truyền đạt được ý chính của câu gốc.',
        grammarVi: grammarVi || 'Cần chú ý lại trợ từ và cấu trúc trọng tâm.',
        naturalnessVi:
          naturalnessVi ||
          'Có thể điều chỉnh nhẹ để tự nhiên hơn theo văn phong Nhật.',
        correctedJa:
          parsed.correctedJa?.trim() ||
          input.sampleAnswers[0]?.ja ||
          safeAnswer,
        correctedRuby: parsed.correctedRuby?.trim() || '',
        overallCommentVi:
          parsed.overallCommentVi?.trim() ||
          'Đã hoàn tất nhận xét chi tiết từ Haru Sensei.',
        provider: llm.provider,
      };
    } catch {
      return null;
    }
  }
}
