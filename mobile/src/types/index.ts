export type Role = 'STUDENT' | 'ADMIN';
export type PlanTier = 'FREE' | 'PRO';
export type JlptLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
export type ProgressStatus = 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';

export interface ApiMeta {
  page?: number;
  limit?: number;
  total?: number;
  totalPages?: number;
  locked?: boolean;
}

export interface ApiEnvelope<T> {
  data: T;
  meta?: ApiMeta;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string | null;
  avatarUrl?: string | null;
  role: Role;
  plan: PlanTier;
  proExpiresAt?: string | null;
  jlptLevel: JlptLevel;
  streakDays: number;
  aiMemoryNote?: string | null;
  createdAt?: string;
}

export interface FuriganaSegment {
  text: string;
  reading?: string;
}

export interface DialogueLine {
  speaker: string;
  gender?: 'female' | 'male';
  segments: FuriganaSegment[];
  romaji?: string;
  meaningVi: string;
}

export interface DialogueScene {
  id: string;
  title: string;
  context: string;
  lines: DialogueLine[];
}

export interface LessonPassage {
  titleJp: string;
  titleVi: string;
  topicTag: string;
  paragraphs: {
    jp: string;
    vi: string;
  }[];
}

export interface LessonContent {
  objectives?: string[];
  dialogue?: DialogueLine[];
  dialogues?: DialogueScene[];
  passage?: LessonPassage;
  cultureTip?: string;
}

export interface Course {
  id: string;
  level: JlptLevel;
  title: string;
  slug: string;
  description: string | null;
  order: number;
  lessons: {
    id: string;
    slug: string;
    title: string;
    summary: string | null;
    isPro: boolean;
    order: number;
    _count?: { vocabulary: number; grammar: number };
  }[];
}

export interface KanjiRadicalInfo {
  id: string;
  char: string;
  variants?: string;
  sinoVi: string;
  meaningVi: string;
  strokeCount: number;
}

export interface KanjiLessonRef {
  id: string;
  order: number;
  title: string;
  slug: string;
}

export interface KanjiFiltersResponse {
  lessons: (KanjiLessonRef & {
    level: JlptLevel;
    kanjiCount: number;
  })[];
  radicals: (KanjiRadicalInfo & {
    kanjiCount: number;
  })[];
}

export interface LessonFilterEntry {
  id: string;
  order: number;
  title: string;
  slug: string;
  level: JlptLevel;
  isPro: boolean;
  locked: boolean;
  vocabCount?: number;
  grammarCount?: number;
}

export interface LessonFiltersResponse {
  lessons: LessonFilterEntry[];
}

export interface Kanji {
  id: string;
  char: string;
  onyomi: string;
  kunyomi: string;
  sinoVi: string;
  meaningVi: string;
  strokeCount: number;
  strokesSvg: string[] | null;
  mnemonicVi?: string | null;
  level: JlptLevel;
  radical?: KanjiRadicalInfo;
  lessons?: KanjiLessonRef[];
  vocabulary?: {
    id: string;
    word: string;
    reading: string;
    meaningVi: string;
  }[];
}

export interface Vocabulary {
  id: string;
  word: string;
  reading: string;
  romaji: string | null;
  sinoVi: string | null;
  meaningVi: string;
  exampleJp: string | null;
  exampleVi: string | null;
  audioUrl: string | null;
  pitchPattern?: string | null;
  level: JlptLevel;
  orderIndex?: number;
  lessonId: string | null;
  lesson?: {
    id: string;
    title: string;
    slug: string;
    order?: number;
    isPro?: boolean;
  } | null;
  locked?: boolean;
  kanji?: Kanji[];
}

export interface GrammarExercise {
  id: string;
  type: 'CHOICE' | 'FILL_BLANK';
  prompt: string;
  hint?: string | null;
  options: string[];
  order: number;
  grammar?: {
    id: string;
    pattern: string;
    meaningVi: string;
    level: JlptLevel;
    isPro: boolean;
  };
}

export interface Grammar {
  id: string;
  pattern: string;
  meaningVi: string;
  explanation: string;
  structure: string | null;
  examples: { jp: string; furigana?: string; vi: string }[];
  level: JlptLevel;
  isPro: boolean;
  orderIndex?: number;
  difficulty?: 1 | 2 | 3 | number;
  lessonId: string | null;
  lesson?: {
    id: string;
    title: string;
    slug: string;
    order?: number;
    isPro?: boolean;
  } | null;
  _count?: { exercises: number };
  locked?: boolean;
  exercises?: GrammarExercise[];
}

export interface LessonComment {
  id: string;
  body: string;
  createdAt: string;
  user: { id: string; name: string | null; avatarUrl?: string | null };
  replies?: LessonComment[];
}

export interface LessonDetail {
  id: string;
  slug: string;
  title: string;
  summary: string | null;
  content: LessonContent;
  audioUrl: string | null;
  isPro: boolean;
  locked?: boolean;
  isLocked?: boolean;
  order: number;
  totalVocabularyCount?: number;
  totalGrammarCount?: number;
  totalExerciseCount?: number;
  lessonTest?: {
    id: string;
    title: string;
    timeLimit: number;
    isPro: boolean;
    _count: { questions: number };
  } | null;
  nextLessons?: {
    id: string;
    slug: string;
    title: string;
    isPro: boolean;
    order: number;
  }[];
  course: { id: string; title: string; level: JlptLevel; slug: string };
  vocabulary: Vocabulary[];
  grammar: Grammar[];
  comments: LessonComment[];
  userProgress?: { status: ProgressStatus; completedAt: string | null } | null;
}

export interface SrsCard {
  id: string;
  userId: string;
  vocabId: string;
  ease: number;
  interval: number;
  repetitions: number;
  lapses: number;
  stability?: number;
  difficulty?: number;
  state?: string;
  reps?: number;
  lastReviewedAt?: string | null;
  dueDate: string;
  vocabulary: Vocabulary;
}

export interface TestSummary {
  id: string;
  title: string;
  description: string | null;
  level: JlptLevel;
  type: string;
  timeLimit: number;
  isPro: boolean;
  lesson?: { id: string; slug: string; title: string; order: number } | null;
  _count: { questions: number };
}

export interface TestQuestion {
  id: string;
  prompt: string;
  promptFurigana: string | null;
  options: string[];
  order: number;
}

export interface TestDetail {
  id: string;
  title: string;
  description: string | null;
  level: JlptLevel;
  type: string;
  timeLimit: number;
  isPro: boolean;
  questions: TestQuestion[];
}

export interface TestGradeResult {
  attemptId: string;
  score: number;
  totalQuestions: number;
  correctCount: number;
  results: {
    questionId: string;
    selected: string;
    correctAnswer: string;
    isCorrect: boolean;
    explanation: string | null;
  }[];
}

export interface RewardBadge {
  id: string;
  stickerId: string;
  title: string;
  desc: string;
  rewardXp: number;
  rewardSakura: number;
  progress: number;
  target: number;
  unlocked: boolean;
}

export interface ProgressSummary {
  streakDays: number;
  jlptLevel: JlptLevel;
  completedLessons: number;
  totalLessons: number;
  learnedVocab: number;
  dueVocab: number;
  avgQuizScore: number;
  recentAttempts: {
    id: string;
    score: number;
    correctCount: number;
    totalQuestions: number;
    finishedAt: string;
    test: { title: string; level: JlptLevel };
  }[];
  weeklyChart: {
    date: string;
    reviewed: number;
    accuracy: number;
    quizAvg: number;
  }[];
  dailyGoal?: {
    todayMinutes: number;
    targetMinutes: number;
    pct: number;
    todayActive?: boolean;
    streakDays: number;
    weekDays: {
      label: string;
      dayOfMonth: number;
      dateKey: string;
      done: boolean;
      isToday: boolean;
    }[];
    streakCalendar?: {
      label: string;
      dayOfMonth: number;
      dateKey: string;
      done: boolean;
      isToday: boolean;
    }[];
  };
  rewards?: {
    xp: number;
    sakuraCoins: number;
    rankLevel: number;
    rankTitle: string;
    nextRankXp: number;
    unlockedCount: number;
    totalBadges: number;
    badges: RewardBadge[];
  };
}

export interface ProPlanOption {
  code: 'PRO_MONTHLY' | 'PRO_YEARLY';
  name: string;
  priceVnd: number;
  durationDays: number;
  badge?: string;
  features: string[];
}

export interface SubscriptionOrder {
  id: string;
  planCode: string;
  amountVnd: number;
  paymentMethod: string;
  status: 'PENDING' | 'ACTIVE' | 'CANCELLED' | 'EXPIRED';
  transferCode: string;
  sepayTransactionId?: string | null;
  gateway?: string | null;
  referenceCode?: string | null;
  note?: string | null;
  paidAt?: string | null;
  createdAt: string;
  user?: {
    id: string;
    email: string;
    name: string | null;
    avatarUrl?: string | null;
    plan: PlanTier;
  };
}

export type RoleplayCategory = 'free' | 'life' | 'office' | 'interview';

export interface RoleplaySuggestedReply {
  jp: string;
  romaji: string;
  vi: string;
}

export interface PronunciationCheck {
  aspect: string;
  ok: boolean;
  tip: string;
}

export interface PronunciationFeedback {
  overallScore: number;
  summaryVi: string;
  checks: PronunciationCheck[];
}

export interface RoleplayScenarioOption {
  id: string;
  category: RoleplayCategory;
  categoryLabel: string;
  level: JlptLevel;
  title: string;
  setting: string;
  roleAi: string;
  roleUser: string;
  missionVi: string;
  keyVocab: string[];
  opener: {
    jpReply: string;
    romaji: string;
    viMeaning: string;
    coachingTip?: string;
    suggestedReplies: RoleplaySuggestedReply[];
  };
}

export interface WeaknessItem {
  kind: 'vocab' | 'grammar';
  title: string;
  subtitle: string;
  detail: string;
  reason: string;
  score: number;
  level: string;
  lessonSlug?: string | null;
}

export interface LearnerWeaknessSummary {
  targetLevel: JlptLevel;
  weakVocabCount: number;
  weakTestQuestionsCount: number;
  topWeaknesses: WeaknessItem[];
  weakPatterns: string[];
  focusAdviceVi: string;
  activityStats?: {
    gamesPlayed: number;
    avgGameAccuracy: number;
    avgReactionMs: number | null;
    recommendedDifficulty: 'easy' | 'medium' | 'hard';
  };
}

export interface RemedialDrillItem {
  id: string;
  source: 'srs' | 'quiz' | 'grammar';
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  hint?: string;
}

export interface RemedialDrillResponse {
  title: string;
  targetLevel: JlptLevel;
  focusSummaryVi: string;
  items: RemedialDrillItem[];
}

export interface AiListeningLine {
  speaker: string;
  gender: 'female' | 'male';
  jp: string;
  romaji: string;
  vi: string;
}

export interface AiListeningQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface AiListeningExercise {
  id: string;
  title: string;
  level: JlptLevel;
  topic: string;
  speakers: string[];
  dialogue: AiListeningLine[];
  usedVocab: { word: string; reading: string; meaningVi: string }[];
  questions: AiListeningQuestion[];
  provider: string;
}

export interface AdaptiveQuestionItem {
  id: string;
  prompt: string;
  promptFurigana: string | null;
  options: string[];
  tier: 1 | 2 | 3;
  categoryLabel: string;
}

export interface AdaptiveTestStartResponse {
  sessionId: string;
  level: JlptLevel;
  totalQuestions: number;
  currentIndex: number;
  currentTier: 1 | 2 | 3;
  estimatedTheta: number;
  question: AdaptiveQuestionItem;
}

export interface AdaptiveAnswerFeedback {
  questionId: string;
  prompt: string;
  selected: string;
  correctAnswer: string;
  isCorrect: boolean;
  explanation: string | null;
  tier: 1 | 2 | 3;
  categoryLabel: string;
}

export interface AdaptiveTestAnswerResponse {
  sessionId: string;
  finished: boolean;
  level?: JlptLevel;
  answeredCount: number;
  totalQuestions: number;
  correctCount?: number;
  scorePercent?: number;
  estimatedTheta: number;
  estimatedPassProbability?: number;
  readinessVerdictVi?: string;
  tierStats?: {
    tier: 1 | 2 | 3;
    label: string;
    total: number;
    correct: number;
  }[];
  weakAreas?: string[];
  results?: AdaptiveAnswerFeedback[];
  lastResult?: AdaptiveAnswerFeedback;
  nextQuestion: AdaptiveQuestionItem | null;
}

export interface JlptReadinessSummary {
  level: JlptLevel;
  readinessScore: number;
  estimatedPassProbability: number;
  authenticated: boolean;
  totalTests?: number;
  breakdown: {
    completedLessons: number;
    totalLessons: number;
    lessonsPct: number;
    masteredVocab: number;
    totalVocab: number;
    vocabPct: number;
    quizAvg: number;
    attemptCount: number;
  };
  adviceVi: string;
}

export interface DailyPlanHighlight {
  label: string;
  detail: string;
  href: string;
}

export interface YesterdayRecap {
  dateKey: string;
  hadActivity: boolean;
  summaryVi: string;
  stats: {
    lessonsCompleted: number;
    srsReviewed: number;
    quizzesTaken: number;
    avgScore: number | null;
  };
  highlights: DailyPlanHighlight[];
}

export interface DailyPlanTask {
  id: string;
  kind: 'srs' | 'lesson' | 'kanji' | 'remedy' | 'quiz' | 'listening';
  tag: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  doneToday: boolean;
  href: string;
  ctaLabel: string;
}

export interface PersonalizedDailyPlan {
  todayKey: string;
  userName: string;
  jlptLevel: JlptLevel;
  streakDays: number;
  completedTotal: number;
  totalLessons: number;
  dailyTargetMinutes?: number;
  plannedTotalMinutes?: number;
  completedMinutes?: number;
  totalEstimatedMinutes: number;
  completedTasksCount: number;
  learnerHeadlineVi: string;
  senseiAdviceVi: string;
  aiInsights?: {
    accuracyPct: number;
    avgResponseMs: number | null;
    gamesPlayed: number;
    weakTopics: string[];
    recommendedDifficulty: 'easy' | 'medium' | 'hard';
    adaptiveSummaryVi: string;
  };
  yesterdayRecap: YesterdayRecap;
  todayTasks: DailyPlanTask[];
}

export interface ReadingVocabNote {
  word: string;
  reading: string;
  meaning: string;
  jlpt?: string;
}

export interface ReadingGrammarNote {
  pattern: string;
  meaning: string;
  nuance: string;
}

export interface ReadingLevelProgress {
  level: JlptLevel;
  total: number;
  completed: number;
}

export interface ReadingPassageSummary {
  id: string;
  slug: string;
  level: JlptLevel;
  orderIndex: number;
  isPro?: boolean;
  locked?: boolean;
  lengthType: 'MEDIUM' | 'LONG' | string;
  title: string;
  titleVi: string;
  topic: string;
  estimatedMinutes: number;
  charCount: number;
  questionCount: number;
  userProgress: {
    completed: boolean;
    bestScore: number;
    lastAttemptAt: string;
  } | null;
}

export interface ReadingQuestionPublic {
  id: string;
  orderIndex: number;
  questionJa: string;
  questionVi: string;
  options: string[];
}

export interface ReadingPassageDetail {
  id: string;
  slug: string;
  level: JlptLevel;
  orderIndex: number;
  isPro?: boolean;
  locked?: boolean;
  lengthType: 'MEDIUM' | 'LONG' | string;
  title: string;
  titleVi: string;
  topic: string;
  estimatedMinutes: number;
  charCount: number;
  contentRuby: string;
  paragraphsRuby: string[];
  paragraphsVi: string[];
  vocabNotes: ReadingVocabNote[];
  grammarNotes: ReadingGrammarNote[];
  questions: ReadingQuestionPublic[];
  userProgress: {
    completed: boolean;
    bestScore: number;
    lastAttemptAt: string;
  } | null;
}

export interface ReadingQuestionGraded {
  questionId: string;
  orderIndex: number;
  selectedIndex: number | null;
  correctIndex: number;
  isCorrect: boolean;
  explanationVi: string;
  evidenceQuote: string;
}

export interface ReadingSubmitResult {
  slug: string;
  correctCount: number;
  totalQuestions: number;
  score: number;
  passed: boolean;
  paragraphsVi: string[];
  results: ReadingQuestionGraded[];
}

export interface TranslationTargetGrammar {
  pattern: string;
  meaning: string;
  usageNote: string;
}

export interface TranslationCoreVocab {
  word: string;
  reading: string;
  meaning: string;
}

export interface TranslationSetSummary {
  id: string;
  slug: string;
  level: JlptLevel;
  orderIndex: number;
  isPro?: boolean;
  locked?: boolean;
  difficulty: number;
  title: string;
  topic: string;
  description: string;
  targetGrammar: TranslationTargetGrammar[];
  totalItems: number;
  completedItems: number;
  setCompleted: boolean;
}

export interface TranslationHintVocab {
  vi: string;
  ja: string;
  reading: string;
}

export interface TranslationItemPublic {
  id: string;
  orderIndex: number;
  difficulty: number;
  vietnamesePrompt: string;
  contextNote: string;
  focusGrammar: string;
  hintVocab: TranslationHintVocab[];
  userProgress: {
    score: number;
    passed: boolean;
    userAnswer: string | null;
  } | null;
}

export interface TranslationSetDetail {
  id: string;
  slug: string;
  level: JlptLevel;
  orderIndex: number;
  isPro?: boolean;
  locked?: boolean;
  difficulty: number;
  title: string;
  topic: string;
  description: string;
  targetGrammar: TranslationTargetGrammar[];
  coreVocab: TranslationCoreVocab[];
  totalItems: number;
  passedItemsCount: number;
  setCompleted: boolean;
  items: TranslationItemPublic[];
}

export interface TranslationSampleAnswer {
  ja: string;
  ruby: string;
  note?: string;
}

export interface TranslationBreakdownChunk {
  chunk: string;
  reading: string;
  role: string;
  explanationVi: string;
}

export interface TranslationAiFeedback {
  fallbackUsed: boolean;
  noticeVi?: string;
  score?: number;
  accuracyVi?: string;
  grammarVi?: string;
  naturalnessVi?: string;
  correctedJa?: string;
  correctedRuby?: string;
  overallCommentVi?: string;
  provider?: string;
}

export interface TranslationCheckResult {
  itemId: string;
  orderIndex: number;
  matchScore: number;
  layer1Score: number;
  status: 'EXACT' | 'GOOD' | 'PARTIAL' | 'NEEDS_WORK';
  passed: boolean;
  matchedTokens: string[];
  missingHints: string[];
  matchedSampleIndex: number;
  sampleAnswers: TranslationSampleAnswer[];
  breakdown: TranslationBreakdownChunk[];
  explanationVi: string;
  aiFeedback: TranslationAiFeedback | null;
  setProgress: {
    passedItemsCount: number;
    totalItems: number;
    setCompleted: boolean;
  } | null;
}

export interface VoiceQuotaStatus {
  used: number;
  limit: number;
  remaining: number;
  plan: PlanTier;
  upgradeSuggested: boolean;
}

export interface VoiceMission {
  id: number;
  titleVi: string;
  completed: boolean;
}

export interface VoiceTutorTurnResponse {
  sessionId: string;
  isOpening: boolean;
  transcript: string;
  detectedLevel: JlptLevel;
  proficiencyScore: number;
  levelChange: 'up' | 'down' | 'same';
  replyJa: string;
  replyVi: string;
  pronunciationScore: number | null;
  pronunciationTip: string | null;
  correction: {
    hasError: boolean;
    wrongSegment: string;
    correctedSegment: string;
    explanationVi: string;
    nativeAlternative: string;
  } | null;
  suggestedReply: {
    ja: string;
    reading: string;
    vi: string;
  };
  vocabHints: { word: string; reading: string; meaningVi: string }[];
  missions: VoiceMission[];
  voiceQuota: VoiceQuotaStatus;
  provider: 'gemini' | 'haru-voice-engine';
}

export interface PlacementMcqItem {
  id: string;
  skill: 'grammar_vocab' | 'reading' | 'listening';
  tier: JlptLevel;
  weight: number;
  passageTitle?: string;
  passageJp?: string;
  audioScriptJa?: string;
  speechRate?: number;
  promptVi: string;
  promptJp?: string;
  options: string[];
  grammarTag: string;
}

export interface PlacementReport {
  detectedLevel: JlptLevel;
  overallScore: number;
  skillScores: {
    grammarVocab: number;
    reading: number;
    listening: number;
    speakingWriting: number;
  };
  tierBreakdown: Record<JlptLevel, number>;
  spokenTranscript: string;
  levelSummaryVi: string;
  strengthsVi: string[];
  weaknessesVi: string[];
  pronunciationFeedbackVi: string;
  recommendedFocusVi: string;
  recommendedLessons: {
    slug: string;
    title: string;
    order: number;
    summary: string | null;
    isPro: boolean;
  }[];
  provider: 'gemini' | 'psychometric-engine';
  assessedAt: string;
}

export interface MobileEntitlement {
  plan: PlanTier;
  isPro: boolean;
  billingEnforced: boolean;
  proExpiresAt: string | null;
  provider: string;
  iapConfigured: boolean;
  products: {
    monthly: string;
    yearly: string;
  };
}

export interface PlacementStatus {
  completed: boolean;
  dismissed: boolean;
  needsPlacementPrompt: boolean;
  currentLevel: JlptLevel;
  latestReport: PlacementReport | null;
}

export interface UniversalDictionaryExample {
  jp: string;
  reading: string;
  vi: string;
}

export interface UniversalDictionaryEntry {
  query: string;
  found: boolean;
  source: 'curated' | 'database' | 'morphological-analyzer' | 'ai-gemini';
  kind: 'VOCAB' | 'GRAMMAR' | 'KANJI' | 'PHRASE';
  headword: string;
  reading: string;
  romaji: string;
  sinoVi: string;
  jlptLevel: string;
  posOrCategory: string;
  meaningVi: string;
  structure: string;
  inflectionNote: string;
  explanationVi: string;
  conjugationSeed: string;
  examples: UniversalDictionaryExample[];
}

export interface AccountRulesResponse {
  account: {
    id: string;
    email: string;
    name: string | null;
    avatarUrl?: string | null;
    plan: PlanTier;
    isPro: boolean;
    proExpiresAt: string | null;
    jlptLevel: JlptLevel;
    streakDays: number;
    aiMemoryNote: string | null;
    hasPassword: boolean;
    createdAt: string;
  };
  quotas: {
    aiChat: {
      used: number;
      limit: number;
      remaining: number;
      plan: string;
      resetAfterSeconds: number;
      proBillingEnabled: boolean;
    } | null;
    voiceTutor: VoiceQuotaStatus | null;
  };
  rules: {
    passwordMinLength: number;
    passwordRequirementVi: string;
    maxFailedLoginAttempts: number;
    lockoutMinutes: number;
    freeLessonAccessVi: string;
    proLessonAccessVi: string;
    aiDailyFreeLimit: number;
    aiDailyProLimit: number;
    voiceDailyFreeLimit: number;
    voiceDailyProLimit: number;
    ttsMemberMaxChars: number;
    quotaResetNoteVi: string;
    proBillingEnabled: boolean;
  };
  policies: {
    id: string;
    title: string;
    summary: string;
  }[];
}

export interface RoleplayScenarioPublic {
  id: string;
  category: string;
  categoryLabel: string;
  level: JlptLevel;
  title: string;
  setting: string;
  roleAi: string;
  roleUser: string;
  missionVi: string;
  keyVocab: string[];
  opener: string;
}

export interface WeaknessItem {
  topic: string;
  source: string;
  detailVi: string;
  severity: number;
}

export interface LearnerWeaknessSummary {
  targetLevel: JlptLevel;
  weakVocabCount: number;
  weakTestQuestionsCount: number;
  topWeaknesses: WeaknessItem[];
  weakPatterns: string[];
  focusAdviceVi: string;
  activityStats?: {
    gamesPlayed: number;
    avgGameAccuracy: number;
    avgReactionMs: number | null;
    recommendedDifficulty: 'easy' | 'medium' | 'hard';
  };
}

export interface RemedialDrillItem {
  id: string;
  source: 'srs' | 'quiz' | 'grammar';
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  hint?: string;
}

export interface RemedialDrillResponse {
  title: string;
  targetLevel: JlptLevel;
  focusSummaryVi: string;
  items: RemedialDrillItem[];
}

export interface AiListeningLine {
  speaker: string;
  gender: 'female' | 'male';
  jp: string;
  romaji: string;
  vi: string;
}

export interface AiListeningQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface AiListeningExercise {
  id: string;
  title: string;
  level: JlptLevel;
  topic: string;
  speakers: string[];
  dialogue: AiListeningLine[];
  usedVocab: { word: string; reading: string; meaningVi: string }[];
  questions: AiListeningQuestion[];
  provider: string;
}

export interface LessonCelebration {
  newlyCompleted: boolean;
  lessonOrder: number;
  lessonTitle: string;
  xpEarned: number;
  sakuraEarned: number;
  streakDays: number;
  completedTotal: number;
  badge: {
    id: string;
    stickerId: string;
    title: string;
    desc: string;
  };
}

export interface LeaderboardEntry {
  rank: number;
  id: string;
  displayName: string;
  avatarUrl?: string | null;
  jlptLevel: JlptLevel;
  isPro: boolean;
  streakDays: number;
  completedLessons: number;
  learnedVocab: number;
  xp: number;
  masteryScore?: number;
  rankTitle?: string;
  accuracyPct?: number;
  gamesPassed?: number;
  isMe: boolean;
}

export interface LeaderboardResponse {
  levelFilter: JlptLevel | 'ALL';
  totalUsers: number;
  entries: LeaderboardEntry[];
  myRank: LeaderboardEntry | null;
  formulaVi: string;
}

export type CognitiveSkillKey =
  | 'VOCAB'
  | 'GRAMMAR'
  | 'KANJI'
  | 'READING'
  | 'TRANSLATION'
  | 'LISTENING'
  | 'SPEAKING';

export interface BktSkillSnapshot {
  skill: CognitiveSkillKey;
  labelVi: string;
  masteryProb: number;
  masteryPct: number;
  attemptsCount: number;
  daysSinceLastPractice: number | null;
  status: 'STRONG' | 'GROWING' | 'NEEDS_FOCUS' | 'UNEXPLORED';
  trendAdviceVi: string;
}

export interface CognitiveLearnerProfile {
  targetLevel: JlptLevel;
  glicko2: {
    rating: number;
    ratingDeviation: number;
    volatility: number;
    estimatedJlpt: JlptLevel;
    confidencePct: number;
    percentileEstimate: number;
  };
  skills: BktSkillSnapshot[];
  overallMasteryPct: number;
  examReadinessPct: number;
  predictedRetentionPct: number;
  leechCardsCount: number;
  dueCardsCount: number;
  studyConsistencyScore: number;
  topWeakSkills: CognitiveSkillKey[];
  nextBestActions: {
    actionId: string;
    titleVi: string;
    reasonVi: string;
    href: string;
    ucbScore: number;
    expectedGainPerMin: number;
    estimatedMinutes: number;
    priorityTag: string;
  }[];
  diagnosisVi: string;
  algorithmsUsed: string[];
  generatedAt: string;
}

export interface SrsMemoryForecast {
  totalCards: number;
  dueNow: number;
  leechCount: number;
  personalMultiplier: number;
  recommendedDailyNewCards: number;
  todayRetentionPct: number;
  forecastDays: {
    dayOffset: number;
    dateKey: string;
    dueCount: number;
    projectedRetentionPct: number;
  }[];
  adviceVi: string;
}


