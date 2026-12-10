export type RoleplayCategory = 'free' | 'life' | 'office' | 'interview';

export interface RoleplaySuggestedReply {
  jp: string;
  romaji: string;
  vi: string;
}

export interface RoleplayTurnScript {
  match?: RegExp;
  jpReply: string;
  romaji: string;
  viMeaning: string;
  coachingTip: string;
  suggestedReplies: RoleplaySuggestedReply[];
}

export interface RoleplayScenarioDefinition<TId extends string = string> {
  id: TId;
  category: RoleplayCategory;
  categoryLabel: string;
  level: 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
  title: string;
  setting: string;
  roleAi: string;
  roleUser: string;
  missionVi: string;
  keyVocab: string[];
  opener: RoleplayTurnScript;
  turns: RoleplayTurnScript[];
}

export interface RoleplayScenarioPublic<TId extends string = string> {
  id: TId;
  category: RoleplayCategory;
  categoryLabel: string;
  level: 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
  title: string;
  setting: string;
  roleAi: string;
  roleUser: string;
  missionVi: string;
  keyVocab: string[];
  opener: RoleplayTurnScript;
}
