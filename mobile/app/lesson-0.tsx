import { router, useLocalSearchParams } from 'expo-router';
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Grid3X3,
  HelpCircle,
  Layers,
  PenTool,
  RotateCcw,
  Shuffle,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react-native';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HaruBackButton } from '@/src/components/study/HaruBackButton';
import { SkiaKanjiPad } from '@/src/components/study/SkiaKanjiPad';
import { SpeakButton } from '@/src/components/study/SpeakButton';
import { Badge, Button, Card, Progress, Text } from '@/src/components/ui';
import {
  HIRAGANA_DAKUTEN_ROWS,
  HIRAGANA_SEION_ROWS,
  HIRAGANA_YOON_ROWS,
  KANA_RULES,
  KATAKANA_DAKUTEN_ROWS,
  KATAKANA_SEION_ROWS,
  KATAKANA_YOON_ROWS,
  type KanaRow,
} from '@/src/data/japanese-handbook';
import {
  buildLessonZeroQuiz,
  getLessonZeroFlashcards,
  getLessonZeroWriteItems,
  KANA_SEION_CARDS,
  LESSON_ZERO_ALL_NUMBERS,
  type LessonZeroQuizItem,
} from '@/src/data/lesson-zero';
import { speakJapaneseText } from '@/src/lib/audio';
import { playCelebrationFanfare } from '@/src/lib/celebration-sound';
import {
  hapticError,
  hapticLight,
  hapticSelection,
  hapticSuccess,
} from '@/src/lib/haptics';
import {
  loadLessonZeroProgress,
  saveLessonZeroProgress,
} from '@/src/lib/lesson-zero-progress';
import { shuffleItems } from '@/src/lib/utils';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';

type LessonZeroTab = 'table' | 'flashcard' | 'write' | 'quiz';
type TableSection = 'hiragana' | 'katakana' | 'numbers';
type FlashcardScope = 'all' | 'hiragana' | 'katakana' | 'numbers';
type WriteScript = 'hiragana' | 'katakana' | 'numbers';
type QuizScope = 'hiragana' | 'katakana' | 'mixed' | 'numbers';
type QuizStyle = 'choice' | 'recall';

const TABS: {
  id: LessonZeroTab;
  label: string;
  icon: typeof Grid3X3;
}[] = [
  { id: 'table', label: 'Hira · Kata · Số', icon: Grid3X3 },
  { id: 'flashcard', label: 'Flashcard', icon: Layers },
  { id: 'write', label: 'Tập viết', icon: PenTool },
  { id: 'quiz', label: 'Kiểm tra thẻ', icon: HelpCircle },
];

export default function LessonZeroScreen() {
  const { tokens, isDark } = useHaruTheme();
  const params = useLocalSearchParams<{ tab?: string }>();
  const cardShadow = isDark ? {} : HARU_CARD_SHADOW;

  const initialTab: LessonZeroTab =
    params.tab === 'flashcard' ||
    params.tab === 'write' ||
    params.tab === 'quiz'
      ? params.tab
      : 'table';

  const [activeTab, setActiveTab] = useState<LessonZeroTab>(initialTab);

  // === Tab 1: Hira / Kata / Số đếm ===
  const [tableSection, setTableSection] = useState<TableSection>('hiragana');
  const [selectedKanaChar, setSelectedKanaChar] = useState<string>('あ');
  const [activeSpokenKey, setActiveSpokenKey] = useState<string | null>(null);

  // === Tab 2: Flashcard (Flatcard lật 3D) ===
  const [fcScope, setFcScope] = useState<FlashcardScope>('all');
  const [fcOrder, setFcOrder] = useState<number[]>([]);
  const [fcIndex, setFcIndex] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);
  const [fcMastered, setFcMastered] = useState<Record<string, boolean>>({});
  const flipProgress = useSharedValue(0);

  // === Tab 3: Tập viết ===
  const [writeScript, setWriteScript] = useState<WriteScript>('hiragana');
  const [writeIndex, setWriteIndex] = useState(0);
  const [practicedWriteIds, setPracticedWriteIds] = useState<
    Record<string, boolean>
  >({});
  const [bestQuizPct, setBestQuizPct] = useState(0);

  useEffect(() => {
    void loadLessonZeroProgress().then((saved) => {
      setFcMastered(saved.masteredFlashcards);
      setPracticedWriteIds(saved.practicedWrites);
      setBestQuizPct(saved.bestQuizPct);
    });
  }, []);

  // === Tab 4: Kiểm tra chữ cái bằng Flashcard ===
  const [quizScope, setQuizScope] = useState<QuizScope>('hiragana');
  const [quizStyle, setQuizStyle] = useState<QuizStyle>('choice');
  const [quizCards, setQuizCards] = useState<LessonZeroQuizItem[]>(() =>
    buildLessonZeroQuiz('hiragana', 12),
  );
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizSelectedOption, setQuizSelectedOption] = useState<string | null>(
    null,
  );
  const [quizRecallRevealed, setQuizRecallRevealed] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizMissedIds, setQuizMissedIds] = useState<string[]>([]);
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizShowAudioOnly, setQuizShowAudioOnly] = useState(false);
  const [quizStreak, setQuizStreak] = useState(0);

  const selectedKanaMeta = useMemo(() => {
    return (
      KANA_SEION_CARDS.find(
        (k) =>
          k.hiragana === selectedKanaChar || k.katakana === selectedKanaChar,
      ) ?? KANA_SEION_CARDS[0]
    );
  }, [selectedKanaChar]);

  const rawFlashcards = useMemo(
    () => getLessonZeroFlashcards(fcScope),
    [fcScope],
  );

  const orderedFlashcards = useMemo(() => {
    if (fcOrder.length === rawFlashcards.length) {
      return fcOrder.map((idx) => rawFlashcards[idx]).filter(Boolean);
    }
    return rawFlashcards;
  }, [fcOrder, rawFlashcards]);

  const currentFlashcard =
    orderedFlashcards[fcIndex % Math.max(1, orderedFlashcards.length)];

  const writeItems = useMemo(
    () => getLessonZeroWriteItems(writeScript),
    [writeScript],
  );
  const activeWriteItem =
    writeItems[writeIndex % Math.max(1, writeItems.length)] ?? writeItems[0];

  const currentQuizCard = quizCards[quizIdx];

  const frontFlipStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(flipProgress.value, [0, 1], [0, 180]);
    return {
      transform: [{ perspective: 1100 }, { rotateY: `${rotateY}deg` }],
      backfaceVisibility: 'hidden',
    };
  });

  const backFlipStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(flipProgress.value, [0, 1], [180, 360]);
    return {
      transform: [{ perspective: 1100 }, { rotateY: `${rotateY}deg` }],
      backfaceVisibility: 'hidden',
    };
  });

  const triggerSpeak = (key: string, jpText: string) => {
    hapticLight();
    setActiveSpokenKey(key);
    void speakJapaneseText(jpText);
    setTimeout(() => {
      setActiveSpokenKey((curr) => (curr === key ? null : curr));
    }, 850);
  };

  const toggleFlashcardFlip = () => {
    hapticLight();
    const next = !fcFlipped;
    setFcFlipped(next);
    flipProgress.value = withTiming(next ? 1 : 0, { duration: 280 });
  };

  const setFlashcardPos = (nextIndex: number) => {
    const max = orderedFlashcards.length;
    if (max === 0) return;
    const bounded = ((nextIndex % max) + max) % max;
    setFcIndex(bounded);
    setFcFlipped(false);
    flipProgress.value = 0;
  };

  const changeFlashcardScope = (nextScope: FlashcardScope) => {
    hapticSelection();
    setFcScope(nextScope);
    setFcOrder([]);
    setFcIndex(0);
    setFcFlipped(false);
    flipProgress.value = 0;
  };

  const shuffleFlashcards = () => {
    hapticSelection();
    const indices = rawFlashcards.map((_, i) => i);
    setFcOrder(shuffleItems(indices));
    setFcIndex(0);
    setFcFlipped(false);
    flipProgress.value = 0;
  };

  const jumpToWriteChar = (
    char: string,
    targetScript: WriteScript = 'hiragana',
  ) => {
    hapticSelection();
    const targetList = getLessonZeroWriteItems(targetScript);
    const idx = targetList.findIndex((item) => item.char === char);
    setWriteScript(targetScript);
    setWriteIndex(idx >= 0 ? idx : 0);
    setActiveTab('write');
  };

  const advanceWriteItem = (markPracticed: boolean) => {
    if (!activeWriteItem) return;
    if (markPracticed) {
      setPracticedWriteIds((prev) => {
        const nextWrites = { ...prev, [activeWriteItem.id]: true };
        void saveLessonZeroProgress({
          masteredFlashcards: fcMastered,
          practicedWrites: nextWrites,
          bestQuizPct,
        });
        return nextWrites;
      });
    }
    const nextIdx = (writeIndex + 1) % writeItems.length;
    setWriteIndex(nextIdx);
    const nextChar = writeItems[nextIdx];
    if (nextChar) {
      void speakJapaneseText(nextChar.audioText);
    }
  };

  const startNewQuiz = (
    nextScope: QuizScope = quizScope,
    customCards?: LessonZeroQuizItem[],
  ) => {
    hapticSelection();
    const cards = customCards ?? buildLessonZeroQuiz(nextScope, 12);
    setQuizScope(nextScope);
    setQuizCards(cards);
    setQuizIdx(0);
    setQuizSelectedOption(null);
    setQuizRecallRevealed(false);
    setQuizScore(0);
    setQuizMissedIds([]);
    setQuizFinished(false);
    setQuizStreak(0);
    if (cards[0]) {
      void speakJapaneseText(cards[0].promptAudio);
    }
  };

  const handleSelectQuizOption = (opt: string) => {
    if (!currentQuizCard || quizSelectedOption !== null) return;
    setQuizSelectedOption(opt);
    const isCorrect = opt === currentQuizCard.correctAnswer;
    if (isCorrect) {
      hapticSuccess();
      setQuizScore((s) => s + 1);
      setQuizStreak((st) => st + 1);
    } else {
      hapticError();
      setQuizStreak(0);
      setQuizMissedIds((prev) =>
        prev.includes(currentQuizCard.id) ? prev : [...prev, currentQuizCard.id],
      );
    }
    void speakJapaneseText(currentQuizCard.promptAudio);
  };

  const handleRecallJudge = (known: boolean) => {
    if (!currentQuizCard) return;
    if (known) {
      hapticSuccess();
      setQuizScore((s) => s + 1);
      setQuizStreak((st) => st + 1);
    } else {
      hapticError();
      setQuizStreak(0);
      setQuizMissedIds((prev) =>
        prev.includes(currentQuizCard.id) ? prev : [...prev, currentQuizCard.id],
      );
    }
    advanceQuizCard(known ? 1 : 0);
  };

  const advanceQuizCard = (justAddedScore = 0) => {
    if (quizIdx + 1 >= quizCards.length) {
      const finalScore = quizScore + justAddedScore;
      const accuracy =
        quizCards.length > 0 ? finalScore / quizCards.length : 0;
      const pct = Math.round(accuracy * 100);
      const nextBest = Math.max(bestQuizPct, pct);
      setBestQuizPct(nextBest);
      void saveLessonZeroProgress({
        masteredFlashcards: fcMastered,
        practicedWrites: practicedWriteIds,
        bestQuizPct: nextBest,
      });
      setQuizFinished(true);
      if (accuracy >= 0.8) {
        void playCelebrationFanfare(true);
      }
      return;
    }
    const nextIdx = quizIdx + 1;
    setQuizIdx(nextIdx);
    setQuizSelectedOption(null);
    setQuizRecallRevealed(false);
    if (quizCards[nextIdx]) {
      void speakJapaneseText(quizCards[nextIdx].promptAudio);
    }
  };

  const renderKanaMatrix = (
    rows: KanaRow[],
    sectionId: string,
    cols: number,
    isKatakana: boolean,
  ) => (
    <View className="gap-1.5">
      {rows.map((row) => (
        <View key={`${sectionId}-${row.rowLabel}`} className="flex-row gap-1.5">
          {Array.from({ length: cols }).map((_, colIdx) => {
            const cell = row.cells[colIdx] ?? null;
            if (!cell) {
              return (
                <View
                  key={`${sectionId}-${row.rowLabel}-empty-${colIdx}`}
                  className="flex-1"
                />
              );
            }
            const cellKey = `${sectionId}-${cell.kana}`;
            const lit = activeSpokenKey === cellKey;
            const selected =
              (isKatakana && selectedKanaMeta.katakana === cell.kana) ||
              (!isKatakana && selectedKanaMeta.hiragana === cell.kana);

            return (
              <Pressable
                key={cellKey}
                onPress={() => {
                  triggerSpeak(cellKey, cell.kana);
                  if (KANA_SEION_CARDS.some((k) => k.hiragana === cell.kana || k.katakana === cell.kana)) {
                    setSelectedKanaChar(cell.kana);
                  }
                }}
                style={{
                  flex: 1,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 12,
                  borderWidth: lit || selected ? 1.5 : 1,
                  borderColor: lit
                    ? tokens.primary
                    : selected
                      ? tokens.primary
                      : tokens.border,
                  backgroundColor: lit
                    ? tokens.primaryTint
                    : selected
                      ? isDark
                        ? '#1C3028'
                        : '#EFF7F4'
                      : tokens.card,
                  paddingVertical: 9,
                  paddingHorizontal: 2,
                }}
              >
                <Text
                  className="font-jp-bold text-[18px]"
                  style={{
                    color: lit || selected ? tokens.primary : tokens.textPrimary,
                  }}
                >
                  {cell.kana}
                </Text>
                <Text
                  numberOfLines={1}
                  className="font-sans-semibold text-[10px]"
                  style={{
                    color: lit || selected ? tokens.primary : tokens.textSecondary,
                  }}
                >
                  {cell.romaji}
                </Text>
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );

  const fcMasteredCount = Object.values(fcMastered).filter(Boolean).length;
  const practicedWriteCount = Object.values(practicedWriteIds).filter(
    Boolean,
  ).length;
  const missedQuizItems = quizCards.filter((q) => quizMissedIds.includes(q.id));

  return (
    <SafeAreaView
      edges={['top']}
      className="flex-1"
      style={{ backgroundColor: tokens.background }}
    >
      {/* Header */}
      <View
        className="px-4 pb-3 pt-2"
        style={{
          borderBottomWidth: 1,
          borderBottomColor: tokens.border,
          backgroundColor: tokens.background,
        }}
      >
        <View className="flex-row items-center gap-3">
          <HaruBackButton />
          <View className="flex-1">
            <Text
              numberOfLines={1}
              className="font-sans-bold text-[17px]"
              style={{ color: tokens.textPrimary }}
            >
              Bài 00: Chữ cái &amp; Số đếm
            </Text>
            <Text
              numberOfLines={1}
              className="text-xs"
              style={{ color: tokens.textSecondary }}
            >
              Hiragana · Katakana · Số đếm · Flashcard · Tập viết
            </Text>
          </View>
          <Pressable
            onPress={() => {
              hapticLight();
              router.push('/handbook');
            }}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 4,
              borderRadius: 9999,
              backgroundColor: tokens.primaryTint,
              paddingHorizontal: 10,
              paddingVertical: 6,
            }}
          >
            <BookOpen size={13} color={tokens.primary} />
            <Text
              className="font-sans-bold text-[11px]"
              style={{ color: tokens.primary }}
            >
              Sổ tay
            </Text>
          </Pressable>
        </View>

        {/* Top 4 Segment Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8, paddingTop: 12 }}
        >
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <Pressable
                key={t.id}
                testID={`tab-${t.id}`}
                onPress={() => {
                  hapticSelection();
                  setActiveTab(t.id);
                }}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 6,
                  borderRadius: 9999,
                  borderWidth: active ? 0 : 1,
                  borderColor: tokens.border,
                  backgroundColor: active ? tokens.primary : tokens.card,
                  paddingHorizontal: 13,
                  paddingVertical: 8,
                }}
              >
                <Icon
                  size={14}
                  color={active ? '#FFFFFF' : tokens.textSecondary}
                />
                <Text
                  className="font-sans-bold text-xs"
                  style={{ color: active ? '#FFFFFF' : tokens.textPrimary }}
                >
                  {t.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingBottom: 148, gap: 14 }}
      >
        {/* === TAB 1: BẢNG HIRAGANA, KATAKANA & SỐ ĐẾM === */}
        {activeTab === 'table' && (
          <>
            <View className="flex-row gap-2">
              {(
                [
                  { id: 'hiragana', label: 'Hiragana (あ)' },
                  { id: 'katakana', label: 'Katakana (ア)' },
                  { id: 'numbers', label: 'Số đếm (0–1 vạn)' },
                ] as const
              ).map((sec) => {
                const active = tableSection === sec.id;
                return (
                  <Pressable
                    key={sec.id}
                    onPress={() => {
                      hapticSelection();
                      setTableSection(sec.id);
                    }}
                    style={{
                      flex: 1,
                      alignItems: 'center',
                      borderRadius: 12,
                      backgroundColor: active
                        ? tokens.primary
                        : tokens.warmSand,
                      paddingVertical: 9,
                      paddingHorizontal: 6,
                    }}
                  >
                    <Text
                      numberOfLines={1}
                      className="font-sans-bold text-[11px]"
                      style={{
                        color: active ? '#FFFFFF' : tokens.textPrimary,
                      }}
                    >
                      {sec.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {tableSection !== 'numbers' ? (
              <>
                {/* Selected Kana Spotlight Card */}
                <Card className="gap-3 p-4">
                  <View className="flex-row items-center justify-between gap-3">
                    <View className="flex-row items-center gap-3 flex-1">
                      <View
                        style={{
                          width: 60,
                          height: 60,
                          borderRadius: 16,
                          backgroundColor: tokens.primaryTint,
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Text
                          className="font-jp-bold text-[34px]"
                          style={{ color: tokens.primary }}
                        >
                          {tableSection === 'hiragana'
                            ? selectedKanaMeta.hiragana
                            : selectedKanaMeta.katakana}
                        </Text>
                      </View>
                      <View className="flex-1 gap-0.5">
                        <View className="flex-row flex-wrap items-center gap-1.5">
                          <Badge variant="matcha">
                            <Text>{selectedKanaMeta.romaji}</Text>
                          </Badge>
                          <Badge variant="gold">
                            <Text>
                              {tableSection === 'hiragana'
                                ? `Kata: ${selectedKanaMeta.katakana}`
                                : `Hira: ${selectedKanaMeta.hiragana}`}
                            </Text>
                          </Badge>
                          <Badge variant="outline">
                            <Text>
                              {tableSection === 'hiragana'
                                ? selectedKanaMeta.hiraStrokes
                                : selectedKanaMeta.kataStrokes}{' '}
                              nét
                            </Text>
                          </Badge>
                        </View>
                        <Text
                          className="font-jp-bold text-xs"
                          style={{ color: tokens.textPrimary }}
                        >
                          {tableSection === 'hiragana'
                            ? selectedKanaMeta.exampleHira
                            : selectedKanaMeta.exampleKata}{' '}
                          · {selectedKanaMeta.exampleMeaningVi}
                        </Text>
                      </View>
                    </View>
                    <SpeakButton
                      text={
                        tableSection === 'hiragana'
                          ? selectedKanaMeta.hiragana
                          : selectedKanaMeta.katakana
                      }
                      compact
                    />
                  </View>

                  <Text
                    className="text-xs leading-relaxed"
                    style={{ color: tokens.textSecondary }}
                  >
                    {selectedKanaMeta.tipVi}
                  </Text>

                  <View className="flex-row gap-2">
                    <Button
                      size="sm"
                      variant="default"
                      className="flex-1"
                      onPress={() =>
                        jumpToWriteChar(
                          tableSection === 'hiragana'
                            ? selectedKanaMeta.hiragana
                            : selectedKanaMeta.katakana,
                          tableSection === 'hiragana'
                            ? 'hiragana'
                            : 'katakana',
                        )
                      }
                    >
                      <PenTool size={14} color="#FFFFFF" />
                      <Text>Tập viết chữ này</Text>
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onPress={() => {
                        hapticSelection();
                        setFcScope(
                          tableSection === 'hiragana'
                            ? 'hiragana'
                            : 'katakana',
                        );
                        setFcOrder([]);
                        setFcIndex(0);
                        setFcFlipped(false);
                        flipProgress.value = 0;
                        setActiveTab('flashcard');
                      }}
                    >
                      <Layers size={14} color={tokens.textPrimary} />
                      <Text>Học Flashcard</Text>
                    </Button>
                  </View>
                </Card>

                {/* Seion 46 Grid */}
                <Card className="gap-3 p-4">
                  <View className="flex-row items-center justify-between">
                    <Text variant="h3">
                      {tableSection === 'hiragana'
                        ? 'Bảng chữ mềm Hiragana (46 âm)'
                        : 'Bảng chữ cứng Katakana (46 âm)'}
                    </Text>
                    <Badge variant="matcha">
                      <Text>Chạm để nghe</Text>
                    </Badge>
                  </View>
                  {renderKanaMatrix(
                    tableSection === 'hiragana'
                      ? HIRAGANA_SEION_ROWS
                      : KATAKANA_SEION_ROWS,
                    `seion-${tableSection}`,
                    5,
                    tableSection === 'katakana',
                  )}
                </Card>

                {/* Dakuten */}
                <Card className="gap-3 p-4">
                  <Text variant="h3">
                    Âm đục &amp; Bán âm đục (゛ / ゜ · 25 âm)
                  </Text>
                  {renderKanaMatrix(
                    tableSection === 'hiragana'
                      ? HIRAGANA_DAKUTEN_ROWS
                      : KATAKANA_DAKUTEN_ROWS,
                    `dakuten-${tableSection}`,
                    5,
                    tableSection === 'katakana',
                  )}
                </Card>

                {/* Yoon */}
                <Card className="gap-3 p-4">
                  <Text variant="h3">Âm ghép (拗音 · 33 âm)</Text>
                  {renderKanaMatrix(
                    tableSection === 'hiragana'
                      ? HIRAGANA_YOON_ROWS
                      : KATAKANA_YOON_ROWS,
                    `yoon-${tableSection}`,
                    3,
                    tableSection === 'katakana',
                  )}
                </Card>

                {/* Kana Rules */}
                <Card className="gap-2.5 p-4">
                  <Text variant="h3">Quy tắc Âm ngắt &amp; Trường âm</Text>
                  {KANA_RULES.map((rule) => (
                    <View
                      key={rule.title}
                      style={{
                        borderRadius: 12,
                        backgroundColor: tokens.exampleBg,
                        padding: 11,
                        gap: 6,
                      }}
                    >
                      <Text
                        className="font-sans-bold text-xs"
                        style={{ color: tokens.primary }}
                      >
                        {rule.title}
                      </Text>
                      <Text
                        className="text-xs"
                        style={{ color: tokens.textSecondary }}
                      >
                        {rule.desc}
                      </Text>
                      <View className="flex-row flex-wrap gap-1.5">
                        {rule.examples.map((ex) => (
                          <Pressable
                            key={ex.jp}
                            onPress={() =>
                              triggerSpeak(`rule-${ex.jp}`, ex.jp)
                            }
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                              gap: 5,
                              borderRadius: 9999,
                              borderWidth: 1,
                              borderColor: tokens.border,
                              backgroundColor: tokens.card,
                              paddingHorizontal: 9,
                              paddingVertical: 4,
                            }}
                          >
                            <Volume2 size={11} color={tokens.primary} />
                            <Text
                              className="font-jp-bold text-xs"
                              style={{ color: tokens.textPrimary }}
                            >
                              {ex.jp}
                            </Text>
                            <Text
                              className="text-[11px]"
                              style={{ color: tokens.textSecondary }}
                            >
                              ({ex.vi})
                            </Text>
                          </Pressable>
                        ))}
                      </View>
                    </View>
                  ))}
                </Card>
              </>
            ) : (
              /* === Số đếm cơ bản === */
              <>
                <Card className="gap-2.5 p-4">
                  <View className="flex-row items-center justify-between gap-2">
                    <View className="flex-1">
                      <Text variant="h3">Số đếm cơ bản 0 → 10.000</Text>
                      <Text
                        className="text-xs"
                        style={{ color: tokens.textSecondary }}
                      >
                        Chạm từng thẻ số để nghe phát âm. Số màu đỏ son là cách
                        đọc biến âm cần chú ý.
                      </Text>
                    </View>
                    <Button
                      size="sm"
                      variant="default"
                      onPress={() => jumpToWriteChar('一', 'numbers')}
                    >
                      <PenTool size={13} color="#FFFFFF" />
                      <Text>Tập viết số</Text>
                    </Button>
                  </View>
                </Card>

                <View className="flex-row flex-wrap justify-between gap-y-2.5">
                  {LESSON_ZERO_ALL_NUMBERS.map((num) => {
                    const keyId = `num-${num.value}`;
                    const lit = activeSpokenKey === keyId;
                    const primaryRead = num.reading.split('/')[0].trim();
                    return (
                      <Pressable
                        key={keyId}
                        onPress={() => triggerSpeak(keyId, primaryRead)}
                        style={[
                          {
                            width: '48.5%',
                            borderRadius: 14,
                            borderWidth: lit || num.irregular ? 1.5 : 1,
                            borderColor: lit
                              ? tokens.primary
                              : num.irregular
                                ? tokens.accent
                                : tokens.border,
                            backgroundColor: lit
                              ? tokens.primaryTint
                              : tokens.card,
                            padding: 12,
                            gap: 4,
                          },
                          cardShadow,
                        ]}
                      >
                        <View className="flex-row items-center justify-between">
                          <Badge variant={num.irregular ? 'hanko' : 'matcha'}>
                            <Text>{num.value}</Text>
                          </Badge>
                          <Volume2
                            size={15}
                            color={
                              num.irregular ? tokens.accent : tokens.primary
                            }
                          />
                        </View>
                        <Text
                          className="font-jp-bold text-lg"
                          style={{ color: tokens.textPrimary }}
                        >
                          {num.kanji} · {num.reading}
                        </Text>
                        <Text
                          className="text-[11px]"
                          style={{ color: tokens.textSecondary }}
                        >
                          {num.romaji}
                          {num.noteVi ? ` · ${num.noteVi}` : ''}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </>
            )}
          </>
        )}

        {/* === TAB 2: FLASHCARD HỌC CHỮ & SỐ (FLATCARD) === */}
        {activeTab === 'flashcard' && currentFlashcard && (
          <>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 8 }}
            >
              {(
                [
                  { id: 'all', label: 'Hira + Kata (92)' },
                  { id: 'hiragana', label: 'Hiragana (46)' },
                  { id: 'katakana', label: 'Katakana (46)' },
                  { id: 'numbers', label: 'Số đếm (22)' },
                ] as const
              ).map((s) => {
                const active = fcScope === s.id;
                return (
                  <Pressable
                    key={s.id}
                    onPress={() => changeFlashcardScope(s.id)}
                    style={{
                      borderRadius: 9999,
                      backgroundColor: active
                        ? tokens.primary
                        : tokens.warmSand,
                      paddingHorizontal: 13,
                      paddingVertical: 7,
                    }}
                  >
                    <Text
                      className="font-sans-bold text-xs"
                      style={{
                        color: active ? '#FFFFFF' : tokens.textPrimary,
                      }}
                    >
                      {s.label}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            {/* Progress & Controls */}
            <View className="gap-2">
              <View className="flex-row items-center justify-between">
                <Text
                  className="font-sans-bold text-xs"
                  style={{ color: tokens.textSecondary }}
                >
                  Thẻ {fcIndex + 1} / {orderedFlashcards.length} · Đã thuộc{' '}
                  {fcMasteredCount}
                </Text>
                <View className="flex-row gap-2">
                  <Pressable
                    onPress={shuffleFlashcards}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 4,
                      borderRadius: 9999,
                      backgroundColor: tokens.warmSand,
                      paddingHorizontal: 10,
                      paddingVertical: 5,
                    }}
                  >
                    <Shuffle size={12} color={tokens.textPrimary} />
                    <Text
                      className="font-sans-bold text-[11px]"
                      style={{ color: tokens.textPrimary }}
                    >
                      Trộn thẻ
                    </Text>
                  </Pressable>
                  <Pressable
                    onPress={() => {
                      hapticLight();
                      setFcOrder([]);
                      setFcIndex(0);
                      setFcFlipped(false);
                      flipProgress.value = 0;
                    }}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 4,
                      borderRadius: 9999,
                      backgroundColor: tokens.warmSand,
                      paddingHorizontal: 10,
                      paddingVertical: 5,
                    }}
                  >
                    <RotateCcw size={12} color={tokens.textPrimary} />
                    <Text
                      className="font-sans-bold text-[11px]"
                      style={{ color: tokens.textPrimary }}
                    >
                      Đầu bộ
                    </Text>
                  </Pressable>
                </View>
              </View>
              <Progress
                value={((fcIndex + 1) / Math.max(1, orderedFlashcards.length)) * 100}
              />
            </View>

            {/* 3D Animated Flashcard */}
            <Pressable
              onPress={toggleFlashcardFlip}
              style={{ minHeight: 286, position: 'relative' }}
            >
              {/* FRONT */}
              <Animated.View
                pointerEvents={fcFlipped ? 'none' : 'auto'}
                style={[
                  {
                    minHeight: 286,
                    borderRadius: 22,
                    borderWidth: 1,
                    borderColor: tokens.border,
                    backgroundColor: tokens.card,
                    padding: 20,
                    justifyContent: 'space-between',
                  },
                  cardShadow,
                  frontFlipStyle,
                ]}
              >
                <View className="flex-row items-center justify-between">
                  <Badge
                    variant={
                      currentFlashcard.kind === 'hiragana'
                        ? 'matcha'
                        : currentFlashcard.kind === 'katakana'
                          ? 'gold'
                          : 'hanko'
                    }
                  >
                    <Text>
                      {currentFlashcard.kind === 'hiragana'
                        ? 'Hiragana'
                        : currentFlashcard.kind === 'katakana'
                          ? 'Katakana'
                          : 'Số đếm'}
                    </Text>
                  </Badge>
                  <SpeakButton text={currentFlashcard.audioText} compact />
                </View>

                <View className="items-center justify-center py-4">
                  <Text
                    className="font-jp-bold text-[88px]"
                    style={{ color: tokens.textPrimary, lineHeight: 104 }}
                  >
                    {currentFlashcard.frontChar}
                  </Text>
                </View>

                <View className="items-center gap-1">
                  {fcMastered[currentFlashcard.id] && (
                    <Badge variant="matcha">
                      <Text>Đã đánh dấu thuộc</Text>
                    </Badge>
                  )}
                  <Text
                    className="text-center text-xs"
                    style={{ color: tokens.textSecondary }}
                  >
                    Chạm vào thẻ để lật xem Romaji, chữ đối chiếu &amp; mẹo nhớ
                  </Text>
                </View>
              </Animated.View>

              {/* BACK */}
              <Animated.View
                pointerEvents={fcFlipped ? 'auto' : 'none'}
                style={[
                  {
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    minHeight: 286,
                    borderRadius: 22,
                    borderWidth: 1.5,
                    borderColor: tokens.primary,
                    backgroundColor: tokens.card,
                    padding: 20,
                    justifyContent: 'space-between',
                    gap: 10,
                  },
                  cardShadow,
                  backFlipStyle,
                ]}
              >
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center gap-2.5">
                    <Text
                      className="font-jp-bold text-[34px]"
                      style={{ color: tokens.primary }}
                    >
                      {currentFlashcard.frontChar}
                    </Text>
                    <View>
                      <Text
                        className="font-sans-bold text-xl"
                        style={{ color: tokens.textPrimary }}
                      >
                        {currentFlashcard.readingLabel}
                      </Text>
                      {currentFlashcard.pairLabel && (
                        <Text
                          className="text-xs font-sans-semibold"
                          style={{ color: tokens.gold }}
                        >
                          {currentFlashcard.pairLabel}
                        </Text>
                      )}
                    </View>
                  </View>
                  <SpeakButton text={currentFlashcard.audioText} compact />
                </View>

                <View
                  style={{
                    borderRadius: 14,
                    backgroundColor: tokens.exampleBg,
                    borderLeftWidth: 3,
                    borderLeftColor: tokens.primary,
                    padding: 12,
                    gap: 4,
                  }}
                >
                  <Text
                    className="font-jp-bold text-sm"
                    style={{ color: tokens.textPrimary }}
                  >
                    Ví dụ: {currentFlashcard.exampleText}
                  </Text>
                  <Text
                    className="text-xs"
                    style={{ color: tokens.textSecondary }}
                  >
                    Nghĩa: {currentFlashcard.exampleMeaningVi}
                  </Text>
                </View>

                <Text
                  className="text-xs leading-relaxed"
                  style={{ color: tokens.textSecondary }}
                >
                  {currentFlashcard.tipVi}
                </Text>

                <Text
                  className="text-center text-[11px]"
                  style={{ color: tokens.textSecondary }}
                >
                  Chạm thẻ để lật về mặt trước
                </Text>
              </Animated.View>
            </Pressable>

            {/* Bottom Flashcard Action Row */}
            <View className="flex-row gap-2.5">
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onPress={() => {
                  hapticLight();
                  setFlashcardPos(fcIndex - 1);
                }}
              >
                <ChevronLeft size={16} color={tokens.textPrimary} />
                <Text>Trước</Text>
              </Button>

              <Button
                variant="secondary"
                size="sm"
                onPress={() =>
                  jumpToWriteChar(
                    currentFlashcard.frontChar,
                    currentFlashcard.kind === 'katakana'
                      ? 'katakana'
                      : currentFlashcard.kind === 'number'
                        ? 'numbers'
                        : 'hiragana',
                  )
                }
              >
                <PenTool size={14} color={tokens.primary} />
                <Text>Tập viết</Text>
              </Button>

              <Button
                variant="default"
                size="sm"
                className="flex-1"
                onPress={() => {
                  hapticSuccess();
                  setFcMastered((prev) => {
                    const nextFc = {
                      ...prev,
                      [currentFlashcard.id]: true,
                    };
                    void saveLessonZeroProgress({
                      masteredFlashcards: nextFc,
                      practicedWrites: practicedWriteIds,
                      bestQuizPct,
                    });
                    return nextFc;
                  });
                  setFlashcardPos(fcIndex + 1);
                }}
              >
                <Check size={15} color="#FFFFFF" />
                <Text>Đã thuộc</Text>
              </Button>

              <Button
                variant="outline"
                size="sm"
                onPress={() => {
                  hapticLight();
                  setFlashcardPos(fcIndex + 1);
                }}
              >
                <ChevronRight size={16} color={tokens.textPrimary} />
              </Button>
            </View>
          </>
        )}

        {/* === TAB 3: TẬP VIẾT CHỮ CÁI & SỐ KANJI === */}
        {activeTab === 'write' && activeWriteItem && (
          <>
            <View className="flex-row gap-2">
              {(
                [
                  { id: 'hiragana', label: 'Hiragana (46)' },
                  { id: 'katakana', label: 'Katakana (46)' },
                  { id: 'numbers', label: 'Số Kanji (14)' },
                ] as const
              ).map((scr) => {
                const active = writeScript === scr.id;
                return (
                  <Pressable
                    key={scr.id}
                    onPress={() => {
                      hapticSelection();
                      setWriteScript(scr.id);
                      setWriteIndex(0);
                    }}
                    style={{
                      flex: 1,
                      alignItems: 'center',
                      borderRadius: 12,
                      backgroundColor: active
                        ? tokens.primary
                        : tokens.warmSand,
                      paddingVertical: 9,
                    }}
                  >
                    <Text
                      numberOfLines={1}
                      className="font-sans-bold text-[11px]"
                      style={{
                        color: active ? '#FFFFFF' : tokens.textPrimary,
                      }}
                    >
                      {scr.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {/* Quick Character Selector Strip */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 8 }}
            >
              {writeItems.map((item, idx) => {
                const active = idx === writeIndex % writeItems.length;
                const done = practicedWriteIds[item.id];
                return (
                  <Pressable
                    key={item.id}
                    onPress={() => {
                      hapticSelection();
                      setWriteIndex(idx);
                      void speakJapaneseText(item.audioText);
                    }}
                    style={[
                      {
                        minWidth: 56,
                        alignItems: 'center',
                        borderRadius: 14,
                        borderWidth: active ? 0 : 1,
                        borderColor: done ? tokens.primary : tokens.border,
                        backgroundColor: active
                          ? tokens.primary
                          : done
                            ? tokens.primaryTint
                            : tokens.card,
                        paddingHorizontal: 10,
                        paddingVertical: 8,
                      },
                      !active ? cardShadow : undefined,
                    ]}
                  >
                    <Text
                      className="font-jp-bold text-lg"
                      style={{
                        color: active ? '#FFFFFF' : tokens.textPrimary,
                      }}
                    >
                      {item.char}
                    </Text>
                    <Text
                      numberOfLines={1}
                      className="font-sans-semibold text-[10px]"
                      style={{
                        color: active
                          ? 'rgba(255,255,255,0.86)'
                          : tokens.textSecondary,
                      }}
                    >
                      {item.readingLabel.split(' ')[0]}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            {/* Writing Target Info */}
            <Card className="gap-2.5 p-4">
              <View className="flex-row items-center justify-between gap-3">
                <View className="flex-row items-center gap-3 flex-1">
                  <View
                    style={{
                      width: 58,
                      height: 58,
                      borderRadius: 16,
                      backgroundColor: tokens.primaryTint,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Text
                      className="font-jp-bold text-3xl"
                      style={{ color: tokens.primary }}
                    >
                      {activeWriteItem.char}
                    </Text>
                  </View>
                  <View className="flex-1 gap-1">
                    <View className="flex-row flex-wrap items-center gap-1.5">
                      <Badge variant="matcha">
                        <Text>{activeWriteItem.readingLabel}</Text>
                      </Badge>
                      <Badge variant="gold">
                        <Text>{activeWriteItem.strokeCount} nét chuẩn</Text>
                      </Badge>
                    </View>
                    <Text
                      className="text-xs leading-relaxed"
                      style={{ color: tokens.textSecondary }}
                    >
                      {activeWriteItem.tipVi}
                    </Text>
                  </View>
                </View>
                <SpeakButton text={activeWriteItem.audioText} compact />
              </View>
              <Text
                className="text-[11px] font-sans-semibold"
                style={{ color: tokens.textSecondary }}
              >
                Đã luyện tập trong phiên: {practicedWriteCount} chữ · Tô theo
                nét mờ trên giấy hoặc chọn &ldquo;Ẩn mẫu&rdquo; để tự viết lại
              </Text>
            </Card>

            {/* Interactive Writing Pad */}
            <Card className="p-4">
              <SkiaKanjiPad
                key={activeWriteItem.id}
                character={activeWriteItem.char}
                onComplete={() => advanceWriteItem(true)}
                onNext={() => advanceWriteItem(true)}
              />
            </Card>
          </>
        )}

        {/* === TAB 4: KIỂM TRA CHỮ CÁI BẰNG FLASHCARD === */}
        {activeTab === 'quiz' && (
          <>
            {/* Scope + Mode Selectors */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 8 }}
            >
              {(
                [
                  { id: 'hiragana', label: 'Kiểm tra Hiragana' },
                  { id: 'katakana', label: 'Kiểm tra Katakana' },
                  { id: 'mixed', label: 'Hira + Kata hỗn hợp' },
                  { id: 'numbers', label: 'Số đếm cơ bản' },
                ] as const
              ).map((s) => {
                const active = quizScope === s.id;
                return (
                  <Pressable
                    key={s.id}
                    onPress={() => startNewQuiz(s.id)}
                    style={{
                      borderRadius: 9999,
                      backgroundColor: active
                        ? tokens.primary
                        : tokens.warmSand,
                      paddingHorizontal: 13,
                      paddingVertical: 7,
                    }}
                  >
                    <Text
                      className="font-sans-bold text-xs"
                      style={{
                        color: active ? '#FFFFFF' : tokens.textPrimary,
                      }}
                    >
                      {s.label}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            <View className="flex-row gap-2">
              {(
                [
                  { id: 'choice', label: 'Thẻ trắc nghiệm lật mặt' },
                  { id: 'recall', label: 'Tự nhớ & Lật Flashcard' },
                ] as const
              ).map((m) => {
                const active = quizStyle === m.id;
                return (
                  <Pressable
                    key={m.id}
                    onPress={() => {
                      hapticSelection();
                      setQuizStyle(m.id);
                      setQuizSelectedOption(null);
                      setQuizRecallRevealed(false);
                    }}
                    style={{
                      flex: 1,
                      alignItems: 'center',
                      borderRadius: 12,
                      borderWidth: 1,
                      borderColor: active ? tokens.primary : tokens.border,
                      backgroundColor: active
                        ? tokens.primaryTint
                        : tokens.card,
                      paddingVertical: 8,
                    }}
                  >
                    <Text
                      className="font-sans-bold text-xs"
                      style={{
                        color: active ? tokens.primary : tokens.textPrimary,
                      }}
                    >
                      {m.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {quizFinished ? (
              <Card className="items-center gap-3.5 p-6">
                <View
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 32,
                    backgroundColor: tokens.primaryTint,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Award size={32} color={tokens.primary} />
                </View>
                <Text variant="h2" className="text-center">
                  Hoàn thành bài kiểm tra Flashcard!
                </Text>
                <Text
                  className="font-sans-bold text-2xl"
                  style={{ color: tokens.primary }}
                >
                  {quizScore} / {quizCards.length} câu đúng (
                  {Math.round(
                    (quizScore / Math.max(1, quizCards.length)) * 100,
                  )}
                  %)
                </Text>
                <Text
                  className="text-center text-xs leading-relaxed"
                  style={{ color: tokens.textSecondary }}
                >
                  {missedQuizItems.length === 0
                    ? 'Xuất sắc! Bạn đã phản xạ chính xác toàn bộ bộ thẻ chữ cái này.'
                    : `Có ${missedQuizItems.length} chữ bạn còn phân vân — hãy ôn lại ngay để nhớ mặt chữ vĩnh viễn!`}
                </Text>

                {missedQuizItems.length > 0 && (
                  <View className="w-full flex-row flex-wrap justify-center gap-2">
                    {missedQuizItems.map((m) => (
                      <Pressable
                        key={`miss-${m.id}`}
                        onPress={() =>
                          triggerSpeak(`miss-${m.id}`, m.promptAudio)
                        }
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          gap: 6,
                          borderRadius: 12,
                          borderWidth: 1,
                          borderColor: tokens.accent,
                          backgroundColor: tokens.accentTint,
                          paddingHorizontal: 10,
                          paddingVertical: 6,
                        }}
                      >
                        <Text
                          className="font-jp-bold text-base"
                          style={{ color: tokens.accent }}
                        >
                          {m.promptChar}
                        </Text>
                        <Text
                          className="font-sans-bold text-xs"
                          style={{ color: tokens.textPrimary }}
                        >
                          {m.correctAnswer}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                )}

                <View className="w-full gap-2.5 pt-2">
                  {missedQuizItems.length > 0 && (
                    <Button
                      variant="default"
                      onPress={() =>
                        startNewQuiz(quizScope, shuffleItems(missedQuizItems))
                      }
                    >
                      <RotateCcw size={15} color="#FFFFFF" />
                      <Text>
                        Kiểm tra lại {missedQuizItems.length} chữ vừa sai
                      </Text>
                    </Button>
                  )}
                  <Button
                    variant={missedQuizItems.length > 0 ? 'outline' : 'default'}
                    onPress={() => startNewQuiz(quizScope)}
                  >
                    <Sparkles
                      size={15}
                      color={
                        missedQuizItems.length > 0
                          ? tokens.textPrimary
                          : '#FFFFFF'
                      }
                    />
                    <Text>Làm bộ 12 thẻ mới</Text>
                  </Button>
                </View>
              </Card>
            ) : (
              currentQuizCard && (
                <>
                  {/* Quiz Progress */}
                  <View className="gap-2">
                    <View className="flex-row items-center justify-between">
                      <Text
                        className="font-sans-bold text-xs"
                        style={{ color: tokens.textSecondary }}
                      >
                        Thẻ {quizIdx + 1} / {quizCards.length} · Đúng{' '}
                        {quizScore}
                        {quizStreak >= 2 ? ` · Chuỗi ${quizStreak}` : ''}
                      </Text>
                      <Pressable
                        onPress={() => {
                          hapticSelection();
                          setQuizShowAudioOnly((prev) => !prev);
                        }}
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          gap: 4,
                          borderRadius: 9999,
                          backgroundColor: quizShowAudioOnly
                            ? tokens.primaryTint
                            : tokens.warmSand,
                          paddingHorizontal: 10,
                          paddingVertical: 5,
                        }}
                      >
                        <Volume2
                          size={12}
                          color={
                            quizShowAudioOnly
                              ? tokens.primary
                              : tokens.textSecondary
                          }
                        />
                        <Text
                          className="font-sans-bold text-[11px]"
                          style={{
                            color: quizShowAudioOnly
                              ? tokens.primary
                              : tokens.textPrimary,
                          }}
                        >
                          {quizShowAudioOnly ? 'Chế độ nghe' : 'Nhìn & Nghe'}
                        </Text>
                      </Pressable>
                    </View>
                    <Progress
                      value={
                        ((quizIdx + 1) / Math.max(1, quizCards.length)) * 100
                      }
                    />
                  </View>

                  {/* Flashcard Question Card */}
                  <Card className="gap-3.5 p-5">
                    <View className="flex-row items-center justify-between">
                      <Badge
                        variant={
                          currentQuizCard.kind === 'hiragana'
                            ? 'matcha'
                            : currentQuizCard.kind === 'katakana'
                              ? 'gold'
                              : 'hanko'
                        }
                      >
                        <Text>
                          {currentQuizCard.kind === 'hiragana'
                            ? 'Thẻ Hiragana'
                            : currentQuizCard.kind === 'katakana'
                              ? 'Thẻ Katakana'
                              : 'Thẻ Số đếm'}
                        </Text>
                      </Badge>
                      <SpeakButton text={currentQuizCard.promptAudio} compact />
                    </View>

                    <View className="items-center justify-center py-3">
                      {quizShowAudioOnly &&
                      quizSelectedOption === null &&
                      !quizRecallRevealed ? (
                        <Pressable
                          onPress={() =>
                            triggerSpeak(
                              `listen-${currentQuizCard.id}`,
                              currentQuizCard.promptAudio,
                            )
                          }
                          style={{
                            width: 112,
                            height: 112,
                            borderRadius: 56,
                            backgroundColor: tokens.primaryTint,
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 6,
                          }}
                        >
                          <Volume2 size={36} color={tokens.primary} />
                          <Text
                            className="font-sans-bold text-xs"
                            style={{ color: tokens.primary }}
                          >
                            Bấm để nghe
                          </Text>
                        </Pressable>
                      ) : (
                        <Text
                          className="font-jp-bold text-[84px]"
                          style={{ color: tokens.textPrimary, lineHeight: 100 }}
                        >
                          {currentQuizCard.promptChar}
                        </Text>
                      )}
                    </View>

                    {/* Revealed Back Face inside Quiz Card */}
                    {(quizSelectedOption !== null || quizRecallRevealed) && (
                      <View
                        style={{
                          borderRadius: 14,
                          borderWidth: 1,
                          borderColor:
                            quizStyle === 'recall' ||
                            quizSelectedOption === currentQuizCard.correctAnswer
                              ? tokens.primary
                              : tokens.accent,
                          backgroundColor:
                            quizStyle === 'recall' ||
                            quizSelectedOption === currentQuizCard.correctAnswer
                              ? tokens.primaryTint
                              : tokens.accentTint,
                          padding: 13,
                          gap: 5,
                        }}
                      >
                        <View className="flex-row items-center gap-2">
                          {quizStyle === 'recall' ||
                          quizSelectedOption ===
                            currentQuizCard.correctAnswer ? (
                            <CheckCircle2 size={16} color={tokens.primary} />
                          ) : (
                            <XCircle size={16} color={tokens.accent} />
                          )}
                          <Text
                            className="font-sans-bold text-sm"
                            style={{
                              color:
                                quizStyle === 'recall' ||
                                quizSelectedOption ===
                                  currentQuizCard.correctAnswer
                                  ? tokens.primary
                                  : tokens.accent,
                            }}
                          >
                            Đáp án: {currentQuizCard.correctAnswer}
                          </Text>
                        </View>
                        <Text
                          className="font-sans-semibold text-xs"
                          style={{ color: tokens.textPrimary }}
                        >
                          {currentQuizCard.pairInfo} · Ví dụ:{' '}
                          {currentQuizCard.exampleInfo}
                        </Text>
                        <Text
                          className="text-xs leading-relaxed"
                          style={{ color: tokens.textSecondary }}
                        >
                          {currentQuizCard.tipVi}
                        </Text>
                      </View>
                    )}
                  </Card>

                  {/* Mode A: Choice Answers */}
                  {quizStyle === 'choice' ? (
                    <View className="gap-2.5">
                      <View className="flex-row flex-wrap justify-between gap-y-2.5">
                        {currentQuizCard.options.map((opt) => {
                          const answered = quizSelectedOption !== null;
                          const isSelected = quizSelectedOption === opt;
                          const isCorrect =
                            opt === currentQuizCard.correctAnswer;

                          let bg = tokens.card;
                          let borderCol = tokens.border;
                          let textCol = tokens.textPrimary;

                          if (answered) {
                            if (isCorrect) {
                              bg = tokens.primaryTint;
                              borderCol = tokens.primary;
                              textCol = tokens.primary;
                            } else if (isSelected) {
                              bg = tokens.accentTint;
                              borderCol = tokens.accent;
                              textCol = tokens.accent;
                            }
                          }

                          return (
                            <Pressable
                              key={`opt-${currentQuizCard.id}-${opt}`}
                              disabled={answered}
                              onPress={() => handleSelectQuizOption(opt)}
                              style={[
                                {
                                  width: '48.5%',
                                  minHeight: 58,
                                  borderRadius: 16,
                                  borderWidth: answered && (isCorrect || isSelected) ? 1.5 : 1,
                                  borderColor: borderCol,
                                  backgroundColor: bg,
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  paddingHorizontal: 10,
                                  paddingVertical: 12,
                                },
                                !answered ? cardShadow : undefined,
                              ]}
                            >
                              <Text
                                className="font-sans-bold text-base text-center"
                                style={{ color: textCol }}
                              >
                                {opt}
                              </Text>
                            </Pressable>
                          );
                        })}
                      </View>

                      {quizSelectedOption !== null && (
                        <Button
                          variant="default"
                          onPress={() => advanceQuizCard(0)}
                        >
                          <Text>
                            {quizIdx + 1 >= quizCards.length
                              ? 'Xem kết quả kiểm tra'
                              : 'Thẻ tiếp theo'}
                          </Text>
                          <ArrowRight size={16} color="#FFFFFF" />
                        </Button>
                      )}
                    </View>
                  ) : (
                    /* Mode B: Recall Flip Judge */
                    <View className="gap-2.5">
                      {!quizRecallRevealed ? (
                        <Button
                          variant="default"
                          onPress={() => {
                            hapticLight();
                            setQuizRecallRevealed(true);
                            void speakJapaneseText(currentQuizCard.promptAudio);
                          }}
                        >
                          <Layers size={16} color="#FFFFFF" />
                          <Text>Lật Flashcard xem đáp án</Text>
                        </Button>
                      ) : (
                        <View className="flex-row gap-2.5">
                          <Button
                            variant="outline"
                            className="flex-1"
                            onPress={() => handleRecallJudge(false)}
                          >
                            <XCircle size={15} color={tokens.accent} />
                            <Text style={{ color: tokens.accent }}>
                              Chưa nhớ
                            </Text>
                          </Button>
                          <Button
                            variant="default"
                            className="flex-1"
                            onPress={() => handleRecallJudge(true)}
                          >
                            <Check size={15} color="#FFFFFF" />
                            <Text>Đã thuộc</Text>
                          </Button>
                        </View>
                      )}
                    </View>
                  )}
                </>
              )
            )}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
