import * as AudioLib from '@/src/lib/audio';
import type { SpeakOptions } from '@/src/lib/audio';
import type { VoiceTutorTurnResponse } from '@/src/types';

const MAX_VI_TTS_CHUNK_CHARS = 180;

function normalizeSpokenViText(raw: string): string {
  return raw
    .replace(/→/g, ' thành ')
    .replace(/[`*_#<>[\]]/g, '')
    .replace(/\r?\n+/g, '. ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Split long Vietnamese feedback on sentence boundaries so no sentence gets sliced
 * off at backend/mobile TTS character caps.
 */
export function splitVietnameseSpeechChunks(
  rawText: string,
  maxLen: number = MAX_VI_TTS_CHUNK_CHARS,
): string[] {
  const clean = normalizeSpokenViText(rawText);
  if (!clean) return [];
  if (clean.length <= maxLen) return [clean];

  const sentences = clean.split(/(?<=[.!?。])\s+/).filter(Boolean);
  const chunks: string[] = [];
  let current = '';

  const flushChunk = () => {
    if (current) {
      chunks.push(current);
      current = '';
    }
  };

  for (const sentence of sentences) {
    if (sentence.length > maxLen) {
      flushChunk();
      let remaining = sentence;
      while (remaining.length > maxLen) {
        let cut = remaining.lastIndexOf(' ', maxLen);
        if (cut < Math.floor(maxLen * 0.4)) {
          cut = maxLen;
        }
        chunks.push(remaining.slice(0, cut).trim());
        remaining = remaining.slice(cut).trim();
      }
      if (remaining) {
        current = remaining;
      }
      continue;
    }

    const candidate = current ? `${current} ${sentence}` : sentence;
    if (candidate.length <= maxLen) {
      current = candidate;
    } else {
      flushChunk();
      current = sentence;
    }
  }

  flushChunk();
  return chunks;
}

/**
 * Format the red `Sửa lỗi` correction card into natural, lively spoken Vietnamese
 * without stiff robotic prefixes so Sensei's cheeky delivery lands cleanly.
 */
export function buildVoiceCorrectionSpeechVi(
  correction: VoiceTutorTurnResponse['correction'],
): string {
  if (!correction?.hasError) return '';

  const wrong = normalizeSpokenViText(correction.wrongSegment ?? '');
  const corrected = normalizeSpokenViText(correction.correctedSegment ?? '');
  const explanation = normalizeSpokenViText(correction.explanationVi ?? '');
  const nativeAlt = normalizeSpokenViText(correction.nativeAlternative ?? '');

  const parts: string[] = [];
  const lowerExplanation = explanation.toLowerCase();
  const alreadyMentionsCorrected =
    Boolean(corrected) && lowerExplanation.includes(corrected.toLowerCase());

  if (!explanation) {
    if (wrong && corrected) {
      parts.push(`Sửa ${wrong} thành ${corrected} mới chuẩn nha.`);
    }
  } else {
    if (!alreadyMentionsCorrected && wrong && corrected) {
      parts.push(`Đổi ${wrong} thành ${corrected} nhé!`);
    }
    parts.push(explanation);
  }

  if (nativeAlt && !lowerExplanation.includes(nativeAlt.toLowerCase())) {
    parts.push(`Tự nhiên hơn thì nói là ${nativeAlt}.`);
  }

  return parts.join(' ').replace(/\s+/g, ' ').trim();
}

/**
 * Build the ordered list of Vietnamese TTS chunks for a completed Voice Tutor turn.
 * Combines Sensei's `Sửa lỗi` correction and cheeky pronunciation tip without repeating lines.
 */
export function buildVoiceFeedbackSpeechViChunks(
  turn: Pick<
    VoiceTutorTurnResponse,
    'correction' | 'pronunciationTip' | 'pronunciationScore'
  >,
): string[] {
  const parts: string[] = [];
  const correctionSpeech = buildVoiceCorrectionSpeechVi(turn.correction);
  if (correctionSpeech) {
    parts.push(correctionSpeech);
  }

  const tip = normalizeSpokenViText(turn.pronunciationTip ?? '');
  if (
    tip &&
    (!correctionSpeech ||
      !correctionSpeech.toLowerCase().includes(tip.toLowerCase()))
  ) {
    parts.push(tip);
  }

  if (parts.length === 0) {
    return [];
  }

  return splitVietnameseSpeechChunks(parts.join(' '));
}

/**
 * Play Sensei's Japanese response first while prefetching Vietnamese feedback in background,
 * then automatically read Vietnamese `Sửa lỗi` & roast in expressive `sensei` style.
 */
export async function speakVoiceTurnFeedback(
  turn: VoiceTutorTurnResponse,
  jaRate: number,
  speakFn: (
    rawText: string,
    options?: SpeakOptions,
  ) => Promise<boolean> = AudioLib.speakJapaneseText,
  isCancelled: () => boolean = () => false,
  prefetchFn:
    | ((rawText: string, options?: SpeakOptions) => Promise<void>)
    | undefined = AudioLib.prefetchSpeechAudio,
): Promise<void> {
  if (isCancelled()) return;

  const viChunks = buildVoiceFeedbackSpeechViChunks(turn);
  if (viChunks.length > 0 && prefetchFn) {
    // Warm up the first Vietnamese chunk in parallel while Japanese plays.
    void prefetchFn(viChunks[0], {
      lang: 'vi',
      style: 'sensei',
      rate: 1.0,
    });
  }

  if (turn.replyJa?.trim()) {
    const playedJa = await speakFn(turn.replyJa, {
      lang: 'ja',
      style: 'neutral',
      rate: jaRate,
    });
    if (playedJa === false || isCancelled()) {
      return;
    }
  }

  for (let i = 0; i < viChunks.length; i += 1) {
    if (isCancelled()) return;
    const nextChunk = viChunks[i + 1];
    if (nextChunk && prefetchFn) {
      void prefetchFn(nextChunk, {
        lang: 'vi',
        style: 'sensei',
        rate: 1.0,
      });
    }
    const playedVi = await speakFn(viChunks[i], {
      lang: 'vi',
      style: 'sensei',
      rate: 1.0,
    });
    if (playedVi === false || isCancelled()) {
      return;
    }
  }
}
