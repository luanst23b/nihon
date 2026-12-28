/// <reference types="jest" />
import {
  buildVoiceCorrectionSpeechVi,
  buildVoiceFeedbackSpeechViChunks,
  speakVoiceTurnFeedback,
  splitVietnameseSpeechChunks,
} from '@/src/lib/voice-feedback';
import type { VoiceTutorTurnResponse } from '@/src/types';

function makeTurn(
  overrides: Partial<VoiceTutorTurnResponse> = {},
): VoiceTutorTurnResponse {
  return {
    sessionId: 's-1',
    isOpening: false,
    transcript: 'Wo gakusei desu',
    detectedLevel: 'N5',
    proficiencyScore: 60,
    levelChange: 'same',
    replyJa: 'そうなんですね。',
    replyVi: 'Ra là vậy.',
    pronunciationScore: 60,
    pronunciationTip: 'Ủa alo, đọc rõ chữ Watashi ra giùm tui cái.',
    correction: {
      hasError: true,
      wrongSegment: 'Wo',
      correctedSegment: 'Watashi wa',
      explanationVi:
        "Á à, rớt chữ rồi! Hãy nói đầy đủ là 'Watashi wa' nhé.",
      nativeAlternative: 'Gakusei desu',
    },
    suggestedReply: {
      ja: 'はい',
      reading: 'はい',
      vi: 'Vâng',
    },
    vocabHints: [],
    missions: [],
    voiceQuota: {
      used: 1,
      limit: 5,
      remaining: 4,
      plan: 'FREE',
      upgradeSuggested: false,
    },
    provider: 'gemini',
    ...overrides,
  };
}

describe('voice-feedback helpers', () => {
  it('formats natural cheeky Vietnamese error correction without stiff prefix', () => {
    const turn = makeTurn();
    const spoken = buildVoiceCorrectionSpeechVi(turn.correction);
    expect(spoken).not.toMatch(/^Sửa lỗi\./);
    expect(spoken).toContain("Á à, rớt chữ rồi! Hãy nói đầy đủ là 'Watashi wa' nhé.");
    expect(spoken).toContain('Tự nhiên hơn thì nói là Gakusei desu.');
  });

  it('prepends natural spoken fix when explanation omits corrected form', () => {
    const spoken = buildVoiceCorrectionSpeechVi({
      hasError: true,
      wrongSegment: 'で',
      correctedSegment: 'に',
      explanationVi: 'Cần dùng trợ từ chỉ vị trí cho động từ tồn tại.',
      nativeAlternative: '',
    });
    expect(spoken).toBe(
      'Đổi で thành に nhé! Cần dùng trợ từ chỉ vị trí cho động từ tồn tại.',
    );
  });

  it('combines correction and cheeky pronunciation tip cleanly under 180-char chunks', () => {
    const chunks = buildVoiceFeedbackSpeechViChunks(makeTurn());
    const joined = chunks.join(' ');
    expect(joined).toContain('Á à, rớt chữ rồi!');
    expect(joined).toContain('Ủa alo, đọc rõ chữ Watashi ra giùm tui cái.');
    chunks.forEach((c) => expect(c.length).toBeLessThanOrEqual(180));

    const longChunks = buildVoiceFeedbackSpeechViChunks(
      makeTurn({
        correction: {
          hasError: true,
          wrongSegment: 'Wo',
          correctedSegment: 'Watashi wa',
          explanationVi:
            'Ối giời ơi, ông tướng ơi là ông tướng, Wo là cái gì thế hả! Phải là Watashi wa mới đúng chuẩn nhé.',
          nativeAlternative: 'Gakusei desu',
        },
        pronunciationTip:
          'Ủa alo, cái từ Watashi bị nuốt mất tiêu rồi hay sao mà nghe thành Wo vậy, đọc rõ ra giùm tui cái nha!',
      }),
    );
    expect(longChunks.length).toBeGreaterThanOrEqual(2);
    longChunks.forEach((c) => expect(c.length).toBeLessThanOrEqual(180));
  });

  it('speaks pronunciation tip in Vietnamese even when grammar has no error', () => {
    const chunks = buildVoiceFeedbackSpeechViChunks(
      makeTurn({
        correction: null,
        pronunciationScore: 90,
        pronunciationTip: 'Ồ nay đọc bén phết đấy nhỉ!',
      }),
    );
    expect(chunks).toEqual(['Ồ nay đọc bén phết đấy nhỉ!']);
  });

  it('splits long Vietnamese explanations at sentence boundaries under maxLen', () => {
    const longText =
      'Câu một giải thích rất chi tiết về cách dùng trợ từ wa trong tiếng Nhật cơ bản. ' +
      'Câu hai nhắc nhở bạn phát âm rõ âm cuối khi giao tiếp lịch sự hằng ngày. ' +
      'Câu ba đưa ra ví dụ tự nhiên hơn giúp người bản xứ dễ hiểu ngay lập tức.';
    const chunks = splitVietnameseSpeechChunks(longText, 120);
    expect(chunks.length).toBeGreaterThanOrEqual(2);
    chunks.forEach((chunk) => {
      expect(chunk.length).toBeLessThanOrEqual(120);
    });
    expect(chunks.join(' ')).toBe(longText);
  });

  it('prefetches Vietnamese audio while Japanese plays and auto-speaks sensei style after', async () => {
    const order: string[] = [];
    const speakMock = jest.fn(async (text, options) => {
      order.push(`speak:${(options as { lang?: string })?.lang}:${text}`);
      return true;
    });
    const prefetchMock = jest.fn(async (text, options) => {
      order.push(`prefetch:${(options as { style?: string })?.style}:${text}`);
    });

    await speakVoiceTurnFeedback(makeTurn(), 0.82, speakMock, () => false, prefetchMock);

    expect(prefetchMock).toHaveBeenCalledTimes(1);
    expect(speakMock).toHaveBeenCalledTimes(2);
    // Prefetch runs before Japanese reply finishes so transition is near-instant
    expect(order[0]).toMatch(/^prefetch:sensei:/);
    expect(order[1]).toBe('speak:ja:そうなんですね。');
    expect(order[2]).toContain('speak:vi:');
    expect(order[2]).toContain('Ủa alo');
    expect(speakMock.mock.calls[1][1]).toEqual({
      lang: 'vi',
      style: 'sensei',
      rate: 1.0,
    });
  });

  it('stops cleanly and skips Vietnamese speech when Japanese playback is cancelled', async () => {
    const speakMock = jest.fn().mockResolvedValue(false);
    await speakVoiceTurnFeedback(makeTurn(), 1.0, speakMock, () => false, jest.fn());
    expect(speakMock).toHaveBeenCalledTimes(1);
  });
});
