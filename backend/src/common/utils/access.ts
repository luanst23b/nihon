import type { PlanTier, Role } from '@prisma/client';

export type AccessTier = 'GUEST' | 'FREE' | 'PRO' | 'ADMIN';

export interface AccessActor {
  role?: Role | 'STUDENT' | 'ADMIN' | null;
  plan?: PlanTier | 'FREE' | 'PRO' | null;
  proExpiresAt?: Date | string | null;
}

export function isProExpired(
  proExpiresAt?: Date | string | null,
  nowMs: number = Date.now(),
): boolean {
  if (!proExpiresAt) return false;
  const ms =
    proExpiresAt instanceof Date
      ? proExpiresAt.getTime()
      : new Date(proExpiresAt).getTime();
  return Number.isFinite(ms) && ms <= nowMs;
}

export function normalizeUserPlan(
  plan?: PlanTier | 'FREE' | 'PRO' | null,
  proExpiresAt?: Date | string | null,
  nowMs: number = Date.now(),
): 'FREE' | 'PRO' {
  if (plan !== 'PRO') return 'FREE';
  return isProExpired(proExpiresAt, nowMs) ? 'FREE' : 'PRO';
}

export function hasProAccess(actor?: AccessActor | null): boolean {
  if (!actor) return false;
  if (actor.role === 'ADMIN') return true;
  return normalizeUserPlan(actor.plan, actor.proExpiresAt) === 'PRO';
}

export function isProBillingEnabled(): boolean {
  return process.env.ENABLE_PRO_BILLING !== 'false';
}

export function resolveAccessTier(actor?: AccessActor | null): AccessTier {
  if (!actor) return 'GUEST';
  if (actor.role === 'ADMIN') return 'ADMIN';
  if (normalizeUserPlan(actor.plan, actor.proExpiresAt) === 'PRO') {
    return 'PRO';
  }
  return 'FREE';
}
