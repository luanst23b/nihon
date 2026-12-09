import { hasProAccess, resolveAccessTier } from './access';

describe('Access tier hierarchy (GUEST -> FREE -> PRO -> ADMIN)', () => {
  it('resolves effective access tier accurately', () => {
    expect(resolveAccessTier(null)).toBe('GUEST');
    expect(resolveAccessTier({ role: 'STUDENT', plan: 'FREE' })).toBe('FREE');
    expect(resolveAccessTier({ role: 'STUDENT', plan: 'PRO' })).toBe('PRO');
    expect(resolveAccessTier({ role: 'ADMIN', plan: 'FREE' })).toBe('ADMIN');
  });

  it('grants Pro access only to PRO and ADMIN accounts', () => {
    expect(hasProAccess(null)).toBe(false);
    expect(hasProAccess({ role: 'STUDENT', plan: 'FREE' })).toBe(false);
    expect(hasProAccess({ role: 'STUDENT', plan: 'PRO' })).toBe(true);
    expect(hasProAccess({ role: 'ADMIN', plan: 'FREE' })).toBe(true);
  });
});
