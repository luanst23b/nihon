import { JlptLevel } from '@prisma/client';
import { toRomaji } from 'wanakana';
import type { PrismaService } from '../../prisma/prisma.service';

export interface PronunciationCheck {
  aspect: string;
  ok: boolean;
  tip: string;
}

export interface PronunciationFeedback {
  overallScore: number;
  summaryVi: string;
  checks: PronunciationCheck[];
}

export interface WeaknessItem {
  kind: 'vocab' | 'grammar';
  title: string;
  subtitle: string;
  detail: string;
  reason: string;
  score: number;
  level: string;
  lessonSlug?: string | null;
}

export interface LearnerActivityStats {
  gamesPlayed: number;
  avgGameAccuracy: number;
  avgReactionMs: number | null;
  recommendedDifficulty: 'easy' | 'medium' | 'hard';
}

export interface LearnerWeaknessSummary {
  targetLevel: JlptLevel;
  weakVocabCount: number;
  weakTestQuestionsCount: number;
  topWeaknesses: WeaknessItem[];
  weakPatterns: string[];
  focusAdviceVi: string;
  activityStats?: LearnerActivityStats;
}

export interface RemedialDrillItem {
  id: string;
  source: 'srs' | 'quiz' | 'grammar';
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  hint?: string;
}

export interface RemedialDrillResponse {
  title: string;
  targetLevel: JlptLevel;
  focusSummaryVi: string;
  items: RemedialDrillItem[];
}

export interface AiListeningLine {
  speaker: string;
  gender: 'female' | 'male';
  jp: string;
  romaji: string;
  vi: string;
}

export interface AiListeningQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface AiListeningExercise {
  id: string;
  title: string;
  level: JlptLevel;
  topic: string;
  speakers: string[];
  dialogue: AiListeningLine[];
  usedVocab: { word: string; reading: string; meaningVi: string }[];
  questions: AiListeningQuestion[];
  provider: string;
}

const SHORT_VOWEL_TRAPS: { wrong: RegExp; tipVi: string; tipJa: string }[] = [
  {
    wrong: /ありかとう|ありがとう(?!ございます)/,
    tipVi:
      'Lưu ý kéo dài trường âm cuối 「とう (tou)」 và gắn kính ngữ phù hợp ngữ cảnh.',
    tipJa:
      '語尾の「とう」を長音で伸ばし、場面に合わせて「ありがとうございます」にしましょう。',
  },
  {
    wrong: /こひ|らめん|びる/,
    tipVi:
      'Chú ý ký hiệu trường âm 「ー」 (VD: コーヒー, ラーメン, ビール) — thiếu trường âm dễ đổi nghĩa từ.',
    tipJa:
      '長音記号「ー」（コーヒー、ラーメン、ビールなど）を短く発音しないよう意識しましょう。',
  },
  {
    wrong: /おばさん/,
    tipVi: 'Phân biệt âm ngắn おばさん (cô/bác) và trường âm おばあさん (bà).',
    tipJa: '「おばさん」と長音の「おばあさん」の長さの違いに気をつけましょう。',
  },
  {
    wrong: /おじさん/,
    tipVi: 'Phân biệt âm ngắn おじさん (chú) và trường âm おじいさん (ông).',
    tipJa:
      '「おじさん」と長音の「おじいさん」の長さの違いをはっきり区別しましょう。',
  },
];

export interface MoraAlignmentReport {
  moraAccuracy: number; // 0..100
  spokenMorae: string[];
  targetMorae: string[];
  missingLongVowels: boolean;
  missingSokuon: boolean;
  mismatchedParticles: string[];
  tipVi: string;
}

/**
 * Splits a Japanese string into Kana Mora units (attaching small ゃゅょぁぃぅぇぉ
 * to the preceding syllable while keeping っ, ん, and ー as full independent morae).
 */
export function splitJapaneseMorae(input: string): string[] {
  const clean = input
    .normalize('NFKC')
    .replace(/[\s\u3000、。,.!?！？「」『』（）()・]+/g, '');
  // Fold Katakana (except prolonged mark ー) to Hiragana for phonetic mora comparison
  let hira = '';
  for (let i = 0; i < clean.length; i += 1) {
    const code = clean.charCodeAt(i);
    if (code >= 0x30a1 && code <= 0x30f6) {
      hira += String.fromCharCode(code - 0x60);
    } else {
      hira += clean[i];
    }
  }
  const morae: string[] = [];
  const smallYoon = new Set('ゃゅょぁぃぅぇぉゎ'.split(''));
  for (const ch of hira) {
    if (smallYoon.has(ch) && morae.length > 0) {
      morae[morae.length - 1] += ch;
    } else if (/[\u3041-\u3096ー\u4e00-\u9faf]/.test(ch)) {
      morae.push(ch);
    }
  }
  return morae;
}

/**
 * Dynamic Programming Wagner-Fischer Mora Alignment between learner transcript and target Japanese.
 */
export function computeJapaneseMoraAlignment(
  spokenJa: string,
  targetJa: string,
): MoraAlignmentReport {
  const spokenMorae = splitJapaneseMorae(spokenJa);
  const targetMorae = splitJapaneseMorae(targetJa);
  if (spokenMorae.length === 0 || targetMorae.length === 0) {
    return {
      moraAccuracy: 0,
      spokenMorae,
      targetMorae,
      missingLongVowels: false,
      missingSokuon: false,
      mismatchedParticles: [],
      tipVi: '',
    };
  }

  const m = spokenMorae.length;
  const n = targetMorae.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    new Array<number>(n + 1).fill(0),
  );
  for (let i = 0; i <= m; i += 1) dp[i][0] = i;
  for (let j = 0; j <= n; j += 1) dp[0][j] = j;

  for (let i = 1; i <= m; i += 1) {
    for (let j = 1; j <= n; j += 1) {
      const cost = spokenMorae[i - 1] === targetMorae[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost,
      );
    }
  }

  const editDist = dp[m][n];
  const moraAccuracy = Math.max(
    0,
    Math.min(100, Math.round((1 - editDist / Math.max(m, n)) * 100)),
  );

  const spokenJoined = spokenMorae.join('');
  const targetJoined = targetMorae.join('');
  const longVowelRe =
    /ー|[あかさたなはまやらわがざだばぱゃぁ]あ|[いきしちにひみりぎじぢびぴぃ]い|[うくすつぬふむゆるぐずづぶぷゅぅ]う|[えけせてねへめれげぜでべぺぇ][えい]|[おこそとのほもよろをごぞどぼぽょぉ][おう]/g;
  const targetLongCount = (targetJoined.match(longVowelRe) ?? []).length;
  const spokenLongCount = (spokenJoined.match(longVowelRe) ?? []).length;
  const missingLongVowels = targetLongCount > spokenLongCount;

  const targetSokuon = (targetJoined.match(/っ/g) ?? []).length;
  const spokenSokuon = (spokenJoined.match(/っ/g) ?? []).length;
  const missingSokuon = targetSokuon > spokenSokuon;

  const keyParticles = ['は', 'が', 'を', 'に', 'で', 'へ', 'から', 'まで'];
  const mismatchedParticles = keyParticles.filter(
    (p) => targetJoined.includes(p) && !spokenJoined.includes(p),
  );

  const tips: string[] = [];
  if (missingLongVowels) tips.push('thiếu kéo dài trường âm 2 nhịp');
  if (missingSokuon) tips.push('nuốt mất nhịp nín hơi ở âm ngắt 「っ」');
  if (mismatchedParticles.length > 0) {
    tips.push(`rớt trợ từ ${mismatchedParticles.slice(0, 2).join(', ')}`);
  }

  return {
    moraAccuracy,
    spokenMorae,
    targetMorae,
    missingLongVowels,
    missingSokuon,
    mismatchedParticles,
    tipVi:
      tips.length > 0
        ? `Phân tích từng phách (Mora) khớp ${moraAccuracy}%: phát hiện ${tips.join('; ')}.`
        : moraAccuracy >= 88
          ? `Khớp nhịp Mora ${moraAccuracy}% — phát âm rõ từng phách như người bản xứ!`
          : `Khớp nhịp Mora ${moraAccuracy}% — đọc chậm đều từng phách là tròn tiếng ngay.`,
  };
}

export function analyzeJapanesePronunciation(
  transcript: string | undefined,
  scenarioLevel: string,
  llmFeedback?: Partial<PronunciationFeedback> | null,
  japaneseOnly = false,
): PronunciationFeedback | undefined {
  if (!transcript || !transcript.trim()) return undefined;

  if (
    llmFeedback &&
    typeof llmFeedback.overallScore === 'number' &&
    typeof llmFeedback.summaryVi === 'string' &&
    Array.isArray(llmFeedback.checks) &&
    llmFeedback.checks.length > 0
  ) {
    return {
      overallScore: Math.max(
        40,
        Math.min(100, Math.round(llmFeedback.overallScore)),
      ),
      summaryVi: llmFeedback.summaryVi.trim(),
      checks: llmFeedback.checks.slice(0, 4).map((c) => ({
        aspect: String(c.aspect || (japaneseOnly ? '発音チェック' : 'Phát âm')),
        ok: Boolean(c.ok),
        tip: String(c.tip || ''),
      })),
    };
  }

  const text = transcript.trim();
  const hasJapanese = /[\u3040-\u30ff\u4e00-\u9faf]/.test(text);
  if (!hasJapanese) {
    return japaneseOnly
      ? {
          overallScore: 68,
          summaryVi:
            'このモードは日本語100%です。下のフレーズ例を参考に、ぜひ日本語で話してみてください！',
          checks: [
            {
              aspect: '日本語での発話',
              ok: false,
              tip: '下の候補から1つ選ぶか、簡単な日本語で声に出してみましょう。',
            },
          ],
        }
      : {
          overallScore: 68,
          summaryVi:
            'Bạn vừa nói bằng tiếng Việt hoặc trộn từ khóa — hãy thử nhắc lại nguyên câu tiếng Nhật theo gợi ý để Sensei chấm phát âm Mora nhé.',
          checks: [
            {
              aspect: 'Phản xạ tiếng Nhật',
              ok: false,
              tip: 'Bấm 1 câu gợi ý hoặc đọc to câu tiếng Nhật chậm rãi từng âm tiết.',
            },
          ],
        };
  }

  const checks: PronunciationCheck[] = [];
  let score = 82;

  const hasLongVowel = /[ー]|おう|えい|ああ|いい|うう/.test(text);
  const trap = SHORT_VOWEL_TRAPS.find((t) => t.wrong.test(text));
  if (trap) {
    score -= 6;
    checks.push({
      aspect: japaneseOnly ? '長音（ちょうおん）' : 'Trường âm (長音)',
      ok: false,
      tip: japaneseOnly ? trap.tipJa : trap.tipVi,
    });
  } else {
    checks.push({
      aspect: japaneseOnly ? '長音（ちょうおん）' : 'Trường âm (長音)',
      ok: true,
      tip: japaneseOnly
        ? hasLongVowel
          ? '「ー・おう・えい」の2拍分をしっかり保てていて自然です。'
          : '母音の長さが安定しています。1拍ずつ丁寧に発音できていますね。'
        : hasLongVowel
          ? 'Giữ đủ 2 nhịp ở âm kéo dài (ー / おう / えい) giúp người Nhật nghe chuẩn tự nhiên.'
          : 'Tốc độ nhả nguyên âm ổn định, nhớ giữ đều độ dài từng âm tiết (mora).',
    });
  }

  const hasSokuon = /[っッ]/.test(text);
  checks.push({
    aspect: japaneseOnly ? '促音「っ」のリズム' : 'Âm ngắt (促音 っ)',
    ok: true,
    tip: japaneseOnly
      ? hasSokuon
        ? '「っ」の小さな休止を1拍ぶん入れると、よりネイティブらしく聞こえます。'
        : '短い文で聞き取りやすいです。「っ」が出る単語では1拍ためて発音しましょう。'
      : hasSokuon
        ? 'Có âm ngắt っ trong câu: hãy nín hơi dứt khoát 1 nhịp trước khi bật âm kế tiếp (kiểu "ki-t-te", "cho-t-to").'
        : 'Câu ngắn gọn chưa có âm ngắt っ; khi gặp từ có っ hãy dừng đúng 1 nhịp.',
  });

  const hasDakutenOrN =
    /[がぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽんン]/.test(text);
  checks.push({
    aspect: japaneseOnly ? '濁音・撥音「ん」' : 'Âm đục & Âm mũi (ん)',
    ok: true,
    tip: japaneseOnly
      ? hasDakutenOrN
        ? '濁音（が・ざ・だ・ば）と「ん」を1拍しっかり響かせる意識が大切です。'
        : 'あ・い・う・え・おの口の形がはっきりしていて明瞭です。'
      : hasDakutenOrN
        ? 'Chú ý bật rõ âm đục (が/ざ/だ/ば) và khép âm mũi 「ん」 đủ 1 phách, tránh nuốt âm.'
        : 'Khẩu hình mở vừa phải, phát âm các nguyên âm a-i-u-e-o gọn tiếng.',
  });

  const isPoliteOrKeigo =
    /です|ます|ました|ません|ございます|お願い|よろしく|失礼|いたし/.test(text);
  const needsPolite =
    scenarioLevel === 'N3' ||
    scenarioLevel === 'N2' ||
    scenarioLevel === 'N1' ||
    text.length >= 12;
  if (needsPolite && !isPoliteOrKeigo) {
    score -= 5;
    checks.push({
      aspect: japaneseOnly ? 'イントネーション・敬語' : 'Ngữ điệu & Lịch sự',
      ok: false,
      tip: japaneseOnly
        ? '場面に合わせて文末を「〜です・〜ます」や丁寧な表現にすると、さらに自然になります。'
        : 'Ngữ cảnh công sở/trang trọng nên dùng đuôi です・ます hoặc kính ngữ nhẹ để tự nhiên hơn.',
    });
  } else {
    score = Math.min(96, score + 6);
    checks.push({
      aspect: japaneseOnly ? 'イントネーション・文体' : 'Ngữ điệu & Ngữ cảnh',
      ok: true,
      tip: japaneseOnly
        ? '場面にふさわしい丁寧さです。文末の抑揚も自然につながっています。'
        : 'Văn phong phù hợp bối cảnh, xuống nhẹ cao độ ở cuối câu khẳng định hoặc lên nhẹ khi hỏi 「〜か？」.',
    });
  }

  return {
    overallScore: score,
    summaryVi: japaneseOnly
      ? score >= 85
        ? 'モーラのリズムと文体がとても自然です！この調子で会話を続けましょう。'
        : '意図はしっかり伝わっています！長音や語尾の丁寧さに少し意識を向けてみましょう。'
      : score >= 85
        ? 'Phát âm rõ nhịp Mora và cấu trúc câu tự nhiên! Hãy giữ nhịp đều ở trường âm và âm cuối nhé.'
        : 'Câu nói truyền đạt được ý tốt; chú ý giữ nhịp trường âm/kính ngữ theo gợi ý chi tiết bên dưới.',
    checks,
  };
}

export async function computeUserWeaknesses(
  prisma: PrismaService | undefined,
  userId: string | undefined,
): Promise<LearnerWeaknessSummary> {
  let targetLevel: JlptLevel = JlptLevel.N5;
  if (!userId || !prisma?.user?.findUnique) {
    return {
      targetLevel,
      weakVocabCount: 0,
      weakTestQuestionsCount: 0,
      topWeaknesses: [],
      weakPatterns: [],
      focusAdviceVi:
        'Đăng nhập và làm một bài Flashcard SRS hoặc Quiz để Haru Sensei phân tích điểm yếu cá nhân của bạn nhé!',
    };
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { jlptLevel: true },
    });
    if (user?.jlptLevel) targetLevel = user.jlptLevel;
  } catch {
    // ignore minimal test mocks
  }

  const items: WeaknessItem[] = [];
  let weakVocabCount = 0;

  if (prisma.srsCard?.findMany) {
    try {
      const cards = await prisma.srsCard.findMany({
        where: {
          userId,
          OR: [
            { lapses: { gt: 0 } },
            { difficulty: { gte: 6.2 } },
            { ease: { lt: 2.35 } },
          ],
        },
        orderBy: [{ lapses: 'desc' }, { difficulty: 'desc' }, { ease: 'asc' }],
        take: 12,
        include: {
          vocabulary: {
            include: {
              lesson: { select: { slug: true, order: true, title: true } },
            },
          },
        },
      });
      weakVocabCount = cards.length;
      for (const c of cards) {
        if (!c.vocabulary) continue;
        const score = Math.round(c.lapses * 25 + (c.difficulty ?? 5) * 6);
        items.push({
          kind: 'vocab',
          title: `${c.vocabulary.word} (${c.vocabulary.reading})`,
          subtitle: c.vocabulary.meaningVi,
          detail:
            c.vocabulary.exampleJp && c.vocabulary.exampleVi
              ? `${c.vocabulary.exampleJp} — ${c.vocabulary.exampleVi}`
              : c.vocabulary.romaji || c.vocabulary.meaningVi,
          reason:
            c.lapses > 0
              ? `Quên ${c.lapses} lần trong SRS (Độ khó FSRS ${Number(c.difficulty ?? 5).toFixed(1)}/10)`
              : `Độ khó ghi nhớ cao (${Number(c.difficulty ?? 5).toFixed(1)}/10)`,
          score,
          level: c.vocabulary.level,
          lessonSlug: c.vocabulary.lesson?.slug ?? null,
        });
      }
    } catch {
      // Safe guard if mock does not implement srsCard.findMany
    }
  }

  let weakTestQuestionsCount = 0;
  const wrongCounts = new Map<
    string,
    {
      prompt: string;
      answer: string;
      explanation: string;
      level: string;
      count: number;
    }
  >();

  if (prisma.testAttempt?.findMany) {
    try {
      const attempts = await prisma.testAttempt.findMany({
        where: { userId },
        orderBy: { finishedAt: 'desc' },
        take: 8,
        include: {
          test: {
            select: {
              level: true,
              title: true,
              questions: {
                select: {
                  id: true,
                  prompt: true,
                  correctAnswer: true,
                  explanation: true,
                },
              },
            },
          },
        },
      });

      for (const att of attempts) {
        const answers = Array.isArray(att.answers)
          ? (att.answers as {
              questionId?: string;
              isCorrect?: boolean;
              selected?: string;
            }[])
          : [];
        const qMap = new Map((att.test?.questions ?? []).map((q) => [q.id, q]));
        for (const ans of answers) {
          if (ans.isCorrect === false && ans.questionId) {
            const q = qMap.get(ans.questionId);
            if (!q) continue;
            weakTestQuestionsCount++;
            const existing = wrongCounts.get(q.id);
            if (existing) {
              existing.count += 1;
            } else {
              wrongCounts.set(q.id, {
                prompt: q.prompt,
                answer: q.correctAnswer,
                explanation:
                  q.explanation || `Đáp án đúng là 「${q.correctAnswer}」.`,
                level: att.test?.level ?? targetLevel,
                count: 1,
              });
            }
          }
        }
      }
    } catch {
      // ignore if mock omits testAttempt
    }
  }

  for (const w of wrongCounts.values()) {
    items.push({
      kind: 'grammar',
      title: `Đáp án đúng: ${w.answer}`,
      subtitle: w.prompt.slice(0, 120),
      detail: w.explanation,
      reason: `Làm sai ${w.count} lần trong đề kiểm tra ${w.level}`,
      score: 40 + w.count * 20,
      level: w.level,
      lessonSlug: null,
    });
  }

  let gamesPlayed = 0;
  let scoreSum = 0;
  let reactionSum = 0;
  let reactionCount = 0;
  const gameWeakMap = new Map<string, { count: number; level: string }>();

  if (prisma.userPracticeAttempt?.findMany) {
    try {
      const practices = await prisma.userPracticeAttempt.findMany({
        where: {
          userId,
          type: {
            in: [
              'GAME_OMIKUJI',
              'GAME_BACCARAT',
              'GAME_CHOHAN',
              'GAME_LANTERN',
              'GAME_TOWER',
              'GAME_GATE',
              'VOCAB_CHECKPOINT',
            ],
          },
        },
        orderBy: { createdAt: 'desc' },
        take: 20,
        select: { type: true, score: true, meta: true },
      });

      gamesPlayed = practices.length;
      for (const pr of practices) {
        scoreSum += pr.score;
        const meta =
          pr.meta && typeof pr.meta === 'object'
            ? (pr.meta as {
                level?: string;
                avgResponseMs?: unknown;
                weakItems?: unknown;
              })
            : {};
        const ms = Number(meta.avgResponseMs);
        if (Number.isFinite(ms) && ms > 0) {
          reactionSum += ms;
          reactionCount += 1;
        }
        const weakList = Array.isArray(meta.weakItems) ? meta.weakItems : [];
        for (const rawItem of weakList) {
          const label = String(rawItem ?? '').trim();
          if (!label) continue;
          const prev = gameWeakMap.get(label);
          if (prev) {
            prev.count += 1;
          } else {
            gameWeakMap.set(label, {
              count: 1,
              level: String(meta.level ?? targetLevel),
            });
          }
        }
      }
    } catch {
      // Safe guard if mock does not implement userPracticeAttempt
    }
  }

  for (const [label, info] of gameWeakMap.entries()) {
    items.push({
      kind: 'vocab',
      title: label.slice(0, 64),
      subtitle: 'Hay nhầm trong Mini-game / Kiểm tra từ vựng',
      detail: `Cần lặp lại từ/mẫu câu "${label}" trong phiên luyện tập kế tiếp.`,
      reason: `Nhầm ${info.count} lượt ở hoạt động thực hành (${info.level})`,
      score: 36 + info.count * 18,
      level: info.level,
      lessonSlug: null,
    });
  }

  const avgGameAccuracy =
    gamesPlayed > 0 ? Math.round(scoreSum / gamesPlayed) : 0;
  const avgReactionMs =
    reactionCount > 0 ? Math.round(reactionSum / reactionCount) : null;
  const recommendedDifficulty: 'easy' | 'medium' | 'hard' =
    gamesPlayed === 0
      ? 'easy'
      : avgGameAccuracy >= 85 && (avgReactionMs ?? 4000) <= 4000
        ? 'hard'
        : avgGameAccuracy >= 62
          ? 'medium'
          : 'easy';

  items.sort((a, b) => b.score - a.score);
  const topWeaknesses = items.slice(0, 8);
  const weakPatterns = topWeaknesses
    .slice(0, 5)
    .map((w) =>
      w.kind === 'vocab' ? w.title : w.title.replace('Đáp án đúng: ', ''),
    );

  const focusAdviceVi =
    topWeaknesses.length === 0
      ? `Tiến độ ${targetLevel} của bạn đang rất ổn! Chưa phát hiện lỗi lặp lại nhiều — hãy thử thi thích ứng JLPT ${targetLevel} hoặc luyện hội thoại để kiểm tra phản xạ.`
      : `Sensei phát hiện ${weakVocabCount} từ hay quên trong SRS, ${weakTestQuestionsCount} câu test sai và ${gameWeakMap.size} điểm yếu trong Mini-game. Hãy mở Luyện tập vá lỗ hổng hoặc Gia sư AI để xử lý dứt điểm nhé!`;

  return {
    targetLevel,
    weakVocabCount,
    weakTestQuestionsCount,
    topWeaknesses,
    weakPatterns,
    focusAdviceVi,
    activityStats: {
      gamesPlayed,
      avgGameAccuracy,
      avgReactionMs,
      recommendedDifficulty,
    },
  };
}

export function formatWeaknessContextNote(
  summary: LearnerWeaknessSummary,
): string {
  const parts: string[] = [];
  if (summary.topWeaknesses.length > 0) {
    const labels = summary.topWeaknesses
      .slice(0, 4)
      .map((w) => `${w.title} (${w.reason})`)
      .join('; ');
    parts.push(`Điểm yếu thực tế cần lồng ghép ôn cho học viên: ${labels}.`);
  }
  if (summary.activityStats && summary.activityStats.gamesPlayed > 0) {
    const diffLabel =
      summary.activityStats.recommendedDifficulty === 'hard'
        ? 'Khó'
        : summary.activityStats.recommendedDifficulty === 'medium'
          ? 'Bình thường'
          : 'Dễ';
    parts.push(
      `Thống kê hoạt động gần đây: ${summary.activityStats.gamesPlayed} lượt mini-game/kiểm tra (độ chính xác ${summary.activityStats.avgGameAccuracy}%${summary.activityStats.avgReactionMs ? `, tốc độ TB ${Math.round(summary.activityStats.avgReactionMs / 100) / 10}s` : ''}) → gợi ý mức thử thách ${diffLabel}.`,
    );
  }
  return parts.join(' ');
}

function rotateUniqueOptions(correct: string, distractors: string[]): string[] {
  const pool = [correct, ...distractors]
    .map((s) => s.trim())
    .filter((v, idx, arr) => Boolean(v) && arr.indexOf(v) === idx)
    .slice(0, 4);
  while (pool.length < 4) {
    pool.push(`Phương án khác #${pool.length + 1}`);
  }
  const shift = correct.length % pool.length;
  return [...pool.slice(shift), ...pool.slice(0, shift)];
}

export async function generateSenseiRemedialDrill(
  prisma: PrismaService,
  userId: string,
  levelOverride?: JlptLevel,
  focusTopic?: string,
): Promise<RemedialDrillResponse> {
  const summary = await computeUserWeaknesses(prisma, userId);
  const targetLevel = levelOverride ?? summary.targetLevel;
  const items: RemedialDrillItem[] = [];

  // 1) Convert wrong test questions first
  if (prisma.testAttempt?.findMany) {
    try {
      const attempts = await prisma.testAttempt.findMany({
        where: { userId },
        orderBy: { finishedAt: 'desc' },
        take: 6,
        include: {
          test: {
            select: {
              questions: {
                select: {
                  id: true,
                  prompt: true,
                  options: true,
                  correctAnswer: true,
                  explanation: true,
                },
              },
            },
          },
        },
      });
      const seenQ = new Set<string>();
      for (const att of attempts) {
        const qMap = new Map((att.test?.questions ?? []).map((q) => [q.id, q]));
        const answers = Array.isArray(att.answers)
          ? (att.answers as { questionId?: string; isCorrect?: boolean }[])
          : [];
        for (const ans of answers) {
          if (
            ans.isCorrect === false &&
            ans.questionId &&
            !seenQ.has(ans.questionId)
          ) {
            const q = qMap.get(ans.questionId);
            if (!q) continue;
            seenQ.add(q.id);
            const opts = Array.isArray(q.options)
              ? (q.options as string[])
              : [];
            if (opts.includes(q.correctAnswer)) {
              items.push({
                id: `rem-q-${q.id}`,
                source: 'quiz',
                prompt: q.prompt,
                options: opts,
                correctAnswer: q.correctAnswer,
                explanation:
                  q.explanation ||
                  `Ôn lại: đáp án chuẩn là 「${q.correctAnswer}」.`,
                hint: 'Câu này bạn từng chọn nhầm trong bài kiểm tra trước.',
              });
            }
          }
          if (items.length >= 3) break;
        }
        if (items.length >= 3) break;
      }
    } catch {
      // ignore
    }
  }

  // 2) Turn weak SRS vocabulary + level vocabulary into recall MCQs
  const vocabPool = prisma.vocabulary?.findMany
    ? await prisma.vocabulary.findMany({
        where: focusTopic
          ? {
              level: targetLevel,
              OR: [
                { word: { contains: focusTopic, mode: 'insensitive' } },
                { meaningVi: { contains: focusTopic, mode: 'insensitive' } },
              ],
            }
          : { level: targetLevel },
        take: 24,
        orderBy: [{ orderIndex: 'asc' }, { createdAt: 'asc' }],
      })
    : [];

  const weakSrsVocab = summary.topWeaknesses.filter((w) => w.kind === 'vocab');
  for (const w of weakSrsVocab) {
    if (items.length >= 6) break;
    const distractors = vocabPool
      .map((v) => v.meaningVi)
      .filter((m) => m && m !== w.subtitle);
    items.push({
      id: `rem-srs-${items.length + 1}`,
      source: 'srs',
      prompt: `Từ vựng hay quên: "${w.title}" có nghĩa tiếng Việt là gì?`,
      options: rotateUniqueOptions(w.subtitle, distractors),
      correctAnswer: w.subtitle,
      explanation: `${w.title}: "${w.subtitle}". (${w.detail})`,
      hint: w.reason,
    });
  }

  // 3) Pad with curated grammar/vocab drills for targetLevel up to 5 items
  if (items.length < 5 && vocabPool.length >= 4) {
    for (let i = 0; i < vocabPool.length && items.length < 5; i++) {
      const target = vocabPool[i];
      const distractors = vocabPool
        .filter((v) => v.id !== target.id)
        .map((v) => v.meaningVi);
      items.push({
        id: `rem-voc-${target.id}`,
        source: 'srs',
        prompt: `Chọn nghĩa đúng của từ「${target.word}」(${target.reading}):`,
        options: rotateUniqueOptions(target.meaningVi, distractors),
        correctAnswer: target.meaningVi,
        explanation: `${target.word} (${target.reading}) = ${target.meaningVi}${target.exampleJp ? `. VD: ${target.exampleJp}` : ''}`,
      });
    }
  }

  return {
    title: focusTopic
      ? `Bài tập vá lỗ hổng "${focusTopic}" (${targetLevel})`
      : `Bài tập vá lỗ hổng cá nhân hóa (${targetLevel})`,
    targetLevel,
    focusSummaryVi: summary.focusAdviceVi,
    items,
  };
}

export async function gatherListeningSourceMaterial(
  prisma: PrismaService,
  level: JlptLevel,
  topic: string | undefined,
  userId: string | undefined,
  includeWeakWords: boolean,
) {
  const weakVocab: { word: string; reading: string; meaningVi: string }[] = [];
  if (includeWeakWords && userId && prisma.srsCard?.findMany) {
    try {
      const weakCards = await prisma.srsCard.findMany({
        where: { userId, vocabulary: { level } },
        orderBy: [{ lapses: 'desc' }, { difficulty: 'desc' }],
        take: 4,
        include: { vocabulary: true },
      });
      for (const c of weakCards) {
        if (c.vocabulary) {
          weakVocab.push({
            word: c.vocabulary.word,
            reading: c.vocabulary.reading,
            meaningVi: c.vocabulary.meaningVi,
          });
        }
      }
    } catch {
      // ignore
    }
  }

  const topicClean = topic?.trim();
  const dbVocab = prisma.vocabulary?.findMany
    ? await prisma.vocabulary.findMany({
        where: topicClean
          ? {
              level,
              OR: [
                { meaningVi: { contains: topicClean, mode: 'insensitive' } },
                { word: { contains: topicClean, mode: 'insensitive' } },
              ],
            }
          : { level },
        take: 8,
        orderBy: [{ orderIndex: 'asc' }, { createdAt: 'asc' }],
      })
    : [];

  const mergedVocabMap = new Map<
    string,
    { word: string; reading: string; meaningVi: string }
  >();
  for (const v of [...weakVocab, ...dbVocab]) {
    if (!mergedVocabMap.has(v.word)) {
      mergedVocabMap.set(v.word, {
        word: v.word,
        reading: v.reading,
        meaningVi: v.meaningVi,
      });
    }
  }
  const usedVocab = Array.from(mergedVocabMap.values()).slice(0, 6);

  const dbGrammar = prisma.grammar?.findMany
    ? await prisma.grammar.findMany({
        where: { level },
        take: 3,
        orderBy: [{ difficulty: 'asc' }, { orderIndex: 'asc' }, { id: 'asc' }],
        select: { pattern: true, meaningVi: true },
      })
    : [];

  return { usedVocab, dbGrammar };
}

export function buildFallbackListeningExercise(
  level: JlptLevel,
  topic: string,
  usedVocab: { word: string; reading: string; meaningVi: string }[],
  grammarPatterns: { pattern: string; meaningVi: string }[],
): AiListeningExercise {
  const v0 = usedVocab[0] ?? {
    word: '日本語',
    reading: 'にほんご',
    meaningVi: 'tiếng Nhật',
  };
  const v1 = usedVocab[1] ?? {
    word: '勉強',
    reading: 'べんきょう',
    meaningVi: 'học tập',
  };
  const v2 = usedVocab[2] ?? {
    word: '練習',
    reading: 'れんしゅう',
    meaningVi: 'luyện tập',
  };
  const g0 = grammarPatterns[0]?.pattern ?? '〜ようにしています';

  const linesByLevel: Record<JlptLevel, AiListeningLine[]> = {
    N5: [
      {
        speaker: 'さくら',
        gender: 'female',
        jp: `こんにちは！今日は${v0.word}のクラスに行きますか？`,
        romaji: toRomaji(
          `こんにちは！今日は${v0.reading}のクラスに行きますか？`,
        ),
        vi: `Chào bạn! Hôm nay bạn có đi lớp về "${v0.meaningVi}" không?`,
      },
      {
        speaker: 'けんじ',
        gender: 'male',
        jp: `はい、午後２時からクラスがあります。一緒に${v1.word}しましょう！`,
        romaji: toRomaji(
          `はい、午後２時からクラスがあります。一緒に${v1.reading}しましょう！`,
        ),
        vi: `Có chứ, từ 2 giờ chiều có lớp đấy. Chúng ta cùng học về "${v1.meaningVi}" nhé!`,
      },
      {
        speaker: 'さくら',
        gender: 'female',
        jp: `いいですね！終わってから、駅前でコーヒーを飲みませんか。`,
        romaji: toRomaji(
          `いいですね！終わってから、駅前でコーヒーを飲みませんか。`,
        ),
        vi: `Hay quá! Sau khi tan học mình uống cà phê trước nhà ga không?`,
      },
      {
        speaker: 'けんじ',
        gender: 'male',
        jp: `ぜひ行きましょう！ノートも忘れないでくださいね。`,
        romaji: toRomaji(`ぜひ行きましょう！ノートも忘れないでくださいね。`),
        vi: `Nhất định đi thôi! Đừng quên mang theo vở ghi nhé.`,
      },
    ],
    N4: [
      {
        speaker: 'さくら',
        gender: 'female',
        jp: `来週のプロジェクトについて、${v0.word}の資料をもう確認しましたか？`,
        romaji: toRomaji(
          `来週のプロジェクトについて、${v0.reading}の資料をもう確認しましたか？`,
        ),
        vi: `Về dự án tuần tới, bạn đã kiểm tra tài liệu liên quan đến "${v0.meaningVi}" chưa?`,
      },
      {
        speaker: 'けんじ',
        gender: 'male',
        jp: `はい、さきほど見ました。ただ、${v1.word}の部分を少し直したほうがいいと思います。`,
        romaji: toRomaji(
          `はい、さきほど見ました。ただ、${v1.reading}の部分を少し直したほうがいいと思います。`,
        ),
        vi: `Rồi, tôi vừa xem xong. Tuy nhiên tôi nghĩ phần "${v1.meaningVi}" nên sửa lại một chút thì hơn.`,
      },
      {
        speaker: 'さくら',
        gender: 'female',
        jp: `そうですね。では今日の３時までに修正して、メールで送っておきますね。`,
        romaji: toRomaji(
          `そうですね。では今日の３時までに修正して、メールで送っておきますね。`,
        ),
        vi: `Đúng vậy. Thế để tôi sửa trước 3 giờ hôm nay rồi gửi sẵn qua email nhé.`,
      },
      {
        speaker: 'けんじ',
        gender: 'male',
        jp: `ありがとうございます！本当に助かります。`,
        romaji: toRomaji(`ありがとうございます！本当に助かります。`),
        vi: `Cảm ơn bạn nhiều! Thật sự giúp tôi rất nhiều đấy.`,
      },
    ],
    N3: [
      {
        speaker: '田中',
        gender: 'male',
        jp: `最近、${v0.word}について考える機会が増えましたよね。`,
        romaji: toRomaji(
          `最近、${v0.reading}について考える機会が増えましたよね。`,
        ),
        vi: `Gần đây cơ hội suy nghĩ về "${v0.meaningVi}" tăng lên nhiều quá nhỉ.`,
      },
      {
        speaker: '林',
        gender: 'female',
        jp: `ええ。特に${v1.word}を続けながら、${v2.word}とのバランスをとるのが大切です。`,
        romaji: toRomaji(
          `ええ。特に${v1.reading}を続けながら、${v2.reading}とのバランスをとるのが大切です。`,
        ),
        vi: `Đúng vậy. Đặc biệt việc vừa tiếp tục "${v1.meaningVi}" vừa giữ cân bằng với "${v2.meaningVi}" rất quan trọng.`,
      },
      {
        speaker: '田中',
        gender: 'male',
        jp: `僕も毎日少しずつメモをとって整理するようにしています。`,
        romaji: toRomaji(
          `僕も毎日少しずつメモをとって整理するようにしています。`,
        ),
        vi: `Tôi cũng cố gắng mỗi ngày ghi chú từng chút một và hệ thống lại (${g0}).`,
      },
      {
        speaker: '林',
        gender: 'female',
        jp: `素晴らしい習慣ですね。来月のミーティングでもその工夫を共有してください！`,
        romaji: toRomaji(
          `素晴らしい習慣ですね。来月のミーティングでもその工夫を共有してください！`,
        ),
        vi: `Thói quen tuyệt quá! Cuộc họp tháng sau bạn nhớ chia sẻ bí quyết đó nhé!`,
      },
    ],
    N2: [
      {
        speaker: '佐藤',
        gender: 'female',
        jp: `今期の目標達成に向けて、${v0.word}の体制を見直す必要があると感じています。`,
        romaji: toRomaji(
          `今期の目標達成に向けて、${v0.reading}の体制を見直す必要があると感じています。`,
        ),
        vi: `Hướng tới mục tiêu kỳ này, tôi thấy cần rà soát lại cơ chế "${v0.meaningVi}".`,
      },
      {
        speaker: '山本',
        gender: 'male',
        jp: `確かに効率が上がる一方で、${v1.word}への配慮も欠かすことはできませんね。`,
        romaji: toRomaji(
          `確かに効率が上がる一方で、${v1.reading}への配慮も欠かすことはできませんね。`,
        ),
        vi: `Đúng là hiệu suất tăng, nhưng mặt khác cũng không thể thiếu sự quan tâm tới "${v1.meaningVi}".`,
      },
      {
        speaker: '佐藤',
        gender: 'female',
        jp: `おっしゃる通りです。現場の声も踏まえたうえで、今週金曜日に最終案を出しましょう。`,
        romaji: toRomaji(
          `おっしゃる通りです。現場の声も踏まえたうえで、今週金曜日に最終案を出しましょう。`,
        ),
        vi: `Đúng như anh nói. Trên cơ sở lắng nghe ý kiến hiện trường, thứ Sáu tuần này chúng ta đưa bản chốt nhé.`,
      },
    ],
    N1: [
      {
        speaker: '高橋',
        gender: 'male',
        jp: `昨今の社会情勢を鑑みるに、${v0.word}をめぐる議論は避けて通れない課題と言えよう。`,
        romaji: toRomaji(
          `昨今の社会情勢を鑑みるに、${v0.reading}をめぐる議論は避けて通れない課題と言えよう。`,
        ),
        vi: `Xét theo tình hình xã hội gần đây, có thể nói thảo luận xoay quanh "${v0.meaningVi}" là bài toán tất yếu.`,
      },
      {
        speaker: '渡辺',
        gender: 'female',
        jp: `長期的な視点に立たずして、${v1.word}と持続可能性の両立は望むべくもないでしょう。`,
        romaji: toRomaji(
          `長期的な視点に立たずして、${v1.reading}と持続可能性の両立は望むべくもないでしょう。`,
        ),
        vi: `Nếu không đứng từ góc nhìn dài hạn, khó có thể mong dung hòa giữa "${v1.meaningVi}" và tính bền vững.`,
      },
      {
        speaker: '高橋',
        gender: 'male',
        jp: `だからこそ、明日の検討会ではデータに基づいて本質的な方針を固めるべきですね。`,
        romaji: toRomaji(
          `だからこそ、明日の検討会ではデータに基づいて本質的な方針を固めるべきですね。`,
        ),
        vi: `Chính vì vậy, tại buổi thẩm định ngày mai cần dựa trên số liệu để chốt định hướng cốt lõi.`,
      },
    ],
  };

  const dialogue = linesByLevel[level];
  const speakers = Array.from(new Set(dialogue.map((d) => d.speaker)));
  const q1Ans = `「${v0.word}（${v0.reading}）」について話すこと`;
  const q2Ans =
    level === 'N5'
      ? '午後２時からクラスを受け、その後コーヒーを飲むこと'
      : level === 'N4'
        ? `今日の３時までに${v1.word}を修正してメールで送ること`
        : level === 'N3'
          ? '毎日少しずつメモをとって整理すること'
          : level === 'N2'
            ? '現場の声も踏まえて、今週金曜日に最終案を出すこと'
            : '明日の検討会でデータに基づいて本質的な方針を固めること';

  const q3Ans =
    level === 'N5'
      ? 'ノートを忘れないようにすること'
      : level === 'N4'
        ? `${v1.word}の部分を少し直すこと`
        : level === 'N3'
          ? `${v1.word}と${v2.word}のバランスをとること`
          : level === 'N2'
            ? `効率と${v1.word}への配慮を両立させること`
            : `${v1.word}と持続可能性を長期的な視点で考えること`;

  const questions: AiListeningQuestion[] = [
    {
      id: 'q1',
      prompt: `会話の最初に話題になっているテーマは何ですか。`,
      options: rotateUniqueOptions(q1Ans, [
        '大阪行きの新幹線チケットの予約',
        'アパートの賃貸契約を更新する手続き',
        '会社の夏休みの旅行スケジュール',
      ]),
      correctAnswer: q1Ans,
      explanation: `最初のセリフで「${v0.word}」を中心に話題が始まっています。`,
    },
    {
      id: 'q2',
      prompt: `会話の内容によると、二人はこれからどのように行動する予定ですか。`,
      options: rotateUniqueOptions(q2Ans, [
        '来月末まで計画をすべて延期すること',
        '今回の予定をすべて中止して休むこと',
        '何も変更せずそのまま様子を見ること',
      ]),
      correctAnswer: q2Ans,
      explanation: `会話の中盤〜後半の具体的な時間や約束の部分を聞き取ると「${q2Ans}」と分かります。`,
    },
    {
      id: 'q3',
      prompt: `会話の中で、話者が大切だ（気をつけるべきだ）と述べている点はどれですか。`,
      options: rotateUniqueOptions(q3Ans, [
        '突然の停電への対応を優先すること',
        '３階の会議室の鍵をすぐ返すこと',
        '空港でお土産を多めに買うこと',
      ]),
      correctAnswer: q3Ans,
      explanation: `「${q3Ans}」が会話全体の重要なポイントです。`,
    },
  ];

  const cleanJaTopic =
    topic && /[\u3040-\u30ff\u4e00-\u9faf]/.test(topic)
      ? topic
      : `${v0.word}と${v1.word}`;

  return {
    id: `listen-${level}-${Date.now()}`,
    title: `JLPT ${level} 聴解演習：${cleanJaTopic}`,
    level,
    topic: cleanJaTopic,
    speakers,
    dialogue,
    usedVocab,
    questions,
    provider: 'haru-listening-engine',
  };
}
