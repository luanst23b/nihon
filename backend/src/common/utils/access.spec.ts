import {
  hasProAccess,
  isProBillingEnabled,
  normalizeUserPlan,
  resolveAccessTier,
} from './access';

describe('Access tier hierarchy (GUEST -> FREE -> PRO -> ADMIN)', () => {
  const originalBillingFlag = process.env.ENABLE_PRO_BILLING;

  afterEach(() => {
    if (originalBillingFlag === undefined) {
      delete process.env.ENABLE_PRO_BILLING;
    } else {
      process.env.ENABLE_PRO_BILLING = originalBillingFlag;
    }
  });

  it('resolves effective access tier accurately and enforces proExpiresAt > now', () => {
    const futureDate = new Date(Date.now() + 86_400_000);
    const pastDate = new Date(Date.now() - 86_400_000);

    expect(resolveAccessTier(null)).toBe('GUEST');
    expect(resolveAccessTier({ role: 'STUDENT', plan: 'FREE' })).toBe('FREE');
    expect(
      resolveAccessTier({
        role: 'STUDENT',
        plan: 'PRO',
        proExpiresAt: futureDate,
      }),
    ).toBe('PRO');
    expect(
      resolveAccessTier({
        role: 'STUDENT',
        plan: 'PRO',
        proExpiresAt: pastDate,
      }),
    ).toBe('FREE');
    expect(resolveAccessTier({ role: 'ADMIN', plan: 'FREE' })).toBe('ADMIN');
    expect(normalizeUserPlan('PRO', pastDate)).toBe('FREE');
    expect(normalizeUserPlan('PRO', futureDate)).toBe('PRO');
  });

  it('grants Pro access only to active PRO and ADMIN accounts', () => {
    const futureDate = new Date(Date.now() + 86_400_000);
    const pastDate = new Date(Date.now() - 86_400_000);

    expect(hasProAccess(null)).toBe(false);
    expect(hasProAccess({ role: 'STUDENT', plan: 'FREE' })).toBe(false);
    expect(hasProAccess({ role: 'STUDENT', plan: 'PRO' })).toBe(true);
    expect(
      hasProAccess({ role: 'STUDENT', plan: 'PRO', proExpiresAt: futureDate }),
    ).toBe(true);
    expect(
      hasProAccess({ role: 'STUDENT', plan: 'PRO', proExpiresAt: pastDate }),
    ).toBe(false);
    expect(hasProAccess({ role: 'ADMIN', plan: 'FREE' })).toBe(true);
  });

  it('defaults Pro billing to enabled unless explicitly set to false', () => {
    delete process.env.ENABLE_PRO_BILLING;
    expect(isProBillingEnabled()).toBe(true);

    process.env.ENABLE_PRO_BILLING = 'true';
    expect(isProBillingEnabled()).toBe(true);

    process.env.ENABLE_PRO_BILLING = 'false';
    expect(isProBillingEnabled()).toBe(false);
  });
});
