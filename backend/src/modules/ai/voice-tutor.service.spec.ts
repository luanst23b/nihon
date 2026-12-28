import {
  BadRequestException,
  ForbiddenException,
  HttpException,
} from '@nestjs/common';
import { PlanTier, Role } from '@prisma/client';
import { AiQuotaService } from './ai-quota.service';
import {
  createEmptyVoiceSession,
  pushRecurringError,
  trimVoiceTurns,
  VoiceSessionService,
  voiceSessionKey,
} from './voice-session.service';
import {
  buildDefaultMissions,
  buildVoiceTurnContext,
  buildVoiceTutorSystemPrompt,
  clampLevelStep,
  cleanReplyJa,
  mergeMissions,
  smoothProficiencyScore,
  VOICE_TUTOR_MAX_AUDIO_BASE64,
  VoiceTutorService,
  voiceTutorTurnSchema,
} from './voice-tutor.service';

const freeUser = { id: 'u-free', plan: PlanTier.FREE, role: Role.STUDENT };
const proUser = { id: 'u-pro', plan: PlanTier.PRO, role: Role.STUDENT };

describe('Voice quota (AiQuotaService)', () => {
  const savedEnv = { ...process.env };
  afterEach(() => {
    process.env = { ...savedEnv };
  });

  it('defaults to 5 free / 60 pro voice turns', async () => {
    delete process.env.VOICE_DAILY_LIMIT_FREE;
    delete process.env.VOICE_DAILY_LIMIT_PRO;
    const quota = new AiQuotaService();
    expect((await quota.getVoiceStatus(freeUser)).limit).toBe(5);
    expect((await quota.getVoiceStatus(proUser)).limit).toBe(60);
  });

  it('only charges a voice turn on commit and blocks free users at the limit with 429', async () => {
    process.env.VOICE_DAILY_LIMIT_FREE = '2';
    const quota = new AiQuotaService();

    await quota.assertVoiceAvailable(freeUser);
    // assert không trừ lượt
    expect((await quota.getVoiceStatus(freeUser)).used).toBe(0);

    await quota.commitVoiceUse(freeUser);
    const second = await quota.commitVoiceUse(freeUser);
    expect(second).toMatchObject({ used: 2, remaining: 0, limit: 2 });

    try {
      await quota.assertVoiceAvailable(freeUser);
      throw new Error('expected 429');
    } catch (err) {
      expect(err).toBeInstanceOf(HttpException);
      expect((err as HttpException).getStatus()).toBe(429);
      expect((err as HttpException).getResponse()).toMatchObject({
        code: 'VOICE_DAILY_QUOTA_EXCEEDED',
        voiceQuota: { remaining: 0, upgradeSuggested: true },
      });
    }
  });

  it('trips the global voice circuit breaker', async () => {
    process.env.VOICE_GLOBAL_DAILY_LIMIT = '1';
    const quota = new AiQuotaService();
    await quota.commitVoiceUse(proUser);
    await expect(quota.assertVoiceAvailable(freeUser)).rejects.toMatchObject({
      response: { code: 'VOICE_GLOBAL_CIRCUIT_BREAKER' },
    });
  });
});

describe('VoiceSessionService', () => {
  it('stores and reloads sessions in RAM when Redis is offline, trimming to 10 turns', async () => {
    const svc = new VoiceSessionService();
    const session = createEmptyVoiceSession('sess-12345678', 'lesson-1');
    session.turns = Array.from({ length: 14 }, (_, i) => ({
      userText: `u${i}`,
      replyJa: `r${i}`,
      hadError: false,
    }));
    await svc.save('user-1', session);
    const loaded = await svc.load('user-1', 'sess-12345678');
    expect(loaded?.turns).toHaveLength(10);
    expect(loaded?.turns[0].userText).toBe('u4');
    expect(await svc.load('user-2', 'sess-12345678')).toBeNull();
  });

  it('uses the documented Redis key and 2h TTL when Redis is online', async () => {
    const set = jest.fn().mockResolvedValue(true);
    const redis = {
      isConnected: () => true,
      get: jest.fn().mockResolvedValue(null),
      set,
      del: jest.fn(),
    };
    const svc = new VoiceSessionService(redis as never);
    await svc.save('u1', createEmptyVoiceSession('abcdefgh1'));
    expect(set).toHaveBeenCalledWith(
      'voice_session:u1:abcdefgh1',
      expect.any(String),
      2 * 60 * 60 * 1000,
    );
    expect(voiceSessionKey('u1', 'abcdefgh1')).toBe(
      'voice_session:u1:abcdefgh1',
    );
  });

  it('keeps recurring errors unique and capped', () => {
    let errs: string[] = [];
    for (let i = 0; i < 12; i++) errs = pushRecurringError(errs, `e${i}`);
    errs = pushRecurringError(errs, 'e11');
    expect(errs).toHaveLength(8);
    expect(errs[errs.length - 1]).toBe('e11');
    expect(trimVoiceTurns([])).toEqual([]);
  });
});

describe('Voice tutor helpers', () => {
  it('moves the level at most one step per turn (N5→N1 order)', () => {
    expect(clampLevelStep('N5', 'N1')).toBe('N4');
    expect(clampLevelStep('N3', 'N5')).toBe('N4');
    expect(clampLevelStep('N3', 'N3')).toBe('N3');
  });

  it('smooths proficiency score within ±15 and clamps 0–100', () => {
    expect(smoothProficiencyScore(40, 90)).toBe(55);
    expect(smoothProficiencyScore(40, 0)).toBe(25);
    expect(smoothProficiencyScore(95, 300)).toBe(100);
    expect(smoothProficiencyScore(40, 'abc')).toBe(40);
  });

  it('cleans replyJa: no markdown/emoji/romaji brackets and at most 2 sentences', () => {
    const out = cleanReplyJa(
      '**こんにちは！**(konnichiwa) 😊 げんきですか。きょうは なにを しますか。もうひとつ。',
    );
    expect(out).toBe('こんにちは！げんきですか。');
    expect(out).not.toMatch(/[*(]/);
  });

  it('keeps completed missions completed when the model regresses', () => {
    const base = [
      { id: 1, titleVi: 'A', completed: true },
      { id: 2, titleVi: 'B', completed: false },
    ];
    const merged = mergeMissions(base, [
      { id: 1, titleVi: 'changed', completed: false },
      { id: 2, titleVi: 'B', completed: true },
    ]);
    expect(merged).toEqual([
      { id: 1, titleVi: 'A', completed: true },
      { id: 2, titleVi: 'B', completed: true },
    ]);
  });

  it('builds 3 missions and a context that lowers difficulty after 2 consecutive errors', () => {
    const ctx = {
      lessonTitle: 'Bài 01',
      courseLevel: 'N5' as const,
      vocab: [{ word: '先生', reading: 'せんせい', meaningVi: 'giáo viên' }],
      grammar: [{ pattern: 'N1 は N2 です', meaningVi: 'N1 là N2' }],
      dueWords: [{ word: '学生', reading: 'がくせい', meaningVi: 'sinh viên' }],
    };
    expect(buildDefaultMissions(ctx)).toHaveLength(3);

    const session = createEmptyVoiceSession('sess-12345678', undefined, 'N3');
    session.consecutiveErrors = 2;
    const text = buildVoiceTurnContext(ctx, session);
    expect(text).toContain('Cấp độ mục tiêu lượt này: N4');
    expect(text).toContain('hạ độ khó');
    expect(text).toContain('学生');
    expect(text).toContain('N1 は N2 です');
  });

  it('instructs Sensei correction.explanationVi to speak playfully ("láo láo") for Vietnamese TTS', () => {
    const prompt = buildVoiceTutorSystemPrompt();
    expect(prompt).toContain('láo láo');
    expect(prompt).toContain('explanationVi');
  });

  it('validates the turn payload (needs audio/text or startNew)', () => {
    expect(
      voiceTutorTurnSchema.safeParse({ sessionId: 'abcdefgh' }).success,
    ).toBe(false);
    expect(
      voiceTutorTurnSchema.safeParse({ sessionId: 'abcdefgh', startNew: true })
        .success,
    ).toBe(true);
    expect(
      voiceTutorTurnSchema.safeParse({ sessionId: '../x', userSpeech: 'hi' })
        .success,
    ).toBe(false);
  });
});

describe('VoiceTutorService.processTurn', () => {
  const savedEnv = { ...process.env };
  const savedFetch = global.fetch;
  afterEach(() => {
    process.env = { ...savedEnv };
    global.fetch = savedFetch;
  });

  const makeService = (quota = new AiQuotaService()) => {
    const prisma = {
      lesson: { findFirst: jest.fn().mockResolvedValue(null) },
      vocabulary: { findMany: jest.fn().mockResolvedValue([]) },
      grammar: { findMany: jest.fn().mockResolvedValue([]) },
      srsCard: { findMany: jest.fn().mockResolvedValue([]) },
    };
    const svc = new VoiceTutorService(
      prisma as never,
      new VoiceSessionService(),
      quota,
    );
    return { svc, quota };
  };

  it('rejects oversized audio with 400 AUDIO_PAYLOAD_TOO_LARGE before any work', async () => {
    const { svc } = makeService();
    const fetchSpy = jest.fn();
    global.fetch = fetchSpy as never;
    await expect(
      svc.processTurn(
        {
          sessionId: 'abcdefgh1',
          audioBase64: 'A'.repeat(VOICE_TUTOR_MAX_AUDIO_BASE64 + 1),
        },
        freeUser,
      ),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('opening turn is free: no Gemini call and no voice quota used', async () => {
    const { svc, quota } = makeService();
    const fetchSpy = jest.fn();
    global.fetch = fetchSpy as never;
    const res = await svc.processTurn(
      { sessionId: 'abcdefgh1', startNew: true },
      freeUser,
    );
    expect(res.isOpening).toBe(true);
    expect(res.missions).toHaveLength(3);
    expect(fetchSpy).not.toHaveBeenCalled();
    expect((await quota.getVoiceStatus(freeUser)).used).toBe(0);
  });

  it('charges one voice turn on success and updates level/score/missions', async () => {
    process.env.GEMINI_API_KEY = 'test-key';
    const { svc, quota } = makeService();
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          candidates: [
            {
              content: {
                parts: [
                  {
                    text: JSON.stringify({
                      transcript: 'わたしはがくせいです',
                      detectedLevel: 'N1',
                      proficiencyScore: 99,
                      replyJa: 'いいですね！おなまえは なんですか。',
                      replyVi: 'Hay đấy! Bạn tên gì?',
                      correction: { hasError: false },
                      suggestedReply: {
                        ja: 'ミンです。',
                        reading: 'ミンです。',
                        vi: 'Là Minh.',
                      },
                      vocabHints: [],
                      missions: [{ id: 1, titleVi: 'x', completed: true }],
                    }),
                  },
                ],
              },
            },
          ],
        }),
    }) as never;

    await svc.processTurn({ sessionId: 'abcdefgh1', startNew: true }, freeUser);
    const res = await svc.processTurn(
      { sessionId: 'abcdefgh1', userSpeech: 'わたしはがくせいです' },
      freeUser,
    );
    expect(res.detectedLevel).toBe('N4'); // chỉ nhích 1 bậc
    expect(res.levelChange).toBe('up');
    expect(res.proficiencyScore).toBe(45); // 30 + tối đa 15
    expect(res.missions[0].completed).toBe(true);
    expect(res.voiceQuota.used).toBe(1);
    expect((await quota.getVoiceStatus(freeUser)).remaining).toBe(4);
  });

  it('does not charge the voice turn when Gemini is unavailable', async () => {
    process.env.GEMINI_API_KEY = 'test-key';
    const { svc, quota } = makeService();
    global.fetch = jest
      .fn()
      .mockResolvedValue({ ok: false, status: 503 }) as never;
    await expect(
      svc.processTurn(
        { sessionId: 'abcdefgh1', userSpeech: 'こんにちは' },
        freeUser,
      ),
    ).rejects.toMatchObject({ response: { code: 'VOICE_TUTOR_UNAVAILABLE' } });
    expect((await quota.getVoiceStatus(freeUser)).used).toBe(0);
  });

  it('sends audio before context in multi-turn Gemini contents and ignores thought parts', async () => {
    process.env.GEMINI_API_KEY = 'test-key';
    const { svc } = makeService();
    const fetchMock = jest.fn().mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          candidates: [
            {
              content: {
                parts: [
                  { thought: true, text: 'internal reasoning not json' },
                  {
                    text: JSON.stringify({
                      transcript: 'あしたえいがをみます',
                      detectedLevel: 'N5',
                      proficiencyScore: 42,
                      replyJa: 'いいですね！だれと みますか。',
                      replyVi: 'Tuyệt đấy! Bạn xem cùng ai vậy?',
                      correction: { hasError: false },
                      suggestedReply: {
                        ja: 'ともだちと みます。',
                        reading: 'ともだちと みます。',
                        vi: 'Tôi xem cùng bạn.',
                      },
                      vocabHints: [],
                      missions: [{ id: 1, titleVi: 'x', completed: false }],
                    }),
                  },
                ],
              },
            },
          ],
        }),
    });
    global.fetch = fetchMock as never;

    await svc.processTurn({ sessionId: 'abcdefgh1', startNew: true }, freeUser);
    await svc.processTurn(
      { sessionId: 'abcdefgh1', userSpeech: 'わたしはがくせいです' },
      freeUser,
    );
    const audioTurn = await svc.processTurn(
      {
        sessionId: 'abcdefgh1',
        audioBase64: 'UklGRgAA',
        audioMimeType: 'audio/webm;codecs=opus',
      },
      freeUser,
    );

    expect(audioTurn.transcript).toBe('あしたえいがをみます');
    const calls = fetchMock.mock.calls as unknown as [
      string,
      { body: string },
    ][];
    const secondCallInit = calls[1]?.[1];
    const sent = JSON.parse(secondCallInit.body) as {
      contents: { role: string; parts: Record<string, unknown>[] }[];
      generationConfig: {
        temperature: number;
        thinkingConfig?: { thinkingLevel: string };
      };
    };
    expect(sent.contents.map((c) => c.role)).toEqual(['user', 'model', 'user']);
    expect(sent.contents[2].parts[0]).toEqual({
      inlineData: { mimeType: 'audio/webm', data: 'UklGRgAA' },
    });
    expect(sent.generationConfig.temperature).toBe(0.25);
    expect(sent.generationConfig.thinkingConfig?.thinkingLevel).toBe('low');
  });

  it('forwards slow/pronunciation coaching prefs and returns bounded pronunciationScore/Tip for audio turns', async () => {
    process.env.GEMINI_API_KEY = 'test-key';
    const { svc } = makeService();
    const fetchMock = jest.fn().mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          candidates: [
            {
              content: {
                parts: [
                  {
                    text: JSON.stringify({
                      transcript: 'おはようございます',
                      pronunciationScore: 92,
                      pronunciationTip:
                        'Trường âm う phát âm rõ ràng, rất tự nhiên!',
                      detectedLevel: 'N5',
                      proficiencyScore: 55,
                      replyJa:
                        'おはようございます。きょうは いい てんきですね。',
                      replyVi: 'Chào buổi sáng! Hôm nay thời tiết đẹp quá nhỉ.',
                      correction: { hasError: false },
                      suggestedReply: {
                        ja: 'はい、とても あたたかいです。',
                        reading: 'はい、とても あたたかいです。',
                        vi: 'Vâng, trời rất ấm.',
                      },
                      vocabHints: [],
                      missions: [{ id: 1, titleVi: 'x', completed: true }],
                    }),
                  },
                ],
              },
            },
          ],
        }),
    });
    global.fetch = fetchMock as never;

    const turn = await svc.processTurn(
      {
        sessionId: 'abcdefgh2',
        audioBase64: 'UklGRgAA',
        speechPace: 'slow',
        coachFocus: 'pronunciation',
        customInstruction: 'Giúp tôi sửa phát âm sao cho tự nhiên',
      },
      freeUser,
    );

    expect(turn.pronunciationScore).toBe(92);
    expect(turn.pronunciationTip).toContain('Trường âm');
    const calls = fetchMock.mock.calls as unknown as [
      string,
      { body: string },
    ][];
    const promptSent = calls[0]?.[1]?.body ?? '';
    expect(promptSent).toContain('CHẾ ĐỘ NÓI CHẬM');
    expect(promptSent).toContain('TRỌNG TÂM SỬA PHÁT ÂM');
  });

  it('rejects FREE user requesting VoiceTutor context for a locked Pro lesson', async () => {
    const prisma = {
      lesson: {
        findFirst: jest.fn().mockResolvedValue({
          id: 'l-4',
          title: 'Bài 04',
          isPro: true,
          order: 4,
          course: { level: 'N5' },
        }),
      },
      vocabulary: { findMany: jest.fn().mockResolvedValue([]) },
      grammar: { findMany: jest.fn().mockResolvedValue([]) },
      srsCard: { findMany: jest.fn().mockResolvedValue([]) },
    };
    const svc = new VoiceTutorService(
      prisma as never,
      new VoiceSessionService(),
      new AiQuotaService(),
    );

    await expect(
      svc.processTurn(
        { sessionId: 'abcdefgh1', lessonId: 'n5-bai-04', startNew: true },
        freeUser,
      ),
    ).rejects.toThrow(ForbiddenException);
  });

  it('uses playful sassy TTS-friendly Vietnamese coaching instructions in system prompt', () => {
    const prompt = buildVoiceTutorSystemPrompt();
    expect(prompt).toContain('HƠI LÁO LÁO');
    expect(prompt).toContain('đọc thẳng thành tiếng');
  });

  it('tailors opening dialogue and missions by scenarioId and targetLevel', async () => {
    const svc = new VoiceTutorService(
      {} as never,
      new VoiceSessionService(),
      new AiQuotaService(),
    );

    const turn = await svc.processTurn(
      {
        sessionId: 'scenariorest01',
        startNew: true,
        targetLevel: 'N3',
        scenarioId: 'restaurant',
      },
      freeUser,
    );

    expect(turn.detectedLevel).toBe('N3');
    expect(turn.replyJa).toContain('いらっしゃいませ');
    expect(turn.missions).toHaveLength(3);
    expect(turn.missions[0]?.titleVi).toContain('〜名／〜人');
  });

  it('injects shadowing prompt into turn context when shadowTargetJa is passed', () => {
    const session = createEmptyVoiceSession('shadow0001');
    const context = buildVoiceTurnContext(
      {
        lessonTitle: null,
        courseLevel: 'N5',
        vocab: [],
        grammar: [],
        dueWords: [],
      },
      session,
      {
        shadowTargetJa: 'すみません、トイレはどこですか。',
      },
    );
    expect(context).toContain('CHẾ ĐỘ NHẠI PHÁT ÂM (SHADOWING)');
    expect(context).toContain('すみません、トイレはどこですか。');
  });
});
