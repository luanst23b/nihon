import {
  BadRequestException,
  ForbiddenException,
  HttpException,
} from '@nestjs/common';
import type { Response } from 'express';
import { CacheService } from '../../common/cache/cache.service';
import type { PrismaService } from '../../prisma/prisma.service';
import { AiQuotaService } from './ai-quota.service';
import {
  AI_CHAT_CACHE_TTL_MS,
  aiVoiceRoleplaySchema,
  AiService,
  extractUserMemoryFromText,
  MAX_LLM_HISTORY_MESSAGES,
  MAX_VOICE_AUDIO_BASE64_LENGTH,
} from './ai.service';
import {
  ROLEPLAY_SCENARIOS,
  ROLEPLAY_SCENARIO_IDS,
} from './roleplay-scenarios';
import { conjugateJapaneseVerb } from './japanese-conjugator';

describe('Japanese verb conjugator (Haru AI Sensei)', () => {
  it('conjugates Group 1 verbs including 行きます て-form exception and あります ない-form', () => {
    const iku = conjugateJapaneseVerb('行きます');
    expect(iku).not.toBeNull();
    expect(iku!.group).toBe('Nhóm 1 (五段)');
    expect(iku!.dictionary).toBe('行く');
    expect(iku!.te).toBe('行って');
    expect(iku!.ta).toBe('行った');
    expect(iku!.nai).toBe('行かない');
    expect(iku!.potential).toBe('行ける');

    const aru = conjugateJapaneseVerb('あります');
    expect(aru!.nai).toBe('ない');
  });

  it('conjugates Group 2 and Group 3 verbs accurately', () => {
    const taberu = conjugateJapaneseVerb('食べます');
    expect(taberu!.group).toBe('Nhóm 2 (一段)');
    expect(taberu!.dictionary).toBe('食べる');
    expect(taberu!.te).toBe('食べて');
    expect(taberu!.nai).toBe('食べない');
    expect(taberu!.potential).toBe('食べられる');
    expect(taberu!.causative).toBe('食べさせる');

    const suru = conjugateJapaneseVerb('勉強します');
    expect(suru!.group).toBe('Nhóm 3 (Bất quy tắc)');
    expect(suru!.dictionary).toBe('勉強する');
    expect(suru!.te).toBe('勉強して');
    expect(suru!.potential).toBe('勉強できる');
  });
});

describe('AiService Voice Roleplay & Caching', () => {
  it('blocks FREE and unauthenticated users from Pro voiceRoleplay with PRO_REQUIRED when billing is enabled, and allows FREE when disabled', async () => {
    const prevBilling = process.env.ENABLE_PRO_BILLING;
    process.env.ENABLE_PRO_BILLING = 'true';
    try {
      const cache = new CacheService();
      const svc = new AiService({} as unknown as PrismaService, cache);

      await expect(
        svc.voiceRoleplay(
          { scenario: 'restaurant', startNew: true },
          undefined,
        ),
      ).rejects.toThrow(ForbiddenException);

      await expect(
        svc.voiceRoleplay(
          { scenario: 'restaurant', startNew: true },
          { id: 'u-free', plan: 'FREE', role: 'STUDENT' },
        ),
      ).rejects.toMatchObject({
        response: { code: 'PRO_REQUIRED' },
      });

      process.env.ENABLE_PRO_BILLING = 'false';
      const freeBetaRes = await svc.voiceRoleplay(
        { scenario: 'restaurant', startNew: true },
        { id: 'u-free', plan: 'FREE', role: 'STUDENT' },
      );
      expect(freeBetaRes.jpReply).toContain('いらっしゃいませ');
    } finally {
      if (prevBilling === undefined) delete process.env.ENABLE_PRO_BILLING;
      else process.env.ENABLE_PRO_BILLING = prevBilling;
    }
  });

  it('allows PRO and ADMIN users to start live Japanese voice roleplay', async () => {
    const cache = new CacheService();
    const svc = new AiService({} as unknown as PrismaService, cache);

    const proRes = await svc.voiceRoleplay(
      { scenario: 'restaurant', startNew: true },
      { id: 'u-pro', plan: 'PRO', role: 'STUDENT' },
    );
    expect(proRes.jpReply).toContain('いらっしゃいませ');
    expect(proRes.suggestedReplies.length).toBeGreaterThan(0);

    const adminRes = await svc.voiceRoleplay(
      { scenario: 'free', startNew: true },
      { id: 'u-admin', plan: 'FREE', role: 'ADMIN' },
    );
    expect(adminRes.scenario).toBe('free');
    expect(adminRes.viMeaning.length).toBeGreaterThan(5);
    expect(adminRes.suggestedReplies).toEqual([]);

    expect(ROLEPLAY_SCENARIO_IDS.length).toBeGreaterThanOrEqual(83);
    const publicScenarios = svc.getRoleplayScenarios();
    expect(
      publicScenarios.filter((s) => s.level === 'N5').length,
    ).toBeGreaterThanOrEqual(22);
    expect(
      publicScenarios.filter((s) => s.level === 'N4').length,
    ).toBeGreaterThanOrEqual(30);
    expect(ROLEPLAY_SCENARIOS.n5_konbini_pay.level).toBe('N5');

    const jaOnlyRes = await svc.voiceRoleplay(
      { scenario: 'supermarket', immersionMode: 'ja-only', startNew: true },
      { id: 'u-pro', plan: 'PRO', role: 'STUDENT' },
    );
    expect(jaOnlyRes.speakLang).toBe('ja');
    expect(jaOnlyRes.viMeaning).toBe('');
    expect(jaOnlyRes.romaji).toBe('');
    expect(jaOnlyRes.jpReply).toMatch(/[\u3040-\u30ff\u4e00-\u9faf]/);
  });

  it('locks AI Listening Generator behind Haru Pro when billing is enabled and outputs 100% Japanese exercises', async () => {
    const prevBilling = process.env.ENABLE_PRO_BILLING;
    process.env.ENABLE_PRO_BILLING = 'true';
    try {
      const cache = new CacheService();
      const svc = new AiService({} as unknown as PrismaService, cache);
      (svc as unknown as { callLlmChain: () => Promise<null> }).callLlmChain =
        () => Promise.resolve(null);

      await expect(
        svc.generateListening(
          { level: 'N5', includeWeakWords: false },
          undefined,
        ),
      ).rejects.toThrow(ForbiddenException);

      await expect(
        svc.generateListening(
          { level: 'N5', includeWeakWords: false },
          { id: 'u-free', plan: 'FREE', role: 'STUDENT' },
        ),
      ).rejects.toMatchObject({
        response: { code: 'PRO_REQUIRED' },
      });

      const proExercise = await svc.generateListening(
        { level: 'N4', topic: 'コンビニ', includeWeakWords: false },
        { id: 'u-pro', plan: 'PRO', role: 'STUDENT' },
      );
      expect(proExercise.questions.length).toBeGreaterThanOrEqual(3);
      for (const q of proExercise.questions) {
        expect(q.prompt).toMatch(/[\u3040-\u30ff\u4e00-\u9faf]/);
        expect(q.options).toContain(q.correctAnswer);
        expect(q.explanation).toMatch(/[\u3040-\u30ff\u4e00-\u9faf]/);
      }

      process.env.ENABLE_PRO_BILLING = 'false';
      const freeBetaExercise = await svc.generateListening(
        { level: 'N5', topic: '買い物', includeWeakWords: false },
        { id: 'u-free', plan: 'FREE', role: 'STUDENT' },
      );
      expect(freeBetaExercise.questions.length).toBeGreaterThanOrEqual(3);
    } finally {
      if (prevBilling === undefined) delete process.env.ENABLE_PRO_BILLING;
      else process.env.ENABLE_PRO_BILLING = prevBilling;
    }
  });

  it('acts like a real teacher who proactively quizzes the user in direct teacher-natural mode', async () => {
    const cache = new CacheService();
    const svc = new AiService({} as unknown as PrismaService, cache);
    (
      svc as unknown as {
        generateLlmVoiceRoleplay: () => Promise<null>;
      }
    ).generateLlmVoiceRoleplay = () => Promise.resolve(null);

    const quizTurn = await svc.voiceRoleplay(
      {
        scenario: 'free',
        immersionMode: 'teacher-natural',
        userSpeech: 'Sensei kiểm tra nhanh cho mình đi!',
      },
      { id: 'u-pro', plan: 'PRO', role: 'STUDENT' },
    );
    expect(quizTurn.viMeaning).toMatch(/kiểm tra/i);
    expect(quizTurn.jpReply).toMatch(/[\u3040-\u30ff\u4e00-\u9faf]/);

    const scenarioOnDemand = await svc.voiceRoleplay(
      {
        scenario: 'free',
        immersionMode: 'teacher-natural',
        userSpeech: 'Tạo giúp mình 1 tình huống thực tế để nói chuyện ngay!',
      },
      { id: 'u-pro', plan: 'PRO', role: 'STUDENT' },
    );
    expect(scenarioOnDemand.speakLang).toBe('ja');
    expect(scenarioOnDemand.spokenViFeedback).toBeTruthy();
    expect(scenarioOnDemand.suggestedReplies.length).toBeGreaterThan(0);
  });

  it('caches single-turn chat answers cleanly in CacheService', async () => {
    const cache = new CacheService();
    const svc = new AiService({} as unknown as PrismaService, cache);

    const first = await svc.chat({ message: '12 + 30' });
    const second = await svc.chat({ message: '12 + 30' });
    expect(first.reply).toContain('42');
    expect(second).toEqual(first);
  });

  it('explains "haru nghĩa tiếng việt là gì" without website blurb and handles friend questions cleanly', async () => {
    const cache = new CacheService();
    const svc = new AiService({} as unknown as PrismaService, cache);

    const svcInternals = svc as unknown as {
      generateUniversalAiReply: () => Promise<null>;
      buildSpontaneousFriendTurn: (
        s: string,
        t: number,
      ) => Promise<{
        jpReply: string;
        viMeaning: string;
        kanjiBreakdown?: string;
      }>;
    };
    svcInternals.generateUniversalAiReply = () => Promise.resolve(null);

    const haruMeaning = await svc.chat({
      message: 'haru nghĩa tiếng việt là gì',
    });
    expect(haruMeaning.reply).toContain('Mùa xuân');
    expect(haruMeaning.reply).not.toContain('MB Bank');

    const askName = await svcInternals.buildSpontaneousFriendTurn(
      'Tôi có thể biết tên bạn là gì không',
      0,
    );
    expect(askName.viMeaning).toContain('Haru');

    const askTranslate = await svcInternals.buildSpontaneousFriendTurn(
      'Bạn tên là gì dịch ra tiếng Nhật cho tôi',
      1,
    );
    expect(askTranslate.jpReply).toContain('お名前');
    expect(askTranslate.viMeaning).not.toContain('Ồ chào gì dịch ra');

    const intro = await svcInternals.buildSpontaneousFriendTurn(
      'Mình tên là Minh',
      2,
    );
    expect(intro.viMeaning).toContain('Minh');

    const minano = await svc.chat({ message: 'minano nghĩa là gì' });
    expect(minano.reply).toContain('皆の');
    expect(minano.reply).toContain('みんなの');
    expect(minano.reply).toContain('Của mọi người');

    const introBot = await svcInternals.buildSpontaneousFriendTurn(
      'Bạn có thể giới thiệu bản thân không',
      0,
    );
    expect(introBot.viMeaning).toContain('Haru');
    expect(introBot.kanjiBreakdown).toContain('日本語');
  });

  it('normalizes alternating Gemini turns and extracts multiple speech samples cleanly', async () => {
    const cache = new CacheService();
    const svc = new AiService({} as unknown as PrismaService, cache);
    const internals = svc as unknown as {
      buildGeminiContents: (
        h: { role: 'user' | 'assistant'; content: string }[],
        cur: string,
      ) => { role: 'user' | 'model'; parts: { text: string }[] }[];
      enrichSamplesAndLinks: (
        text: string,
        samples: { text: string; meaning?: string }[],
        links: { label: string; href: string }[],
      ) => Promise<void>;
    };

    const contents = internals.buildGeminiContents(
      [
        { role: 'assistant', content: 'Welcome message to trim' },
        { role: 'user', content: 'Hi' },
        { role: 'user', content: 'Question 2' },
        { role: 'assistant', content: 'Answer' },
      ],
      'Follow up',
    );
    expect(contents.map((c) => c.role)).toEqual(['user', 'model', 'user']);
    expect(contents[0].parts[0].text).toContain('Question 2');

    const samples: { text: string; meaning?: string }[] = [];
    const links: { label: string; href: string }[] = [];
    await internals.enrichSamplesAndLinks(
      'Ví dụ 1: 「食べます」 và ví dụ 2: 「飲みます」, xem thêm chữ Kanji nhé.',
      samples,
      links,
    );
    expect(samples.map((s) => s.text)).toEqual(['食べます', '飲みます']);
    expect(links.some((l) => l.href === '/kanji')).toBe(true);
  });

  it('extracts name, age, location, hometown cleanly and persists user memory across turns', async () => {
    const parsedVn = extractUserMemoryFromText(
      'Tôi tên là Luân, 22 tuổi, hiện đang sống ở Tokyo, quê ở Nghệ An',
    );
    expect(parsedVn).toEqual({
      name: 'Luân',
      age: 22,
      location: 'Tokyo',
      hometown: 'Nghệ An',
    });

    const parsedJp = extractUserMemoryFromText(
      'わたしの名前はミンです。24歳です。大阪に住んでいます。出身はハノイです。',
    );
    expect(parsedJp).toEqual({
      name: 'ミン',
      age: 24,
      location: '大阪',
      hometown: 'ハノイ',
    });

    const dbState = {
      name: null as string | null,
      age: null as number | null,
      location: null as string | null,
      hometown: null as string | null,
      aiMemoryNote: null as string | null,
      jlptLevel: 'N5',
      streakDays: 3,
    };

    const mockPrisma = {
      user: {
        findUnique: jest.fn(() => Promise.resolve({ ...dbState })),
        update: jest.fn(({ data }: { data: Record<string, unknown> }) => {
          Object.assign(dbState, data);
          return Promise.resolve({ ...dbState });
        }),
      },
      userProgress: { count: jest.fn(() => Promise.resolve(2)) },
      srsCard: { count: jest.fn(() => Promise.resolve(5)) },
    } as unknown as PrismaService;

    const svc = new AiService(mockPrisma, new CacheService());
    (
      svc as unknown as {
        generateUniversalAiReply: () => Promise<null>;
      }
    ).generateUniversalAiReply = () => Promise.resolve(null);

    const saveTurn = await svc.chat(
      { message: 'Mình tên Lan, 21 tuổi, sống ở Hà Nội, quê ở Nam Định' },
      { id: 'u-mem-1', plan: 'FREE', role: 'STUDENT' },
    );
    expect(saveTurn.memoryUpdated).toBe(true);
    expect(saveTurn.userMemory).toEqual({
      name: 'Lan',
      age: 21,
      location: 'Hà Nội',
      hometown: 'Nam Định',
    });
    expect(dbState.name).toBe('Lan');
    expect(dbState.hometown).toBe('Nam Định');

    const recallTurn = await svc.chat(
      { message: 'Bạn nhớ gì về tôi?' },
      { id: 'u-mem-1', plan: 'FREE', role: 'STUDENT' },
    );
    expect(recallTurn.reply).toContain('Lan');
    expect(recallTurn.reply).toContain('21 tuổi');
    expect(recallTurn.reply).toContain('Hà Nội');
    expect(recallTurn.reply).toContain('Nam Định');
  });

  it('enforces daily quota across chat calls while allowing identical cached guest queries', async () => {
    const prevFree = process.env.AI_DAILY_LIMIT_FREE;
    const prevGlobal = process.env.AI_GLOBAL_DAILY_LIMIT;
    process.env.AI_DAILY_LIMIT_FREE = '1';
    process.env.AI_GLOBAL_DAILY_LIMIT = '10';

    try {
      const cache = new CacheService();
      const quota = new AiQuotaService();
      const svc = new AiService({} as unknown as PrismaService, cache, quota);
      (
        svc as unknown as {
          generateUniversalAiReply: () => Promise<null>;
        }
      ).generateUniversalAiReply = () => Promise.resolve(null);

      const first = await svc.chat(
        { message: 'Xin chào Haru' },
        undefined,
        '10.20.30.40',
      );
      expect(first.reply.length).toBeGreaterThan(0);

      // Exact cache hit reuses cached response without burning daily quota
      const cachedHit = await svc.chat(
        { message: 'Xin chào Haru' },
        undefined,
        '10.20.30.40',
      );
      expect(cachedHit.reply).toBe(first.reply);

      // Distinct uncached prompt hits daily quota limit (2 > 1) -> 429
      await expect(
        svc.chat(
          { message: 'Hỏi câu khác chưa cache' },
          undefined,
          '10.20.30.40',
        ),
      ).rejects.toThrow(HttpException);
    } finally {
      if (prevFree === undefined) delete process.env.AI_DAILY_LIMIT_FREE;
      else process.env.AI_DAILY_LIMIT_FREE = prevFree;
      if (prevGlobal === undefined) delete process.env.AI_GLOBAL_DAILY_LIMIT;
      else process.env.AI_GLOBAL_DAILY_LIMIT = prevGlobal;
    }
  });

  it('trims chat history to latest 8 turns, shares 6h normalized cache across users, and exposes quota status', async () => {
    const prevFree = process.env.AI_DAILY_LIMIT_FREE;
    process.env.AI_DAILY_LIMIT_FREE = '10';

    try {
      const cache = new CacheService();
      const setAsyncSpy = jest.spyOn(cache, 'setAsync');
      const quota = new AiQuotaService();
      const consumeSpy = jest.spyOn(quota, 'consumeOrThrow');

      const svc = new AiService({} as unknown as PrismaService, cache, quota);
      const llmMock = jest.fn(
        (opts: {
          systemPrompt: string;
          history: { role: 'user' | 'assistant'; content: string }[];
        }) =>
          Promise.resolve({
            text: `Giải thích gọn nhẹ nè! (${opts.history.length})`,
            provider: 'gemini' as const,
          }),
      );
      (
        svc as unknown as {
          callLlmChain: typeof llmMock;
        }
      ).callLlmChain = llmMock;

      // 1) History with 14 messages is clamped to MAX_LLM_HISTORY_MESSAGES (8)
      const longHistory: { role: 'user' | 'assistant'; content: string }[] =
        Array.from({ length: 14 }, (_, idx) => ({
          role: idx % 2 === 0 ? 'user' : 'assistant',
          content: `Tin nhắn ${idx + 1}`,
        }));
      await svc.chat(
        { message: 'Cụ thể hơn nữa đi Sensei', history: longHistory },
        { id: 'u-hist', plan: 'FREE', role: 'STUDENT' },
      );
      expect(llmMock).toHaveBeenCalledTimes(1);
      expect(llmMock.mock.calls[0][0].history).toHaveLength(
        MAX_LLM_HISTORY_MESSAGES,
      );
      expect(llmMock.mock.calls[0][0].history[0].content).toBe('Tin nhắn 7');

      // 2) Normalized knowledge query shares 6h cache across distinct logged-in users without burning extra quota
      const resA = await svc.chat(
        { message: 'Phân biệt は và が?' },
        { id: 'u-a', plan: 'FREE', role: 'STUDENT' },
      );
      const callsAfterA = llmMock.mock.calls.length;
      expect(setAsyncSpy).toHaveBeenCalledWith(
        expect.stringContaining('ai:chat:v2:'),
        expect.objectContaining({ mode: 'gemini' }),
        AI_CHAT_CACHE_TTL_MS,
      );

      const resB = await svc.chat(
        { message: '  phân biệt  は   và が!! ' },
        { id: 'u-b', plan: 'PRO', role: 'STUDENT' },
      );
      expect(llmMock).toHaveBeenCalledTimes(callsAfterA);
      expect(resB.reply).toBe(resA.reply);
      expect(resB.userMemory).toBeUndefined();
      // Only 2 uncached calls consumed quota (history call for u-hist + cold call for u-a)
      expect(consumeSpy).toHaveBeenCalledTimes(2);

      const quotaStatusA = await svc.getQuotaStatus({
        id: 'u-a',
        plan: 'FREE',
        role: 'STUDENT',
      });
      expect(quotaStatusA).toMatchObject({
        used: 1,
        limit: 10,
        remaining: 9,
        plan: 'FREE',
      });
    } finally {
      if (prevFree === undefined) delete process.env.AI_DAILY_LIMIT_FREE;
      else process.env.AI_DAILY_LIMIT_FREE = prevFree;
    }
  });

  it('rejects oversized voiceRoleplay audio payloads (>2.5 MB) with AUDIO_PAYLOAD_TOO_LARGE before consuming quota', async () => {
    const cache = new CacheService();
    const quota = new AiQuotaService();
    const consumeSpy = jest.spyOn(quota, 'consumeOrThrow');
    const svc = new AiService({} as unknown as PrismaService, cache, quota);

    const oversizedAudio = 'A'.repeat(MAX_VOICE_AUDIO_BASE64_LENGTH + 16);
    expect(
      aiVoiceRoleplaySchema.safeParse({
        scenario: 'free',
        audioBase64: oversizedAudio,
      }).success,
    ).toBe(true);

    let caught: unknown;
    try {
      await svc.voiceRoleplay(
        { scenario: 'free', audioBase64: oversizedAudio },
        { id: 'u-pro', plan: 'PRO', role: 'STUDENT' },
      );
    } catch (err) {
      caught = err;
    }

    expect(caught).toBeInstanceOf(BadRequestException);
    expect((caught as BadRequestException).getResponse()).toMatchObject({
      code: 'AUDIO_PAYLOAD_TOO_LARGE',
    });

    expect(consumeSpy).not.toHaveBeenCalled();
  });

  it('streams SSE deltas and strips hidden <haru_memory> tag cleanly in chatStream', async () => {
    const cache = new CacheService();
    const quota = new AiQuotaService();
    const svc = new AiService({} as unknown as PrismaService, cache, quota);

    (
      svc as unknown as {
        streamLlmChain: (opts: {
          onToken: (tok: string) => void;
        }) => Promise<{ text: string; provider: 'gemini' }>;
      }
    ).streamLlmChain = (opts) => {
      opts.onToken('Ồ hô ');
      opts.onToken('học rất tốt!');
      opts.onToken('<haru_memory>{"name":"Minh"}</haru_memory>');
      return Promise.resolve({
        text: 'Ồ hô học rất tốt!<haru_memory>{"name":"Minh"}</haru_memory>',
        provider: 'gemini',
      });
    };

    const written: string[] = [];
    const headers: Record<string, string> = {};
    const mockRes = {
      headersSent: false,
      writableEnded: false,
      status: jest.fn().mockReturnThis(),
      setHeader: jest.fn((k: string, v: string) => {
        headers[k] = v;
      }),
      flushHeaders: jest.fn(),
      write: jest.fn((chunk: string) => {
        written.push(chunk);
        return true;
      }),
      end: jest.fn(() => {
        mockRes.writableEnded = true;
      }),
      json: jest.fn(),
      on: jest.fn(),
      off: jest.fn(),
    } as unknown as Response & { writableEnded: boolean };

    await svc.chatStream(
      {
        message: 'Mình tên Minh nè Sensei',
        history: [{ role: 'user', content: 'Chào Sensei' }],
      },
      mockRes,
      { id: 'u-stream', plan: 'FREE', role: 'STUDENT' },
    );

    expect(headers['Content-Type']).toContain('text/event-stream');
    const joined = written.join('');
    expect(joined).toContain('event: delta');
    expect(joined).toContain('event: done');
    // Hidden memory tag must never be flushed in delta events
    const deltaText = joined.split('event: done')[0].replace(/\s+/g, ' ');
    expect(deltaText).not.toContain('haru_memory');
    expect(joined).toContain('Ồ hô học rất tốt!');
  });
});
