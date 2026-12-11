export interface GrammarTierMeta {
  tier: 1 | 2 | 3;
  label: string;
  badgeClassName: string;
}

/**
 * Returns Bamboo Scholar pill metadata for pedagogical grammar difficulty tiers:
 * 1 = Cơ bản, 2 = Ứng dụng, 3 = Nâng cao.
 */
export function getGrammarTierMeta(difficulty?: number | null): GrammarTierMeta {
  if (difficulty === 3) {
    return {
      tier: 3,
      label: 'Nâng cao',
      badgeClassName: 'border-[#e2b3aa] bg-[#fae8e3] text-[#b33022]',
    };
  }
  if (difficulty === 2) {
    return {
      tier: 2,
      label: 'Ứng dụng',
      badgeClassName: 'border-[#d1b479] bg-[#f6ebd0] text-[#7e541c]',
    };
  }
  return {
    tier: 1,
    label: 'Cơ bản',
    badgeClassName: 'border-[#a8c0a8] bg-[#e6efe5] text-[#2a543d]',
  };
}

