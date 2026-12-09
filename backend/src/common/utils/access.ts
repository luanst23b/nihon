import type { PlanTier, Role } from '@prisma/client';

export type AccessTier = 'GUEST' | 'FREE' | 'PRO' | 'ADMIN';

export interface AccessActor {
  role?: Role | 'STUDENT' | 'ADMIN' | null;
  plan?: PlanTier | 'FREE' | 'PRO' | null;
}

export function hasProAccess(actor?: AccessActor | null): boolean {
  if (!actor) return false;
  return actor.role === 'ADMIN' || actor.plan === 'PRO';
}

export function isProBillingEnabled(): boolean {
  return process.env.ENABLE_PRO_BILLING === 'true';
}

export function resolveAccessTier(actor?: AccessActor | null): AccessTier {
  if (!actor) return 'GUEST';
  if (actor.role === 'ADMIN') return 'ADMIN';
  if (actor.plan === 'PRO') return 'PRO';
  return 'FREE';
}
