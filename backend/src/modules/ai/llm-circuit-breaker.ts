/**
 * Per-endpoint LLM Circuit Breaker & Health-Aware Model Router.
 *
 * Prevents cascading 10-20s timeout penalties when a primary LLM model or
 * provider hits HTTP 429 (rate limit), 402 (quota), 404 (deprecated model),
 * or repeated 5xx / timeout failures.
 *
 * State machine per endpoint key (`${provider}:${model}`):
 * - CLOSED: Healthy, accepts traffic.
 * - OPEN: Temporarily bypassed with exponential cooldown (20s -> 40s -> 80s -> 180s).
 * - HALF_OPEN: After cooldown expires, allows a single probe request; success
 *   resets to CLOSED, failure immediately re-opens with escalated backoff.
 */

export type CircuitState = 'CLOSED' | 'OPEN' | 'HALF_OPEN';

export type LlmFailureKind =
  'rate_limit' | 'server_or_timeout' | 'not_found' | 'client_error';

interface EndpointHealth {
  consecutiveFailures: number;
  tripCount: number;
  openUntil: number;
  probeInFlight: boolean;
  ewmaLatencyMs: number | null;
  totalSuccesses: number;
  totalFailures: number;
  lastErrorAt: number;
}

export interface CircuitBreakerOptions {
  /** Consecutive 5xx/timeout failures before opening circuit (default: 2) */
  failureThreshold?: number;
  /** Base cooldown in ms for transient errors (default: 20_000) */
  baseCooldownMs?: number;
  /** Maximum cooldown cap in ms (default: 180_000) */
  maxCooldownMs?: number;
  /** Cooldown for 404/unavailable model names in ms (default: 300_000) */
  notFoundCooldownMs?: number;
  /** Clock provider for deterministic unit tests */
  nowFn?: () => number;
}

const DEFAULT_FAILURE_THRESHOLD = 2;
const DEFAULT_BASE_COOLDOWN_MS = 20_000;
const DEFAULT_MAX_COOLDOWN_MS = 180_000;
const DEFAULT_NOT_FOUND_COOLDOWN_MS = 300_000;
const EWMA_ALPHA = 0.3;

export function classifyHttpFailure(status: number): LlmFailureKind {
  if (status === 429 || status === 402) return 'rate_limit';
  if (status === 404) return 'not_found';
  if (status >= 500) return 'server_or_timeout';
  return 'client_error';
}

/**
 * Resilient JSON object parser for LLM structured responses.
 * Handles raw JSON, markdown ```json fences, or stray prefix/suffix text.
 */
export function parseLlmJsonObject(
  rawText: string,
): Record<string, unknown> | null {
  const trimmed = rawText.trim();
  if (!trimmed) return null;

  const tryParse = (candidate: string): Record<string, unknown> | null => {
    try {
      const parsed: unknown = JSON.parse(candidate);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
    } catch {
      // Fall through to next extraction strategy
    }
    return null;
  };

  const direct = tryParse(trimmed);
  if (direct) return direct;

  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch?.[1]) {
    const fenced = tryParse(fenceMatch[1].trim());
    if (fenced) return fenced;
  }

  const firstBrace = trimmed.indexOf('{');
  const lastBrace = trimmed.lastIndexOf('}');
  if (firstBrace >= 0 && lastBrace > firstBrace) {
    return tryParse(trimmed.slice(firstBrace, lastBrace + 1));
  }

  return null;
}

export class LlmCircuitBreaker {
  private readonly endpoints = new Map<string, EndpointHealth>();
  private readonly failureThreshold: number;
  private readonly baseCooldownMs: number;
  private readonly maxCooldownMs: number;
  private readonly notFoundCooldownMs: number;
  private readonly nowFn: () => number;

  constructor(options?: CircuitBreakerOptions) {
    this.failureThreshold =
      options?.failureThreshold ?? DEFAULT_FAILURE_THRESHOLD;
    this.baseCooldownMs = options?.baseCooldownMs ?? DEFAULT_BASE_COOLDOWN_MS;
    this.maxCooldownMs = options?.maxCooldownMs ?? DEFAULT_MAX_COOLDOWN_MS;
    this.notFoundCooldownMs =
      options?.notFoundCooldownMs ?? DEFAULT_NOT_FOUND_COOLDOWN_MS;
    this.nowFn = options?.nowFn ?? (() => Date.now());
  }

  private getOrCreate(key: string): EndpointHealth {
    let entry = this.endpoints.get(key);
    if (!entry) {
      entry = {
        consecutiveFailures: 0,
        tripCount: 0,
        openUntil: 0,
        probeInFlight: false,
        ewmaLatencyMs: null,
        totalSuccesses: 0,
        totalFailures: 0,
        lastErrorAt: 0,
      };
      this.endpoints.set(key, entry);
    }
    return entry;
  }

  getState(key: string): CircuitState {
    const entry = this.endpoints.get(key);
    if (!entry || entry.openUntil === 0) return 'CLOSED';
    if (this.nowFn() < entry.openUntil) return 'OPEN';
    return 'HALF_OPEN';
  }

  /**
   * Checks whether an endpoint may be attempted right now.
   * In HALF_OPEN state, admits only a single concurrent probe.
   */
  tryAcquire(key: string): boolean {
    const state = this.getState(key);
    if (state === 'CLOSED') return true;
    if (state === 'OPEN') return false;

    const entry = this.getOrCreate(key);
    if (entry.probeInFlight) return false;
    entry.probeInFlight = true;
    return true;
  }

  recordSuccess(key: string, latencyMs?: number): void {
    const entry = this.getOrCreate(key);
    entry.consecutiveFailures = 0;
    entry.tripCount = 0;
    entry.openUntil = 0;
    entry.probeInFlight = false;
    entry.totalSuccesses += 1;

    if (
      typeof latencyMs === 'number' &&
      Number.isFinite(latencyMs) &&
      latencyMs >= 0
    ) {
      entry.ewmaLatencyMs =
        entry.ewmaLatencyMs === null
          ? latencyMs
          : Math.round(
              entry.ewmaLatencyMs * (1 - EWMA_ALPHA) + latencyMs * EWMA_ALPHA,
            );
    }
  }

  recordFailure(key: string, kind: LlmFailureKind): void {
    const now = this.nowFn();
    const entry = this.getOrCreate(key);
    const wasProbe = entry.probeInFlight;
    entry.probeInFlight = false;
    entry.totalFailures += 1;
    entry.lastErrorAt = now;

    if (kind === 'client_error') {
      return;
    }

    entry.consecutiveFailures += 1;

    if (kind === 'not_found') {
      entry.tripCount += 1;
      entry.openUntil = now + this.notFoundCooldownMs;
      return;
    }

    const shouldTrip =
      wasProbe ||
      kind === 'rate_limit' ||
      entry.consecutiveFailures >= this.failureThreshold;

    if (shouldTrip) {
      const exponent = Math.min(4, entry.tripCount);
      const base =
        kind === 'rate_limit'
          ? Math.max(this.baseCooldownMs, 25_000)
          : this.baseCooldownMs;
      const cooldown = Math.min(
        this.maxCooldownMs,
        base * Math.pow(2, exponent),
      );
      entry.tripCount += 1;
      entry.openUntil = now + cooldown;
    }
  }

  /**
   * Orders candidate models for a provider:
   * 1. Healthy (CLOSED) models first — preserving primary priority unless a
   *    model has severe EWMA latency (> 6s and > 2.5x slower than a healthy peer)
   *    or recent consecutive failure.
   * 2. HALF_OPEN probe-eligible models next.
   * 3. OPEN models skipped; if ALL models are OPEN, falls back to the single
   *    candidate whose cooldown expires earliest so traffic is never deadlocked.
   */
  selectOrderedModels(provider: string, models: string[]): string[] {
    if (models.length <= 1) {
      const only = models[0];
      if (!only) return [];
      const key = `${provider}:${only}`;
      return this.tryAcquire(key) ? [only] : [only];
    }

    const healthy: {
      model: string;
      idx: number;
      latency: number | null;
      failures: number;
    }[] = [];
    const halfOpen: string[] = [];
    const openCandidates: { model: string; openUntil: number }[] = [];

    for (let idx = 0; idx < models.length; idx += 1) {
      const model = models[idx];
      const key = `${provider}:${model}`;
      const state = this.getState(key);
      const entry = this.endpoints.get(key);

      if (state === 'CLOSED') {
        healthy.push({
          model,
          idx,
          latency: entry?.ewmaLatencyMs ?? null,
          failures: entry?.consecutiveFailures ?? 0,
        });
      } else if (state === 'HALF_OPEN') {
        if (this.tryAcquire(key)) {
          halfOpen.push(model);
        }
      } else {
        openCandidates.push({
          model,
          openUntil: entry?.openUntil ?? Infinity,
        });
      }
    }

    if (healthy.length > 1) {
      const knownLatencies = healthy
        .map((h) => h.latency)
        .filter((l): l is number => l !== null);
      const fastestLatency =
        knownLatencies.length > 0 ? Math.min(...knownLatencies) : null;

      healthy.sort((a, b) => {
        // Demote models with an active unrecovered failure behind clean peers
        if (a.failures !== b.failures) return a.failures - b.failures;
        // Demote severely degraded slow models (>6s and >2.5x slower than fastest healthy peer)
        const aSlow =
          fastestLatency !== null &&
          a.latency !== null &&
          a.latency > 6_000 &&
          a.latency > fastestLatency * 2.5;
        const bSlow =
          fastestLatency !== null &&
          b.latency !== null &&
          b.latency > 6_000 &&
          b.latency > fastestLatency * 2.5;
        if (aSlow !== bSlow) return aSlow ? 1 : -1;

        // Bandit Latency-Reliability utility scoring when telemetry exists across models
        const aEntry = this.endpoints.get(`${provider}:${a.model}`);
        const bEntry = this.endpoints.get(`${provider}:${b.model}`);
        const aTotal =
          (aEntry?.totalSuccesses ?? 0) + (aEntry?.totalFailures ?? 0);
        const bTotal =
          (bEntry?.totalSuccesses ?? 0) + (bEntry?.totalFailures ?? 0);
        if (aTotal >= 3 && bTotal >= 3) {
          const totalAll = Math.max(6, aTotal + bTotal);
          const util = (
            entry: EndpointHealth | undefined,
            total: number,
            lat: number | null,
          ) => {
            const sr = (entry?.totalSuccesses ?? 1) / Math.max(1, total);
            const ucbExplore =
              0.08 * Math.sqrt((2 * Math.log(totalAll)) / Math.max(1, total));
            const speedBonus = lat
              ? Math.max(0, 1 - lat / 12_000) * 0.15
              : 0.08;
            return sr + ucbExplore + speedBonus;
          };
          const diff =
            util(bEntry, bTotal, b.latency) - util(aEntry, aTotal, a.latency);
          if (Math.abs(diff) > 0.04) return diff;
        }

        return a.idx - b.idx;
      });
    }

    const ordered = [...healthy.map((h) => h.model), ...halfOpen];
    if (ordered.length > 0) return ordered;

    // All endpoints are currently OPEN: allow the soonest-recovering one as
    // a graceful last-resort probe instead of failing without trying.
    openCandidates.sort((a, b) => a.openUntil - b.openUntil);
    return openCandidates[0] ? [openCandidates[0].model] : [];
  }

  getSnapshot(): Record<
    string,
    {
      state: CircuitState;
      consecutiveFailures: number;
      ewmaLatencyMs: number | null;
      totalSuccesses: number;
      totalFailures: number;
    }
  > {
    const out: Record<
      string,
      {
        state: CircuitState;
        consecutiveFailures: number;
        ewmaLatencyMs: number | null;
        totalSuccesses: number;
        totalFailures: number;
      }
    > = {};
    for (const [key, entry] of this.endpoints.entries()) {
      out[key] = {
        state: this.getState(key),
        consecutiveFailures: entry.consecutiveFailures,
        ewmaLatencyMs: entry.ewmaLatencyMs,
        totalSuccesses: entry.totalSuccesses,
        totalFailures: entry.totalFailures,
      };
    }
    return out;
  }

  reset(): void {
    this.endpoints.clear();
  }
}

/**
 * Process-wide shared circuit breaker instance used by AiService,
 * VoiceTutorService, and PlacementTestService so an outage on one model
 * immediately protects all AI features across Haru Japanese.
 */
export const sharedLlmCircuitBreaker = new LlmCircuitBreaker();
