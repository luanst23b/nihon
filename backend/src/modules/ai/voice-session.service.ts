import { Injectable, Optional } from '@nestjs/common';
import { RedisService } from '../../common/redis/redis.service';

export const VOICE_SESSION_TTL_MS = 2 * 60 * 60 * 1000;
export const VOICE_SESSION_MAX_TURNS = 10;
const MAX_MEMORY_SESSIONS = 500;
const MAX_RECURRING_ERRORS = 8;

export type VoiceLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1';

export interface VoiceMission {
  id: number;
  titleVi: string;
  completed: boolean;
}

export interface VoiceTurnRecord {
  userText: string;
  replyJa: string;
  hadError: boolean;
}

export interface VoiceSessionState {
  sessionId: string;
  lessonId?: string;
  detectedLevel: VoiceLevel;
  proficiencyScore: number;
  /** Tối đa 10 lượt gần nhất (mỗi lượt = 1 câu user + 1 câu AI). */
  turns: VoiceTurnRecord[];
  /** Lỗi ngữ pháp hay lặp lại trong phiên (ngắn gọn, dùng để nhắc AI). */
  recurringErrors: string[];
  /** Số lượt sai liên tiếp tính đến hiện tại. */
  consecutiveErrors: number;
  missions: VoiceMission[];
  createdAt: number;
  updatedAt: number;
}

interface MemoryEntry {
  state: VoiceSessionState;
  expiresAt: number;
}

export function voiceSessionKey(userId: string, sessionId: string): string {
  return `voice_session:${userId}:${sessionId}`;
}

export function createEmptyVoiceSession(
  sessionId: string,
  lessonId?: string,
  level: VoiceLevel = 'N5',
): VoiceSessionState {
  const now = Date.now();
  return {
    sessionId,
    lessonId,
    detectedLevel: level,
    proficiencyScore: 30,
    turns: [],
    recurringErrors: [],
    consecutiveErrors: 0,
    missions: [],
    createdAt: now,
    updatedAt: now,
  };
}

/** Thêm một lỗi vào danh sách lỗi lặp lại (không trùng, giữ các lỗi mới nhất). */
export function pushRecurringError(
  errors: string[],
  entry: string | null | undefined,
): string[] {
  const clean = (entry ?? '').trim().slice(0, 140);
  if (!clean) return errors;
  const next = errors.filter((e) => e !== clean);
  next.push(clean);
  return next.slice(-MAX_RECURRING_ERRORS);
}

/** Cắt lịch sử còn tối đa 10 lượt gần nhất. */
export function trimVoiceTurns(turns: VoiceTurnRecord[]): VoiceTurnRecord[] {
  return turns.slice(-VOICE_SESSION_MAX_TURNS);
}

/**
 * Lưu trạng thái phiên hội thoại giọng nói trong Redis (TTL 2 giờ),
 * tự lùi về RAM cục bộ khi Redis offline.
 */
@Injectable()
export class VoiceSessionService {
  private readonly memory = new Map<string, MemoryEntry>();

  constructor(@Optional() private readonly redis?: RedisService) {}

  async load(
    userId: string,
    sessionId: string,
  ): Promise<VoiceSessionState | null> {
    const key = voiceSessionKey(userId, sessionId);

    if (this.redis?.isConnected()) {
      const raw = await this.redis.get(key);
      if (raw) {
        try {
          return JSON.parse(raw) as VoiceSessionState;
        } catch {
          // dữ liệu hỏng → coi như phiên mới
        }
      }
    }

    const entry = this.memory.get(key);
    if (!entry) return null;
    if (entry.expiresAt <= Date.now()) {
      this.memory.delete(key);
      return null;
    }
    return entry.state;
  }

  async save(userId: string, state: VoiceSessionState): Promise<void> {
    const key = voiceSessionKey(userId, state.sessionId);
    const next: VoiceSessionState = {
      ...state,
      turns: trimVoiceTurns(state.turns),
      updatedAt: Date.now(),
    };

    if (this.redis?.isConnected()) {
      const ok = await this.redis.set(
        key,
        JSON.stringify(next),
        VOICE_SESSION_TTL_MS,
      );
      if (ok) {
        this.memory.delete(key);
        return;
      }
    }

    this.evictMemoryIfNeeded();
    this.memory.set(key, {
      state: next,
      expiresAt: Date.now() + VOICE_SESSION_TTL_MS,
    });
  }

  async remove(userId: string, sessionId: string): Promise<void> {
    const key = voiceSessionKey(userId, sessionId);
    this.memory.delete(key);
    await this.redis?.del(key);
  }

  private evictMemoryIfNeeded(): void {
    if (this.memory.size < MAX_MEMORY_SESSIONS) return;
    const now = Date.now();
    for (const [k, v] of this.memory) {
      if (v.expiresAt <= now) this.memory.delete(k);
    }
    while (this.memory.size >= MAX_MEMORY_SESSIONS) {
      const first = this.memory.keys().next().value as string | undefined;
      if (!first) break;
      this.memory.delete(first);
    }
  }
}
