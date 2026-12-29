import { apiClient } from '@/src/lib/api-client';
import type { MobileUser } from '@/src/stores/auth-store';
import type {
  AccountRulesResponse,
  AdaptiveTestAnswerResponse,
  AdaptiveTestStartResponse,
  AiListeningExercise,
  ApiEnvelope,
  CognitiveLearnerProfile,
  Course,
  Grammar,
  GrammarExercise,
  JlptLevel,
  JlptReadinessSummary,
  Kanji,
  KanjiFiltersResponse,
  LeaderboardResponse,
  LearnerWeaknessSummary,
  LessonCelebration,
  LessonDetail,
  MobileEntitlement,
  PersonalizedDailyPlan,
  PlacementMcqItem,
  PlacementReport,
  PlacementStatus,
  ProgressSummary,
  ProPlanOption,
  ReadingLevelProgress,
  ReadingPassageDetail,
  ReadingPassageSummary,
  ReadingSubmitResult,
  RemedialDrillResponse,
  RoleplayScenarioPublic,
  SrsCard,
  SrsMemoryForecast,
  TestDetail,
  TestGradeResult,
  TestSummary,
  TranslationCheckResult,
  TranslationSetDetail,
  TranslationSetSummary,
  UniversalDictionaryEntry,
  UserProfile,
  Vocabulary,
  VoiceQuotaStatus,
  VoiceTutorTurnResponse,
} from '@/src/types';

async function getData<T>(url: string, params?: Record<string, unknown>) {
  const res = await apiClient.get<ApiEnvelope<T>>(url, { params });
  return res.data.data;
}

async function getEnvelope<T>(url: string, params?: Record<string, unknown>) {
  const res = await apiClient.get<ApiEnvelope<T>>(url, { params });
  return res.data;
}

async function postData<T>(url: string, body?: unknown) {
  const res = await apiClient.post<ApiEnvelope<T>>(url, body);
  return res.data.data;
}

async function patchData<T>(url: string, body?: unknown) {
  const res = await apiClient.patch<ApiEnvelope<T>>(url, body);
  return res.data.data;
}

async function deleteData<T>(url: string) {
  const res = await apiClient.delete<ApiEnvelope<T>>(url);
  return res.data.data;
}

export interface AuthResponsePayload {
  accessToken: string;
  refreshToken?: string;
  user: MobileUser;
  isNewUser?: boolean;
  provider?: 'google' | 'apple';
}

export interface SocialAuthConfigPayload {
  googleEnabled: boolean;
  googleRelayEnabled: boolean;
  googleWebClientId: string | null;
  googleRelayStartUrl?: string | null;
  appleEnabled: boolean;
}

export const haruApi = {
  // --- Auth & Account ---
  login: (email: string, password: string) =>
    postData<AuthResponsePayload>('/auth/login', { email, password }),
  register: (payload: {
    email: string;
    password: string;
    name?: string;
    jlptLevel?: JlptLevel;
    acceptedPrivacy?: boolean;
  }) => postData<AuthResponsePayload>('/auth/register', payload),
  getSocialConfig: () => getData<SocialAuthConfigPayload>('/auth/social/config'),
  loginWithGoogle: (payload: {
    idToken?: string;
    code?: string;
    codeVerifier?: string;
    redirectUri?: string;
    acceptedPrivacy?: boolean;
    jlptLevel?: JlptLevel;
  }) => postData<AuthResponsePayload>('/auth/social/google', payload),
  loginWithApple: (payload: {
    identityToken: string;
    nonce?: string;
    fullName?: { givenName?: string | null; familyName?: string | null } | null;
    acceptedPrivacy?: boolean;
    jlptLevel?: JlptLevel;
  }) => postData<AuthResponsePayload>('/auth/social/apple', payload),
  exchangeSocialTicket: (payload: {
    ticket: string;
    acceptedPrivacy?: boolean;
    jlptLevel?: JlptLevel;
  }) => postData<AuthResponsePayload>('/auth/social/exchange', payload),
  completeSocialConsent: (payload: {
    consentToken: string;
    acceptedPrivacy: true;
    jlptLevel?: JlptLevel;
  }) => postData<AuthResponsePayload>('/auth/social/complete-consent', payload),
  refreshToken: (refreshToken: string) =>
    postData<AuthResponsePayload>('/auth/refresh', { refreshToken }),
  logout: (refreshToken?: string | null) =>
    postData<{ loggedOut: boolean }>('/auth/logout', {
      refreshToken: refreshToken || undefined,
    }),
  getMe: () => getData<MobileUser>('/auth/me'),
  getAccountRules: () => getData<AccountRulesResponse>('/users/me/account-rules'),
  updateProfile: (payload: {
    name?: string;
    avatarUrl?: string | null;
    jlptLevel?: JlptLevel;
    aiMemoryNote?: string | null;
  }) => patchData<UserProfile>('/users/me', payload),
  changePassword: (currentPassword: string, newPassword: string) =>
    patchData<{ updated: boolean; message: string }>('/users/me/password', {
      currentPassword,
      newPassword,
    }),
  withdrawConsent: () =>
    postData<{ withdrawn: boolean; message: string }>(
      '/users/me/withdraw-consent',
      {},
    ),
  reportSafety: (payload: {
    targetType: 'AI_CONTENT' | 'USER';
    targetId: string;
    reason: string;
    excerpt?: string;
  }) =>
    postData<{ reported: boolean; reportId: string; message: string }>(
      '/users/safety/report',
      payload,
    ),
  blockUser: (blockedUserId: string) =>
    postData<{ blocked: boolean; blockedUserId: string; message: string }>(
      '/users/safety/block',
      { blockedUserId },
    ),
  getLegalPolicies: () =>
    getData<{
      appName: string;
      effectiveLaw: string;
      breachNotificationSlaHours: number;
      trackingEnabled: boolean;
      privacyPolicyPath: string;
      termsPath: string;
      accountDeletionPath: string;
      supportEmail: string;
      dataCollected: string[];
      permissions: { permission: string; purposeVi: string }[];
    }>('/legal/policies'),
  deleteAccount: () => deleteData<{ deleted: boolean }>('/users/me'),

  // --- Curriculum & Search ---
  getCourses: (level?: JlptLevel) =>
    getData<Course[]>('/courses', level ? { level } : undefined),
  getLesson: (slug: string) => getData<LessonDetail>(`/lessons/${slug}`),
  getVocabulary: (params?: {
    level?: JlptLevel;
    lessonId?: string;
    q?: string;
    page?: number;
    limit?: number;
  }) => getEnvelope<Vocabulary[]>('/vocabulary', params),
  getGrammar: (params?: {
    level?: JlptLevel;
    lessonId?: string;
    q?: string;
    page?: number;
    limit?: number;
  }) => getEnvelope<Grammar[]>('/grammar', params),
  checkGrammarExercise: (exerciseId: string, answer: string) =>
    postData<{
      isCorrect: boolean;
      correctAnswer: string;
      explanation: string;
    }>('/grammar/exercises/check', { exerciseId, answer }),
  getGrammarPractice: (level?: JlptLevel) =>
    getData<GrammarExercise[]>(
      '/grammar/exercises/practice',
      level ? { level } : undefined,
    ),
  universalLookup: async (q: string, type = 'all') => {
    const raw = await getData<{
      vocabulary?: Vocabulary[];
      vocab?: Vocabulary[];
      kanji?: Kanji[];
      grammar?: Grammar[];
    }>('/search', { q, type });
    return {
      vocab: Array.isArray(raw?.vocabulary)
        ? raw.vocabulary
        : Array.isArray(raw?.vocab)
          ? raw.vocab
          : [],
      kanji: Array.isArray(raw?.kanji) ? raw.kanji : [],
      grammar: Array.isArray(raw?.grammar) ? raw.grammar : [],
    };
  },
  lookupUniversalEntry: (q: string, type = 'all') =>
    getData<UniversalDictionaryEntry>('/search/universal', { q, type }),

  // --- Kanji ---
  getKanjiFilters: (level?: JlptLevel) =>
    getData<KanjiFiltersResponse>('/kanji/filters', level ? { level } : undefined),
  getKanjiList: (params?: {
    level?: JlptLevel;
    q?: string;
    lessonId?: string;
    radical?: string;
    page?: number;
    limit?: number;
  }) => getEnvelope<Kanji[]>('/kanji', { ...params, lite: '1' }),
  getKanjiDetail: (id: string) => getData<Kanji>(`/kanji/${id}`),

  // --- SRS & Progress ---
  getDueCards: async (limit = 20): Promise<SrsCard[]> => {
    const raw = await getData<
      | SrsCard[]
      | { cards?: SrsCard[]; stats?: { dueCount: number; totalCards: number } }
    >('/srs/due', { limit });
    return Array.isArray(raw)
      ? raw
      : Array.isArray(raw?.cards)
        ? raw.cards
        : [];
  },
  enrollLessonSrs: (lessonId: string) =>
    postData<{ enrolled: number }>(`/srs/enroll/${lessonId}`),
  getSrsForecast: () => getData<SrsMemoryForecast>('/srs/forecast'),
  enrollLevelSrs: (level: JlptLevel) =>
    postData<{ enrolled: number }>(`/srs/enroll-level/${level}?limit=20`),
  reviewSrsCard: (vocabId: string, quality: 0 | 3 | 4 | 5) =>
    postData<SrsCard>('/srs/review', { vocabId, quality }),
  getProgressSummary: () => getData<ProgressSummary>('/progress/summary'),
  getDailyPlan: () => getData<PersonalizedDailyPlan>('/progress/daily-plan'),
  getLeaderboard: (level?: JlptLevel | 'ALL') =>
    getData<LeaderboardResponse>(
      '/progress/leaderboard',
      level && level !== 'ALL' ? { level } : undefined,
    ),
  completeLesson: (lessonId: string) =>
    postData<{ status: string; celebration?: LessonCelebration | null }>(
      '/progress/complete',
      {
        lessonId,
        status: 'COMPLETED',
      },
    ),
  recordPracticeActivity: (payload: {
    type:
      | 'GAME_OMIKUJI'
      | 'GAME_BACCARAT'
      | 'GAME_CHOHAN'
      | 'GAME_LANTERN'
      | 'GAME_TOWER'
      | 'GAME_GATE'
      | 'VOCAB_CHECKPOINT';
    level: JlptLevel;
    targetId: string;
    score: number;
    passed: boolean;
    avgResponseMs?: number;
    weakItems?: string[];
    strongItems?: string[];
    difficulty?: 'easy' | 'medium' | 'hard';
  }) => postData<{ ok: boolean; id: string }>('/progress/activity', payload),

  // --- Reading & Translation ---
  getReadingPassages: (level?: JlptLevel) =>
    getData<{
      items: ReadingPassageSummary[];
      levelProgress: ReadingLevelProgress[];
    }>('/reading/passages', level ? { level } : undefined),
  getReadingPassage: (slug: string) =>
    getData<ReadingPassageDetail>(`/reading/passages/${slug}`),
  submitReadingPassage: (slug: string, answers: Record<string, number>) =>
    postData<ReadingSubmitResult>(`/reading/passages/${slug}/submit`, {
      answers,
    }),
  getTranslationSets: (level?: JlptLevel) =>
    getData<{
      items: TranslationSetSummary[];
      levelProgress: ReadingLevelProgress[];
    }>(
      '/reading/translation-sets',
      level ? { level } : undefined,
    ),
  getTranslationSet: (slug: string) =>
    getData<TranslationSetDetail>(`/reading/translation-sets/${slug}`),
  checkTranslationItem: (
    itemId: string,
    userAnswer: string,
    useAiReview = false,
  ) =>
    postData<TranslationCheckResult>(`/reading/translation-items/${itemId}/check`, {
      userAnswer,
      useAiReview,
    }),

  // --- Tests & Adaptive IRT ---
  listTests: (level?: JlptLevel) =>
    getData<TestSummary[]>('/tests', level ? { level } : undefined),
  getReadiness: (level: JlptLevel) =>
    getData<JlptReadinessSummary>(`/tests/readiness/${level}`),
  getTestDetail: (testId: string) => getData<TestDetail>(`/tests/${testId}`),
  submitTestAttempt: (
    testId: string,
    answers: { questionId: string; answer: string }[],
  ) => postData<TestGradeResult>(`/tests/${testId}/attempt`, { answers }),
  startAdaptiveTest: (level: JlptLevel, questionCount = 10) =>
    postData<AdaptiveTestStartResponse>('/tests/adaptive/start', {
      level,
      questionCount,
    }),
  answerAdaptiveTest: (sessionId: string, questionId: string, answer: string) =>
    postData<AdaptiveTestAnswerResponse>('/tests/adaptive/answer', {
      sessionId,
      questionId,
      answer,
    }),

  // --- AI Tutor, Voice Tutor & Placement Test ---
  getAiQuota: () =>
    getData<{
      used: number;
      limit: number;
      remaining: number;
      plan: string;
      resetAfterSeconds: number;
      proBillingEnabled: boolean;
    }>('/ai/quota'),
  getVoiceTutorQuota: () => getData<VoiceQuotaStatus>('/ai/voice-tutor/quota'),
  getRoleplayScenarios: () =>
    getData<RoleplayScenarioPublic[]>('/ai/roleplay-scenarios'),
  getAiWeaknesses: () => getData<LearnerWeaknessSummary>('/ai/weaknesses'),
  getCognitiveProfile: () =>
    getData<CognitiveLearnerProfile>('/ai/cognitive-profile'),
  buildRemedialDrill: (payload?: { level?: JlptLevel; focusTopic?: string }) =>
    postData<RemedialDrillResponse>('/ai/remedial-drill', payload ?? {}),
  generateAiListening: (payload?: {
    level?: JlptLevel;
    topic?: string;
    includeWeakWords?: boolean;
  }) => postData<AiListeningExercise>('/ai/listening-generate', payload ?? {}),
  sendVoiceTutorTurn: (payload: {
    sessionId: string;
    lessonId?: string;
    startNew?: boolean;
    audioBase64?: string;
    audioMimeType?: string;
    userSpeech?: string;
    durationMs?: number;
    speechPace?: 'slow' | 'normal' | 'natural';
    coachFocus?: 'conversation' | 'pronunciation';
    targetLevel?: JlptLevel;
    scenarioId?: string;
  }) => postData<VoiceTutorTurnResponse>('/ai/voice-tutor/turn', payload),
  chatWithSensei: (payload: {
    message: string;
    history?: { role: 'user' | 'assistant'; content: string }[];
  }) =>
    postData<{ reply: string; provider: string }>('/ai/chat', payload),
  getPlacementQuestions: () =>
    getData<{
      mcqItems: PlacementMcqItem[];
      writingPrompt: { titleVi: string; instructionVi: string };
      speakingPrompt: { titleVi: string; promptJa: string; promptReading: string; promptVi: string };
    }>('/ai/placement-test/questions'),
  getPlacementStatus: () =>
    getData<PlacementStatus>('/ai/placement-test/status'),
  dismissPlacementTest: () =>
    postData<{ dismissed: boolean }>('/ai/placement-test/dismiss'),
  submitPlacementTest: (payload: {
    answers: Record<string, number>;
    writtenText?: string;
    spokenText?: string;
    spokenAudioBase64?: string;
    spokenAudioMimeType?: string;
  }) => postData<PlacementReport>('/ai/placement-test/submit', payload),

  // --- Mobile Entitlement & Billing ---
  getPlans: () => getData<ProPlanOption[]>('/billing/plans'),
  getMobileEntitlement: () => getData<MobileEntitlement>('/billing/entitlement'),
  syncMobileBilling: () =>
    postData<MobileEntitlement>('/billing/revenuecat/sync', {}),
};

