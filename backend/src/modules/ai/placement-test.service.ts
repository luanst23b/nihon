import {
  BadRequestException,
  Injectable,
  Logger,
  Optional,
} from '@nestjs/common';
import { JlptLevel, type Prisma } from '@prisma/client';
import { z } from 'zod';
import { CacheService } from '../../common/cache/cache.service';
import { sanitizePlainText } from '../../common/security/security.util';
import { PrismaService } from '../../prisma/prisma.service';
import {
  estimateAbilityEap,
  posteriorIntervalProbability,
  type IrtResponse,
} from '../tests/irt-engine';
import {
  classifyHttpFailure,
  parseLlmJsonObject,
  sharedLlmCircuitBreaker,
} from './llm-circuit-breaker';
import {
  PLACEMENT_MCQ_BANK,
  PLACEMENT_SPEAKING_PROMPT,
  PLACEMENT_WRITING_PROMPT,
  type PlacementTier,
} from './placement-test.data';

export const PLACEMENT_TYPE_ATTEMPT = 'PLACEMENT_ASSESSMENT';
export const PLACEMENT_TYPE_DISMISSED = 'PLACEMENT_DISMISSED';

const MAX_SPEAKING_AUDIO_BASE64 = 2_621_440;

export const submitPlacementTestSchema = z.object({
  answers: z.record(z.string(), z.number().int().min(0).max(5)).default({}),
  writtenText: z
    .string()
    .max(1000)
    .transform((v) => sanitizePlainText(v))
    .optional(),
  spokenText: z
    .string()
    .max(800)
    .transform((v) => sanitizePlainText(v))
    .optional(),
  spokenAudioBase64: z.string().optional(),
  spokenAudioMimeType: z.string().max(80).optional(),
});

export type SubmitPlacementTestDto = z.infer<typeof submitPlacementTestSchema>;

export interface PlacementSkillScores {
  grammarVocab: number;
  reading: number;
  listening: number;
  speakingWriting: number;
}

export interface PlacementReport {
  detectedLevel: JlptLevel;
  overallScore: number;
  skillScores: PlacementSkillScores;
  tierBreakdown: Record<PlacementTier, number>;
  spokenTranscript: string;
  levelSummaryVi: string;
  strengthsVi: string[];
  weaknessesVi: string[];
  pronunciationFeedbackVi: string;
  recommendedFocusVi: string;
  recommendedLessons: {
    slug: string;
    title: string;
    order: number;
    summary: string | null;
    isPro: boolean;
  }[];
  provider: 'gemini' | 'psychometric-engine';
  assessedAt: string;
}

const PLACEMENT_AI_SCHEMA = {
  type: 'OBJECT',
  properties: {
    detectedLevel: {
      type: 'STRING',
      enum: ['N5', 'N4', 'N3', 'N2', 'N1'],
    },
    writingScore: { type: 'INTEGER' },
    speakingScore: { type: 'INTEGER' },
    spokenTranscript: { type: 'STRING' },
    levelSummaryVi: { type: 'STRING' },
    strengthsVi: {
      type: 'ARRAY',
      items: { type: 'STRING' },
    },
    weaknessesVi: {
      type: 'ARRAY',
      items: { type: 'STRING' },
    },
    pronunciationFeedbackVi: { type: 'STRING' },
    recommendedFocusVi: { type: 'STRING' },
  },
  required: [
    'detectedLevel',
    'writingScore',
    'speakingScore',
    'spokenTranscript',
    'levelSummaryVi',
    'strengthsVi',
    'weaknessesVi',
    'pronunciationFeedbackVi',
    'recommendedFocusVi',
  ],
};

function clampScore(val: unknown, fallback: number): number {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(0, Math.min(100, Math.round(n)));
}

function asCleanText(val: unknown, fallback = ''): string {
  return typeof val === 'string' ? val.trim() : fallback;
}

function asStringArray(val: unknown, fallback: string[]): string[] {
  if (!Array.isArray(val)) return fallback;
  const cleaned = val
    .filter((v): v is string => typeof v === 'string')
    .map((v) => v.trim())
    .filter(Boolean)
    .slice(0, 4);
  return cleaned.length > 0 ? cleaned : fallback;
}

const TIER_IRT_DIFFICULTY: Record<PlacementTier, number> = {
  N5: -1.55,
  N4: -0.55,
  N3: 0.4,
  N2: 1.25,
  N1: 2.05,
};

function estimateJapaneseTextComplexity(text: string): number {
  const clean = text.trim();
  if (!clean) return 0;

  const kanjiMatches = clean.match(/[\u4e00-\u9faf]/g) ?? [];
  const kanaMatches = clean.match(/[\u3040-\u30ff]/g) ?? [];
  const jpChars = kanjiMatches.length + kanaMatches.length;
  if (jpChars === 0) return Math.min(25, Math.round(clean.length * 0.6));

  const uniqueKanji = new Set(kanjiMatches).size;
  const uniqueJpChars = new Set([...kanjiMatches, ...kanaMatches]).size;
  // Lexical diversity guard prevents score gaming via repeated characters
  const diversityRatio = Math.min(
    1,
    uniqueJpChars / Math.max(1, Math.min(jpChars, 28)),
  );

  let score = 20;
  // Length & unique Kanji depth
  score += Math.min(26, jpChars * 0.75);
  score += Math.min(20, uniqueKanji * 2.8);

  // Clause connectors & discourse complexity (N4 -> N1)
  const connectorPatterns = [
    /ので|から|けれど|けど|のに|ながら|ても|たら|なら/g,
    /ために|ように|について|にとって|おかげで|せいで|一方|はず|わけ/g,
  ];
  let connectorHits = 0;
  for (const pat of connectorPatterns) {
    connectorHits += (clean.match(pat) ?? []).length;
  }
  score += Math.min(14, connectorHits * 5);

  // Advanced inflection & keigo markers
  const n4PlusPatterns =
    /てみ|てい|てしま|てお|られ|させ|なければ|つもり|ようと思|ことができ|たいです|たいと思/g;
  const n3PlusPatterns =
    /いただ|くださ|おっしゃ|いらっしゃ|ざるを得|にほかなら|にあたり|いかん|極み|つつ|ものの|にもかかわらず/g;
  const n4Hits = (clean.match(n4PlusPatterns) ?? []).length;
  const n3Hits = (clean.match(n3PlusPatterns) ?? []).length;
  score += Math.min(10, n4Hits * 4);
  score += Math.min(12, n3Hits * 6);

  // Multi-clause / multi-sentence punctuation
  const clauseBreaks = (clean.match(/[、。！？]/g) ?? []).length;
  score += Math.min(6, clauseBreaks * 2);

  // Apply repetition penalty if text is heavily repetitive
  const adjusted =
    diversityRatio < 0.45 ? score * (0.45 + diversityRatio) : score;
  return Math.max(0, Math.min(100, Math.round(adjusted)));
}

@Injectable()
export class PlacementTestService {
  private readonly logger = new Logger(PlacementTestService.name);

  constructor(
    private readonly prisma: PrismaService,
    @Optional() private readonly cache?: CacheService,
  ) {}

  getQuestions() {
    return {
      mcqItems: PLACEMENT_MCQ_BANK.map(
        ({
          id,
          skill,
          tier,
          weight,
          passageTitle,
          passageJp,
          audioScriptJa,
          speechRate,
          promptVi,
          promptJp,
          options,
          grammarTag,
        }) => ({
          id,
          skill,
          tier,
          weight,
          passageTitle,
          passageJp,
          audioScriptJa,
          speechRate,
          promptVi,
          promptJp,
          options,
          grammarTag,
        }),
      ),
      writingPrompt: PLACEMENT_WRITING_PROMPT,
      speakingPrompt: PLACEMENT_SPEAKING_PROMPT,
    };
  }

  async getStatus(userId: string) {
    const [user, latestAttempt, dismissedAttempt, progressCount] =
      await Promise.all([
        this.prisma.user.findUnique({
          where: { id: userId },
          select: { jlptLevel: true, name: true },
        }),
        this.prisma.userPracticeAttempt.findFirst({
          where: { userId, type: PLACEMENT_TYPE_ATTEMPT },
          orderBy: { updatedAt: 'desc' },
          select: { score: true, meta: true, updatedAt: true },
        }),
        this.prisma.userPracticeAttempt.findFirst({
          where: { userId, type: PLACEMENT_TYPE_DISMISSED },
          select: { id: true },
        }),
        this.prisma.userProgress.count({ where: { userId } }),
      ]);

    const completed = Boolean(latestAttempt);
    const dismissed = Boolean(dismissedAttempt);
    const needsPlacementPrompt =
      !completed && !dismissed && progressCount === 0;

    return {
      completed,
      dismissed,
      needsPlacementPrompt,
      currentLevel: user?.jlptLevel ?? JlptLevel.N5,
      latestReport: (latestAttempt?.meta ?? null) as PlacementReport | null,
    };
  }

  async dismissPrompt(userId: string) {
    const existing = await this.prisma.userPracticeAttempt.findFirst({
      where: { userId, type: PLACEMENT_TYPE_DISMISSED },
      select: { id: true },
    });
    if (!existing) {
      await this.prisma.userPracticeAttempt.create({
        data: {
          userId,
          type: PLACEMENT_TYPE_DISMISSED,
          targetId: 'dismissed-v1',
          score: 0,
          passed: false,
        },
      });
    }
    return { dismissed: true };
  }

  private computeObjectiveMetrics(answers: Record<string, number>) {
    const tierEarned: Record<PlacementTier, number> = {
      N5: 0,
      N4: 0,
      N3: 0,
      N2: 0,
      N1: 0,
    };
    const tierMax: Record<PlacementTier, number> = {
      N5: 0,
      N4: 0,
      N3: 0,
      N2: 0,
      N1: 0,
    };
    const skillEarned = { grammar_vocab: 0, reading: 0, listening: 0 };
    const skillMax = { grammar_vocab: 0, reading: 0, listening: 0 };
    const missedTags: string[] = [];
    const passedTags: string[] = [];
    const irtResponses: IrtResponse[] = [];

    for (const q of PLACEMENT_MCQ_BANK) {
      tierMax[q.tier] += q.weight;
      skillMax[q.skill] += q.weight;
      const picked = answers[q.id];
      const isCorrect = picked === q.correctIndex;
      if (isCorrect) {
        tierEarned[q.tier] += q.weight;
        skillEarned[q.skill] += q.weight;
        passedTags.push(`${q.tier}: ${q.grammarTag}`);
      } else {
        missedTags.push(`${q.tier}: ${q.grammarTag}`);
      }

      // Calibrate 3PL IRT item parameters from tier, weight & option count
      const baseB = TIER_IRT_DIFFICULTY[q.tier];
      const skillOffset =
        q.skill === 'listening' ? 0.08 : q.skill === 'reading' ? 0.04 : 0;
      const a = Number((1.22 + Math.min(0.65, q.weight / 55)).toFixed(3));
      const c =
        q.options.length >= 2
          ? Number(Math.min(0.35, 1 / q.options.length).toFixed(3))
          : 0.25;

      irtResponses.push({
        a,
        b: Number((baseB + skillOffset).toFixed(3)),
        c,
        isCorrect,
      });
    }

    const toPct = (e: number, m: number) =>
      m > 0 ? Math.round((e / m) * 100) : 0;

    const tierBreakdown: Record<PlacementTier, number> = {
      N5: toPct(tierEarned.N5, tierMax.N5),
      N4: toPct(tierEarned.N4, tierMax.N4),
      N3: toPct(tierEarned.N3, tierMax.N3),
      N2: toPct(tierEarned.N2, tierMax.N2),
      N1: toPct(tierEarned.N1, tierMax.N1),
    };

    const grammarVocabPct = toPct(
      skillEarned.grammar_vocab,
      skillMax.grammar_vocab,
    );
    const readingPct = toPct(skillEarned.reading, skillMax.reading);
    const listeningPct = toPct(skillEarned.listening, skillMax.listening);

    // Bayesian IRT 3PL EAP ability estimation across all 25 multi-skill items.
    // Wide Normal(0, 1.35^2) prior avoids shrinking N5 beginners or N1 veterans
    // toward the middle while neutralizing lucky high-tier guesses via c = 0.25.
    const eap = estimateAbilityEap(irtResponses, {
      priorMean: 0,
      priorSd: 1.35,
      minTheta: -3.5,
      maxTheta: 3.5,
      gridPoints: 81,
    });

    const tierPosteriors: Record<PlacementTier, number> = {
      N5: Math.round(posteriorIntervalProbability(eap, -3.51, -0.5) * 100),
      N4: Math.round(posteriorIntervalProbability(eap, -0.5, 0.45) * 100),
      N3: Math.round(posteriorIntervalProbability(eap, 0.45, 1.25) * 100),
      N2: Math.round(posteriorIntervalProbability(eap, 1.25, 2.0) * 100),
      N1: Math.round(posteriorIntervalProbability(eap, 2.0, 3.51) * 100),
    };

    // Map Bayesian EAP theta + foundational mastery guardrails to JLPT level
    let psychometricLevel: JlptLevel = JlptLevel.N5;
    if (eap.theta >= -0.5 && tierBreakdown.N5 >= 50 && tierBreakdown.N4 >= 45) {
      psychometricLevel = JlptLevel.N4;
    }
    if (
      psychometricLevel === JlptLevel.N4 &&
      eap.theta >= 0.45 &&
      tierBreakdown.N4 >= 55 &&
      tierBreakdown.N3 >= 50
    ) {
      psychometricLevel = JlptLevel.N3;
    }
    if (
      psychometricLevel === JlptLevel.N3 &&
      eap.theta >= 1.25 &&
      tierBreakdown.N3 >= 55 &&
      tierBreakdown.N2 >= 50
    ) {
      psychometricLevel = JlptLevel.N2;
    }
    if (
      psychometricLevel === JlptLevel.N2 &&
      eap.theta >= 2.0 &&
      tierBreakdown.N2 >= 65 &&
      tierBreakdown.N1 >= 50
    ) {
      psychometricLevel = JlptLevel.N1;
    }

    return {
      tierBreakdown,
      grammarVocabPct,
      readingPct,
      listeningPct,
      psychometricLevel,
      irtTheta: eap.theta,
      irtSe: eap.se,
      tierPosteriors,
      missedTags,
      passedTags,
    };
  }

  private getModels(): string[] {
    return Array.from(
      new Set([
        process.env.GEMINI_MODEL || 'gemini-3-flash-preview',
        'gemini-3-flash-preview',
        'gemini-3.1-flash-lite-preview',
        'gemini-2.5-flash',
      ]),
    );
  }

  private async callGeminiPlacementAnalysis(
    dto: SubmitPlacementTestDto,
    metrics: ReturnType<PlacementTestService['computeObjectiveMetrics']>,
  ): Promise<Record<string, unknown> | null> {
    const key = process.env.GEMINI_API_KEY;
    if (!key) return null;

    type GeminiPart =
      { text: string } | { inlineData: { mimeType: string; data: string } };
    const parts: GeminiPart[] = [];

    if (dto.spokenAudioBase64) {
      const rawMime = (dto.spokenAudioMimeType || 'audio/webm')
        .split(';')[0]
        .trim()
        .toLowerCase();
      const mime =
        rawMime === 'audio/m4a' ||
        rawMime === 'audio/x-m4a' ||
        rawMime === 'audio/mp4a-latm'
          ? 'audio/mp4'
          : rawMime;
      parts.push({
        inlineData: { mimeType: mime, data: dto.spokenAudioBase64 },
      });
    }

    const promptText = [
      'Bạn là Hội đồng Khảo thí JLPT 4 Kỹ năng & AI Sensei của Haru Japanese.',
      'Hãy phân tích sát thực năng lực học viên Việt Nam từ dữ liệu 4 kỹ năng vừa làm dưới đây và trả về DUY NHẤT JSON đúng schema:',
      '',
      '1) KẾT QUẢ CHẤM KHÁCH QUAN TỪNG BẬC & KỸ NĂNG:',
      `- Ngữ pháp/Từ vựng/Kanji: ${metrics.grammarVocabPct}%`,
      `- Đọc hiểu: ${metrics.readingPct}%`,
      `- Nghe hiểu: ${metrics.listeningPct}%`,
      `- Độ vững từng cấp độ: N5=${metrics.tierBreakdown.N5}%, N4=${metrics.tierBreakdown.N4}%, N3=${metrics.tierBreakdown.N3}%, N2=${metrics.tierBreakdown.N2}%, N1=${metrics.tierBreakdown.N1}%`,
      `- Ước lượng năng lực Bayesian IRT 3PL EAP: theta=${metrics.irtTheta} (±${metrics.irtSe} SE), phân phối hậu nghiệm P(N5)=${metrics.tierPosteriors.N5}%, P(N4)=${metrics.tierPosteriors.N4}%, P(N3)=${metrics.tierPosteriors.N3}%, P(N2)=${metrics.tierPosteriors.N2}%, P(N1)=${metrics.tierPosteriors.N1}%`,
      `- Ngưỡng gợi ý trắc nghiệm IRT: ${metrics.psychometricLevel}`,
      `- Điểm đã làm tốt: ${metrics.passedTags.slice(0, 6).join('; ') || 'Chưa vững câu nào'}`,
      `- Điểm còn hổng: ${metrics.missedTags.slice(0, 6).join('; ') || 'Không đáng kể'}`,
      '',
      '2) BÀI VIẾT TỰ DO (PHẦN 4A):',
      dto.writtenText?.trim()
        ? `"${dto.writtenText.trim()}"`
        : '(Học viên chưa viết câu nào)',
      '',
      '3) BÀI NÓI / PHẢN XẠ (PHẦN 4B):',
      dto.spokenAudioBase64
        ? '(Nghe trực tiếp file audio đính kèm ở trên, chép vào spokenTranscript, đánh giá phát âm/trường âm/ngữ pháp và viết feedback kiểu Haru Sensei vui tính, hơi láo nhẹ dễ thương không emoji).'
        : dto.spokenText?.trim()
          ? `Học viên gõ thay lời nói: "${dto.spokenText.trim()}"`
          : '(Học viên bỏ qua phần nói)',
      '',
      'NGUYÊN TẮC XẾP LỚP ĐỒNG BỘ LỘ TRÌNH:',
      '- detectedLevel là cấp độ HỌC VIÊN NÊN BẮT ĐẦU HỌC NGAY để vừa sức nhất: N5 (mất gốc/mới học/N5 chưa chắc), N4 (chắc N5 và vượt được phần lớn N4), N3 (vững N4 và làm tốt N3), N2 (vững N3–N2), N1 (xuất sắc toàn diện tới N1).',
      '- Nếu điểm N4 < 50% hoặc N5 < 55%, bắt buộc giữ ở N5 để vá chắc gốc trước khi lên N4.',
      '- Trình bày tiếng Việt rõ ràng, thực tế, chỉ rõ chỗ hổng và lộ trình học ngay.',
    ].join('\n');

    parts.push({ text: promptText });

    const rankedModels = sharedLlmCircuitBreaker.selectOrderedModels(
      'gemini',
      this.getModels(),
    );
    for (const model of rankedModels) {
      const endpointKey = `gemini:${model}`;
      const attemptStarted = Date.now();
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ role: 'user', parts }],
              generationConfig: {
                temperature: 0.25,
                maxOutputTokens: 1300,
                responseMimeType: 'application/json',
                responseSchema: PLACEMENT_AI_SCHEMA,
              },
            }),
            signal: AbortSignal.timeout(14_000),
          },
        );
        if (!res.ok) {
          sharedLlmCircuitBreaker.recordFailure(
            endpointKey,
            classifyHttpFailure(res.status),
          );
          this.logger.warn(`Placement Gemini (${model}) HTTP ${res.status}`);
          continue;
        }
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
        if (!text) continue;
        const parsed = parseLlmJsonObject(text);
        if (parsed) {
          sharedLlmCircuitBreaker.recordSuccess(
            endpointKey,
            Date.now() - attemptStarted,
          );
          return parsed;
        }
      } catch (err) {
        sharedLlmCircuitBreaker.recordFailure(endpointKey, 'server_or_timeout');
        this.logger.warn(`Placement Gemini (${model}): ${String(err)}`);
      }
    }
    return null;
  }

  async submitAssessment(
    userId: string,
    dto: SubmitPlacementTestDto,
  ): Promise<PlacementReport> {
    if (
      dto.spokenAudioBase64 &&
      Buffer.byteLength(dto.spokenAudioBase64, 'utf8') >
        MAX_SPEAKING_AUDIO_BASE64
    ) {
      throw new BadRequestException({
        code: 'AUDIO_PAYLOAD_TOO_LARGE',
        message: 'Đoạn ghi âm vượt quá giới hạn ~2.5 MB.',
      });
    }

    const metrics = this.computeObjectiveMetrics(dto.answers);
    const writtenComplexity = estimateJapaneseTextComplexity(
      dto.writtenText ?? '',
    );
    const spokenComplexity = estimateJapaneseTextComplexity(
      dto.spokenText ?? '',
    );

    const aiRaw = await this.callGeminiPlacementAnalysis(dto, metrics);

    // Chốt trình độ an toàn (tránh nhảy cóc vô lý vượt quá năng lực khách quan)
    const tierOrder: JlptLevel[] = ['N5', 'N4', 'N3', 'N2', 'N1'];
    const rawLevel = asCleanText(aiRaw?.detectedLevel);
    const aiLevel: JlptLevel | null = tierOrder.includes(rawLevel as JlptLevel)
      ? (rawLevel as JlptLevel)
      : null;

    let detectedLevel: JlptLevel = metrics.psychometricLevel;
    if (aiLevel) {
      const psychoIdx = tierOrder.indexOf(metrics.psychometricLevel);
      const aiIdx = tierOrder.indexOf(aiLevel);
      // Cho phép AI điều chỉnh ±1 bậc nếu bài viết/nói thể hiện rõ vượt hoặc yếu hơn trắc nghiệm
      if (Math.abs(aiIdx - psychoIdx) <= 1) {
        detectedLevel = aiLevel;
      }
    }

    const writingScore = aiRaw
      ? clampScore(aiRaw.writingScore, writtenComplexity)
      : writtenComplexity;
    const speakingScore = aiRaw
      ? clampScore(
          aiRaw.speakingScore,
          dto.spokenAudioBase64 ? 65 : spokenComplexity,
        )
      : dto.spokenAudioBase64
        ? Math.max(
            55,
            Math.round((metrics.listeningPct + writtenComplexity) / 2),
          )
        : spokenComplexity;
    const speakingWritingPct = Math.round((writingScore + speakingScore) / 2);

    const overallScore = Math.round(
      metrics.grammarVocabPct * 0.35 +
        metrics.readingPct * 0.25 +
        metrics.listeningPct * 0.25 +
        speakingWritingPct * 0.15,
    );

    const defaultSummary = `Dựa trên kết quả 4 kỹ năng (Ngữ pháp–Từ vựng ${metrics.grammarVocabPct}%, Đọc ${metrics.readingPct}%, Nghe ${metrics.listeningPct}%, Viết–Nói ${speakingWritingPct}%), năng lực thực tế của bạn phù hợp để đồng bộ ngay vào lộ trình JLPT ${detectedLevel}. Các kiến thức nền ở bậc dưới đạt độ chắc cần thiết, trong khi trọng tâm tiếp theo cần rèn nằm ở hệ thống mẫu câu và tốc độ phản xạ của ${detectedLevel}.`;

    const strengthsDefault =
      metrics.passedTags.length > 0
        ? [
            `Nắm tốt: ${metrics.passedTags.slice(0, 3).join(', ')}`,
            metrics.listeningPct >= 65
              ? 'Phản xạ nghe nắm bắt ý chính hội thoại ổn định'
              : 'Có nền tảng đọc hiểu mặt chữ Kana/Kanji bước đầu',
          ]
        : ['Tinh thần sẵn sàng làm bài đánh giá chuẩn hóa ngay từ đầu'];

    const weaknessesDefault =
      metrics.missedTags.length > 0
        ? [
            `Cần củng cố ngay: ${metrics.missedTags.slice(0, 3).join(', ')}`,
            speakingWritingPct < 55
              ? 'Tăng tần suất tự đặt câu và luyện phản xạ nói với AI Sensei'
              : 'Mở rộng vốn Kanji & mẫu câu chuyển tiếp sang bậc cao hơn',
          ]
        : ['Tiếp tục giữ nhịp luyện nghe & nói tốc độ tự nhiên hơn'];

    // Đồng bộ user.jlptLevel trong PostgreSQL + tìm top 3 bài học khởi điểm đúng cấp
    const [, recommendedLessons] = await Promise.all([
      this.prisma.user.update({
        where: { id: userId },
        data: { jlptLevel: detectedLevel },
      }),
      this.prisma.lesson.findMany({
        where: { course: { level: detectedLevel } },
        orderBy: { order: 'asc' },
        take: 3,
        select: {
          slug: true,
          title: true,
          order: true,
          summary: true,
          isPro: true,
        },
      }),
    ]);

    const report: PlacementReport = {
      detectedLevel,
      overallScore,
      skillScores: {
        grammarVocab: metrics.grammarVocabPct,
        reading: metrics.readingPct,
        listening: metrics.listeningPct,
        speakingWriting: speakingWritingPct,
      },
      tierBreakdown: metrics.tierBreakdown,
      spokenTranscript:
        asCleanText(aiRaw?.spokenTranscript) || dto.spokenText?.trim() || '',
      levelSummaryVi: asCleanText(aiRaw?.levelSummaryVi) || defaultSummary,
      strengthsVi: asStringArray(aiRaw?.strengthsVi, strengthsDefault),
      weaknessesVi: asStringArray(aiRaw?.weaknessesVi, weaknessesDefault),
      pronunciationFeedbackVi:
        asCleanText(aiRaw?.pronunciationFeedbackVi) ||
        'Khà khà, bước đầu thế là ổn rồi đấy! Nhớ bật mic nói đều mỗi ngày với Sensei để chỉnh trường âm và ngữ điệu cho thật bén nha.',
      recommendedFocusVi:
        asCleanText(aiRaw?.recommendedFocusVi) ||
        `Toàn bộ hệ thống đã đồng bộ sang JLPT ${detectedLevel}. Hãy bắt đầu ngay với lộ trình ${detectedLevel}, kết hợp AI Sinh bài nghe ${detectedLevel} và Luyện nói ${detectedLevel}!`,
      recommendedLessons,
      provider: aiRaw ? 'gemini' : 'psychometric-engine',
      assessedAt: new Date().toISOString(),
    };

    const existingAttempt = await this.prisma.userPracticeAttempt.findFirst({
      where: { userId, type: PLACEMENT_TYPE_ATTEMPT, targetId: '4-skill-v1' },
      select: { id: true },
    });

    if (existingAttempt) {
      await this.prisma.userPracticeAttempt.update({
        where: { id: existingAttempt.id },
        data: {
          score: overallScore,
          passed: true,
          userAnswer: dto.writtenText ?? null,
          meta: report as unknown as Prisma.InputJsonValue,
        },
      });
    } else {
      await this.prisma.userPracticeAttempt.create({
        data: {
          userId,
          type: PLACEMENT_TYPE_ATTEMPT,
          targetId: '4-skill-v1',
          score: overallScore,
          passed: true,
          userAnswer: dto.writtenText ?? null,
          meta: report as unknown as Prisma.InputJsonValue,
        },
      });
    }

    this.cache?.invalidatePrefix(`auth:user:${userId}`);
    this.cache?.invalidatePrefix(`progress:summary:${userId}`);
    this.cache?.invalidatePrefix(`ai:userctx:${userId}`);

    return report;
  }
}
