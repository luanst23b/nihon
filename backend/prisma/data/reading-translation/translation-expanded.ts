import { JlptLevel } from '@prisma/client';
import { buildTranslationItem, type CompactTransItemInput } from './translation-helpers';
import { TRANSLATION_N1_DATA } from './translation-n1.data';
import { TRANSLATION_N2_DATA } from './translation-n2.data';
import { TRANSLATION_N3_DATA } from './translation-n3.data';
import { TRANSLATION_N4_DATA } from './translation-n4.data';
import { TRANSLATION_N5_DATA } from './translation-n5.data';
import { EXTRA_ITEMS_N1_BY_SLUG, EXTRA_SETS_N1 } from './translation-extra-n1.data';
import { EXTRA_ITEMS_N2_BY_SLUG, EXTRA_SETS_N2 } from './translation-extra-n2.data';
import { EXTRA_ITEMS_N3_BY_SLUG, EXTRA_SETS_N3 } from './translation-extra-n3.data';
import { EXTRA_ITEMS_N4_BY_SLUG, EXTRA_SETS_N4 } from './translation-extra-n4.data';
import { EXTRA_ITEMS_N5_BY_SLUG, EXTRA_SETS_N5 } from './translation-extra-n5.data';
import type { TranslationSetSeed } from './types';

function mergeTranslationLevelSets(
  baseSets: TranslationSetSeed[],
  extraBySlug: Record<string, CompactTransItemInput[]>,
  extraSets: TranslationSetSeed[],
): TranslationSetSeed[] {
  const upgradedBase = baseSets.map((set) => {
    const extraInputs = extraBySlug[set.slug] ?? [];
    const nextOrderStart = set.items.length + 1;
    const builtExtras = extraInputs.map((input, idx) =>
      buildTranslationItem(nextOrderStart + idx, input),
    );
    return {
      ...set,
      items: [...set.items, ...builtExtras],
    };
  });

  return [...upgradedBase, ...extraSets].sort((a, b) => a.orderIndex - b.orderIndex);
}

export const TRANSLATION_N5_EXPANDED = mergeTranslationLevelSets(
  TRANSLATION_N5_DATA,
  EXTRA_ITEMS_N5_BY_SLUG,
  EXTRA_SETS_N5,
);

export const TRANSLATION_N4_EXPANDED = mergeTranslationLevelSets(
  TRANSLATION_N4_DATA,
  EXTRA_ITEMS_N4_BY_SLUG,
  EXTRA_SETS_N4,
);

export const TRANSLATION_N3_EXPANDED = mergeTranslationLevelSets(
  TRANSLATION_N3_DATA,
  EXTRA_ITEMS_N3_BY_SLUG,
  EXTRA_SETS_N3,
);

export const TRANSLATION_N2_EXPANDED = mergeTranslationLevelSets(
  TRANSLATION_N2_DATA,
  EXTRA_ITEMS_N2_BY_SLUG,
  EXTRA_SETS_N2,
);

export const TRANSLATION_N1_EXPANDED = mergeTranslationLevelSets(
  TRANSLATION_N1_DATA,
  EXTRA_ITEMS_N1_BY_SLUG,
  EXTRA_SETS_N1,
);

export function getExpandedTranslationGroups(): {
  level: JlptLevel;
  items: TranslationSetSeed[];
}[] {
  return [
    { level: JlptLevel.N5, items: TRANSLATION_N5_EXPANDED },
    { level: JlptLevel.N4, items: TRANSLATION_N4_EXPANDED },
    { level: JlptLevel.N3, items: TRANSLATION_N3_EXPANDED },
    { level: JlptLevel.N2, items: TRANSLATION_N2_EXPANDED },
    { level: JlptLevel.N1, items: TRANSLATION_N1_EXPANDED },
  ];
}

