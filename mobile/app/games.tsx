import {
  Award,
  Brain,
  Coins,
  Crown,
  Dices,
  Flame,
  Gamepad2,
  Layers,
  Lock,
  Play,
  RotateCcw,
  ScrollText,
  Shield,
  Sparkles,
  Trash2,
} from 'lucide-react-native';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import Animated, {
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';
import { haruApi } from '@/src/api/haru-api';
import { JapaneseBaccaratGame } from '@/src/components/games/JapaneseBaccaratGame';
import { JapaneseChohanGame } from '@/src/components/games/JapaneseChohanGame';
import { OmikujiGame } from '@/src/components/games/OmikujiGame';
import { HaruAvatar } from '@/src/components/study/HaruAvatar';
import { Scene3DDioramaArtwork } from '@/src/components/study/Haru3DCharacters';
import { Haru3DShowcase } from '@/src/components/study/Haru3DShowcase';
import { HaruBackButton } from '@/src/components/study/HaruBackButton';
import { SpeakButton } from '@/src/components/study/SpeakButton';
import { Badge, Button, Card, Progress, Text } from '@/src/components/ui';
import {
  GATE_GAME_BANK,
  LANTERN_GAME_BANK,
  TOWER_GAME_BANK,
} from '@/src/data/game-banks';
import {
  BACCARAT_GAME_BANK,
  CHOHAN_GAME_BANK,
  OMIKUJI_GAME_BANK,
} from '@/src/data/japanese-games-bank';
import { speakJapaneseText, stopJapaneseSpeech } from '@/src/lib/audio';
import { playCelebrationFanfare } from '@/src/lib/celebration-sound';
import { ALL_JLPT_LEVELS } from '@/src/lib/curriculum-meta';
import {
  buildAdaptiveGameBatch,
  FREE_GAME_POOL_LIMIT,
  loadGameAiTelemetry,
  PRO_GAME_BATCH_SIZE,
  recordQuestionOutcome,
  saveGameAiTelemetry,
  summarizeGameAttempts,
  type GameAiTelemetryMap,
  type GameAttemptRecord,
  type GameDifficulty,
  type GamePlayMode,
} from '@/src/lib/game-adaptive-ai';
import {
  hapticError,
  hapticLight,
  hapticSelection,
  hapticSuccess,
} from '@/src/lib/haptics';
import { useAuthStore } from '@/src/stores/auth-store';
import { useProPromptStore } from '@/src/stores/pro-prompt-store';
import { shuffleItems } from '@/src/lib/utils';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';
import type { JlptLevel } from '@/src/types';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const KYOTO_MATSURI_STAGE_ART = require('../assets/images/3d/scene-kyoto-matsuri.jpg') as number;

type GameMode =
  | 'omikuji'
  | 'baccarat'
  | 'chohan'
  | 'lantern'
  | 'tower'
  | 'gate';

function GameFestivalStage({
  mode,
  combo,
  roundProgress,
}: {
  mode: GameMode;
  combo: number;
  roundProgress: number;
}) {
  const title =
    mode === 'omikuji'
      ? 'Đền Rút quẻ おみくじ 3D'
      : mode === 'baccarat'
        ? 'Đấu Thẻ Đỏ-Xanh 紅白日本語'
        : mode === 'chohan'
          ? 'Chẵn Lẻ Kanji 丁半日本語'
          : mode === 'lantern'
            ? 'Lễ hội Lồng đèn Kyoto 3D'
            : mode === 'tower'
              ? 'Xây tháp Ngữ pháp Ngũ tầng 3D'
              : 'Đấu trường Cổng Torii 3D';
  const subtitle =
    combo >= 2
      ? `Đang vào phom! Combo x${combo} nhân đôi điểm thưởng`
      : `Tiến độ chặng: ${roundProgress}% — giữ chuỗi để mở hiệu ứng lửa`;

  return (
    <Haru3DShowcase
      height={138}
      badge={
        mode === 'omikuji'
          ? 'Thần xã Kyoto · おみくじ'
          : mode === 'baccarat'
            ? 'Thẻ Số Kanji & Bộ Đếm'
            : mode === 'chohan'
              ? 'Đoán Chẵn Lẻ 丁・半'
              : mode === 'lantern'
                ? 'Sân khấu Kyoto Matsuri'
                : mode === 'tower'
                  ? 'Tháp Ngũ Tầng & Samurai'
                  : 'Đường Chạy Cổng Torii'
      }
      title={title}
      subtitle={subtitle}
      source={
        mode === 'tower' || mode === 'gate'
          ? undefined
          : KYOTO_MATSURI_STAGE_ART
      }
    >
      {mode === 'tower' ? (
        <Scene3DDioramaArtwork scene="grammar-tower" width={360} height={138} />
      ) : mode === 'gate' ? (
        <Scene3DDioramaArtwork scene="gate-runner" width={360} height={138} />
      ) : null}
    </Haru3DShowcase>
  );
}

const VALID_GAME_MODES: GameMode[] = [
  'omikuji',
  'baccarat',
  'chohan',
  'lantern',
  'tower',
  'gate',
];

export default function GamesHubScreen() {
  const { tokens, isDark } = useHaruTheme();
  const user = useAuthStore((s) => s.user);
  const openProPrompt = useProPromptStore((s) => s.openProPrompt);
  const isPro =
    user?.plan === 'PRO' &&
    (!user.proExpiresAt || new Date(user.proExpiresAt).getTime() > Date.now());
  const params = useLocalSearchParams<{ mode?: string }>();
  const initialMode: GameMode =
    params.mode && VALID_GAME_MODES.includes(params.mode as GameMode)
      ? (params.mode as GameMode)
      : 'omikuji';

  const defaultUserLevel =
    user?.jlptLevel && (isPro || user.jlptLevel === 'N5')
      ? user.jlptLevel
      : 'N5';

  const [level, setLevel] = useState<JlptLevel>(defaultUserLevel);
  const [mode, setMode] = useState<GameMode>(initialMode);
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const [playMode, setPlayMode] = useState<GamePlayMode>('random');
  const [stageIndex, setStageIndex] = useState(0);
  const [pureJapanese, setPureJapanese] = useState(false);
  const [seedTick, setSeedTick] = useState(0);
  const [excludeIds, setExcludeIds] = useState<string[]>([]);

  // Adaptive AI per-question telemetry + current session log
  const [telemetry, setTelemetry] = useState<GameAiTelemetryMap>({});
  const telemetryRef = useRef<GameAiTelemetryMap>({});
  telemetryRef.current = telemetry;
  const [sessionAttempts, setSessionAttempts] = useState<GameAttemptRecord[]>(
    [],
  );
  const questionStartMsRef = useRef<number>(Date.now());
  const wrongRecordedRoundRef = useRef<number | null>(null);
  const reportedBatchRef = useRef<number>(-1);

  // Shared game telemetry
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [roundIdx, setRoundIdx] = useState(0);
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  // Tower sentence builder state
  const [pickedIndices, setPickedIndices] = useState<number[]>([]);
  const [popPoints, setPopPoints] = useState<number | null>(null);
  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shakeX = useSharedValue(0);

  const shakeStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shakeX.value }],
  }));

  useEffect(() => {
    let active = true;
    void loadGameAiTelemetry(user?.id)
      .then((loaded) => {
        if (!active) return;
        telemetryRef.current = loaded;
        setTelemetry(loaded);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [user?.id]);

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current) {
        clearTimeout(advanceTimerRef.current);
      }
      stopJapaneseSpeech();
    };
  }, []);

  useEffect(() => {
    if (user?.jlptLevel && (isPro || user.jlptLevel === 'N5')) {
      setLevel(user.jlptLevel);
    }
  }, [user?.jlptLevel, isPro]);

  useEffect(() => {
    questionStartMsRef.current = Date.now();
    wrongRecordedRoundRef.current = null;
  }, [roundIdx, mode, level, difficulty, playMode, stageIndex, seedTick]);

  const cardShadow = isDark ? {} : HARU_CARD_SHADOW;

  const totalBankCount = useMemo(() => {
    if (mode === 'omikuji') {
      return (OMIKUJI_GAME_BANK[level] ?? OMIKUJI_GAME_BANK.N5).length;
    }
    if (mode === 'baccarat') {
      return (BACCARAT_GAME_BANK[level] ?? BACCARAT_GAME_BANK.N5).length;
    }
    if (mode === 'chohan') {
      return (CHOHAN_GAME_BANK[level] ?? CHOHAN_GAME_BANK.N5).length;
    }
    if (mode === 'lantern') {
      return (LANTERN_GAME_BANK[level] ?? LANTERN_GAME_BANK.N5).length;
    }
    if (mode === 'tower') {
      return (TOWER_GAME_BANK[level] ?? TOWER_GAME_BANK.N5).length;
    }
    return (GATE_GAME_BANK[level] ?? GATE_GAME_BANK.N5).length;
  }, [mode, level]);

  const batchResult = useMemo(() => {
    const excluded = new Set(excludeIds);
    const snap = telemetryRef.current;
    if (mode === 'omikuji') {
      return buildAdaptiveGameBatch({
        pool: OMIKUJI_GAME_BANK[level] ?? OMIKUJI_GAME_BANK.N5,
        telemetry: snap,
        isPro,
        difficulty,
        playMode,
        stageIndex,
        excludeIds: excluded,
      });
    }
    if (mode === 'baccarat') {
      return buildAdaptiveGameBatch({
        pool: BACCARAT_GAME_BANK[level] ?? BACCARAT_GAME_BANK.N5,
        telemetry: snap,
        isPro,
        difficulty,
        playMode,
        stageIndex,
        excludeIds: excluded,
      });
    }
    if (mode === 'chohan') {
      return buildAdaptiveGameBatch({
        pool: CHOHAN_GAME_BANK[level] ?? CHOHAN_GAME_BANK.N5,
        telemetry: snap,
        isPro,
        difficulty,
        playMode,
        stageIndex,
        excludeIds: excluded,
      });
    }
    if (mode === 'lantern') {
      return buildAdaptiveGameBatch({
        pool: LANTERN_GAME_BANK[level] ?? LANTERN_GAME_BANK.N5,
        telemetry: snap,
        isPro,
        difficulty,
        playMode,
        stageIndex,
        excludeIds: excluded,
      });
    }
    if (mode === 'tower') {
      return buildAdaptiveGameBatch({
        pool: TOWER_GAME_BANK[level] ?? TOWER_GAME_BANK.N5,
        telemetry: snap,
        isPro,
        difficulty,
        playMode,
        stageIndex,
        excludeIds: excluded,
      });
    }
    return buildAdaptiveGameBatch({
      pool: GATE_GAME_BANK[level] ?? GATE_GAME_BANK.N5,
      telemetry: snap,
      isPro,
      difficulty,
      playMode,
      stageIndex,
      excludeIds: excluded,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level, mode, difficulty, playMode, stageIndex, isPro, seedTick, excludeIds]);

  const activeQueue = batchResult.batch;
  const activeTotal = activeQueue.length;
  const finished = roundIdx >= activeTotal && activeTotal > 0;

  const currentOmikuji =
    mode === 'omikuji'
      ? (activeQueue[roundIdx] as (typeof OMIKUJI_GAME_BANK)['N5'][number])
      : undefined;
  const currentBaccarat =
    mode === 'baccarat'
      ? (activeQueue[roundIdx] as (typeof BACCARAT_GAME_BANK)['N5'][number])
      : undefined;
  const currentChohan =
    mode === 'chohan'
      ? (activeQueue[roundIdx] as (typeof CHOHAN_GAME_BANK)['N5'][number])
      : undefined;
  const currentLantern =
    mode === 'lantern'
      ? (activeQueue[roundIdx] as (typeof LANTERN_GAME_BANK)['N5'][number])
      : undefined;
  const currentTower =
    mode === 'tower'
      ? (activeQueue[roundIdx] as (typeof TOWER_GAME_BANK)['N5'][number])
      : undefined;
  const currentGate =
    mode === 'gate'
      ? (activeQueue[roundIdx] as (typeof GATE_GAME_BANK)['N5'][number])
      : undefined;

  const currentQuestionMeta = useMemo(() => {
    if (currentOmikuji) {
      return {
        id: currentOmikuji.id,
        label: `${currentOmikuji.promptJa} (${currentOmikuji.meaningVi})`,
      };
    }
    if (currentBaccarat) {
      return {
        id: currentBaccarat.id,
        label: `Đấu Thẻ Đỏ-Xanh: ${currentBaccarat.playerCards[0].displayJa}+${currentBaccarat.playerCards[1].displayJa}`,
      };
    }
    if (currentChohan) {
      return {
        id: currentChohan.id,
        label: currentChohan.clueJa.slice(0, 48),
      };
    }
    if (currentLantern) {
      return {
        id: currentLantern.id,
        label: `${currentLantern.target} (${currentLantern.promptVi})`,
      };
    }
    if (currentTower) {
      return {
        id: currentTower.id,
        label: `${currentTower.patternTag}: ${currentTower.fullJa}`,
      };
    }
    if (currentGate) {
      return {
        id: currentGate.id,
        label: `Trợ từ ${currentGate.correctGate} (${currentGate.translationVi})`,
      };
    }
    return { id: 'unknown', label: 'Mini-game' };
  }, [
    currentOmikuji,
    currentBaccarat,
    currentChohan,
    currentLantern,
    currentTower,
    currentGate,
  ]);

  const scrambledTowerBlocks = useMemo(() => {
    if (!currentTower) return [];
    const indexed = currentTower.blocks.map((text, origIdx) => ({
      text,
      origIdx,
    }));
    const shuffled = shuffleItems(indexed);
    if (
      shuffled.length > 1 &&
      shuffled.every((item, idx) => item.origIdx === idx)
    ) {
      const first = shuffled[0];
      shuffled[0] = shuffled[1];
      shuffled[1] = first;
    }
    return shuffled;
  }, [currentTower]);

  const batchSummary = useMemo(
    () => summarizeGameAttempts(sessionAttempts),
    [sessionAttempts],
  );

  // Persist practice activity to Backend & update local telemetry once per completed batch
  useEffect(() => {
    if (!finished || reportedBatchRef.current === seedTick) return;
    reportedBatchRef.current = seedTick;
    const typeMap: Record<
      GameMode,
      | 'GAME_OMIKUJI'
      | 'GAME_BACCARAT'
      | 'GAME_CHOHAN'
      | 'GAME_LANTERN'
      | 'GAME_TOWER'
      | 'GAME_GATE'
    > = {
      omikuji: 'GAME_OMIKUJI',
      baccarat: 'GAME_BACCARAT',
      chohan: 'GAME_CHOHAN',
      lantern: 'GAME_LANTERN',
      tower: 'GAME_TOWER',
      gate: 'GAME_GATE',
    };
    if (user?.id && batchSummary.total > 0) {
      void haruApi
        .recordPracticeActivity({
          type: typeMap[mode],
          level,
          targetId: `${mode}-${level}-${difficulty}-${playMode === 'stage' ? `s${stageIndex + 1}` : 'rand'}`,
          difficulty,
          score: batchSummary.accuracyPct,
          passed: batchSummary.accuracyPct >= 70,
          avgResponseMs: batchSummary.avgResponseMs,
          weakItems: batchSummary.weakItems,
          strongItems: batchSummary.strongItems,
        })
        .catch(() => undefined);
    }
  }, [
    finished,
    seedTick,
    user?.id,
    mode,
    level,
    difficulty,
    playMode,
    stageIndex,
    batchSummary,
  ]);

  const resetRoundState = (
    nextMode = mode,
    nextLevel = level,
    nextDiff = difficulty,
    nextPlayMode = playMode,
    nextStage = 0,
  ) => {
    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    stopJapaneseSpeech();
    setMode(nextMode);
    setLevel(nextLevel);
    setDifficulty(nextDiff);
    setPlayMode(nextPlayMode);
    setStageIndex(nextStage);
    setScore(0);
    setCombo(0);
    setBestCombo(0);
    setRoundIdx(0);
    setPickedIndices([]);
    setFeedback(null);
    setSessionAttempts([]);
    setExcludeIds([]);
    reportedBatchRef.current = -1;
    setSeedTick((t) => t + 1);
  };

  const handleContinueNextBatch = () => {
    hapticLight();
    const playedIds = activeQueue.map((item) => item.id);
    const nextExclude =
      excludeIds.length + playedIds.length >= batchResult.accessiblePoolCount
        ? []
        : [...excludeIds, ...playedIds];
    setExcludeIds(nextExclude);
    if (playMode === 'stage') {
      const nextStage = stageIndex + 1;
      if (!isPro && nextStage * batchResult.batchSizeTarget >= FREE_GAME_POOL_LIMIT) {
        openProPrompt({
          featureTag: 'HARU PRO · KHO 1.000+ CÂU',
          title: 'Đã hoàn thành toàn bộ 50 câu Miễn phí!',
          description:
            'Nâng cấp Haru Pro để mở khóa kho 1.000+ câu mỗi trò, chơi 20 câu mỗi lượt và AI tự động tinh lọc toàn bộ lỗ hổng từ N5 → N1.',
        });
        return;
      }
      setStageIndex(nextStage);
    }
    setRoundIdx(0);
    setPickedIndices([]);
    setFeedback(null);
    setSessionAttempts([]);
    reportedBatchRef.current = -1;
    setSeedTick((t) => t + 1);
  };

  const recordOutcome = (isCorrect: boolean) => {
    const responseMs = Math.max(300, Date.now() - questionStartMsRef.current);
    const updatedMap = recordQuestionOutcome(
      telemetryRef.current,
      currentQuestionMeta.id,
      isCorrect,
      responseMs,
    );
    telemetryRef.current = updatedMap;
    setTelemetry(updatedMap);
    void saveGameAiTelemetry(updatedMap, user?.id);

    setSessionAttempts((prev) => [
      ...prev,
      {
        questionId: currentQuestionMeta.id,
        label: currentQuestionMeta.label,
        isCorrect,
        responseMs,
      },
    ]);
  };

  const handleCorrectAdvance = (
    points: number,
    speakText: string,
    msg: string,
  ) => {
    hapticSuccess();
    recordOutcome(true);
    const nextCombo = combo + 1;
    const diffMult = difficulty === 'hard' ? 1.5 : difficulty === 'medium' ? 1.2 : 1;
    const gained = Math.round((points + nextCombo * 2) * diffMult);
    setCombo(nextCombo);
    setBestCombo((b) => Math.max(b, nextCombo));
    setScore((s) => s + gained);
    setPopPoints(gained);
    setFeedback({ ok: true, message: msg });
    void speakJapaneseText(speakText);

    if (roundIdx + 1 >= activeTotal) {
      void playCelebrationFanfare(false);
    }

    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
    }
    advanceTimerRef.current = setTimeout(() => {
      advanceTimerRef.current = null;
      setPopPoints(null);
      setFeedback(null);
      setPickedIndices([]);
      setRoundIdx((r) => r + 1);
    }, 950);
  };

  const handleWrongAttempt = (msg: string) => {
    hapticError();
    if (wrongRecordedRoundRef.current !== roundIdx) {
      wrongRecordedRoundRef.current = roundIdx;
      recordOutcome(false);
    }
    setCombo(0);
    setPopPoints(null);
    shakeX.value = withSequence(
      withTiming(-8, { duration: 55 }),
      withTiming(8, { duration: 55 }),
      withTiming(-6, { duration: 55 }),
      withTiming(0, { duration: 55 }),
    );
    setFeedback({ ok: false, message: msg });
  };

  const handlePickLantern = (choice: string) => {
    if (!currentLantern || feedback?.ok) return;
    if (choice === currentLantern.target) {
      handleCorrectAdvance(
        10,
        currentLantern.audioText,
        `Chính xác! ${currentLantern.target} (${currentLantern.readingHint})`,
      );
    } else {
      handleWrongAttempt(
        `Chưa đúng — gợi ý cách đọc: ${currentLantern.readingHint}`,
      );
    }
  };

  const handlePickGate = (gateOpt: string) => {
    if (!currentGate || feedback?.ok) return;
    if (gateOpt === currentGate.correctGate) {
      const sentence = `${currentGate.beforeBlank}${currentGate.correctGate}${currentGate.afterBlank}`;
      handleCorrectAdvance(15, sentence, currentGate.explanationVi);
    } else {
      handleWrongAttempt(
        `Thử cánh cổng khác nhé! Gợi ý nghĩa: "${currentGate.translationVi}"`,
      );
    }
  };

  const handlePickTowerBlock = (origIdx: number) => {
    if (!currentTower || feedback?.ok) return;
    if (pickedIndices.includes(origIdx)) return;

    hapticSelection();
    const nextPicked = [...pickedIndices, origIdx];
    setPickedIndices(nextPicked);

    if (nextPicked.length === currentTower.blocks.length) {
      const builtText = nextPicked
        .map((idx) => currentTower.blocks[idx])
        .join('');
      if (builtText === currentTower.blocks.join('')) {
        handleCorrectAdvance(
          20,
          currentTower.fullJa,
          `Xây xong tầng ${roundIdx + 1}! ${currentTower.grammarTipVi}`,
        );
      } else {
        handleWrongAttempt(
          `Thứ tự chưa khớp cấu trúc "${currentTower.patternTag}". Chạm Hoàn tác hoặc Xóa để xếp lại nhé!`,
        );
      }
    } else {
      setFeedback(null);
    }
  };

  const MODES: { id: GameMode; label: string; icon: typeof Sparkles }[] = [
    { id: 'omikuji', label: 'Rút quẻ', icon: ScrollText },
    { id: 'baccarat', label: 'Đấu Thẻ Đỏ-Xanh', icon: Coins },
    { id: 'chohan', label: 'Chẵn Lẻ Kanji', icon: Dices },
    { id: 'lantern', label: 'Lồng đèn', icon: Sparkles },
    { id: 'tower', label: 'Tháp câu', icon: Layers },
    { id: 'gate', label: 'Trợ từ', icon: Shield },
  ];

  const isJapaneseModeSupported =
    mode === 'omikuji' || mode === 'baccarat' || mode === 'chohan';

  return (
    <SafeAreaView
      edges={['top']}
      className="flex-1"
      style={{ backgroundColor: tokens.background }}
    >
      <View
        className="px-4 pb-3 pt-2"
        style={{
          borderBottomWidth: 1,
          borderBottomColor: tokens.border,
          backgroundColor: tokens.background,
        }}
      >
        <View className="flex-row items-center justify-between gap-2">
          <View className="flex-row items-center gap-3">
            <HaruBackButton />
            <View>
              <Text
                className="font-sans-bold text-[19px]"
                style={{ color: tokens.textPrimary }}
              >
                Mini-game Nhật ngữ
              </Text>
              <Text className="text-xs" style={{ color: tokens.textSecondary }}>
                Rút quẻ · Đấu Thẻ Đỏ-Xanh · Chẵn Lẻ Kanji · Lồng đèn
              </Text>
            </View>
          </View>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 5,
              borderRadius: 9999,
              backgroundColor: tokens.goldTint,
              paddingHorizontal: 11,
              paddingVertical: 6,
            }}
          >
            <Flame size={14} color="#C47B1B" fill="#E89A35" />
            <Text
              className="font-sans-bold text-xs"
              style={{ color: isDark ? '#F5C469' : '#6A4712' }}
            >
              {score} đ
            </Text>
          </View>
        </View>

        {/* Level selector + Pro Lock + Pure Japanese Mode toggle */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8, paddingTop: 10, alignItems: 'center' }}
        >
          {ALL_JLPT_LEVELS.map((lvl) => {
            const active = lvl === level;
            const lockedLvl = !isPro && lvl !== 'N5';
            return (
              <Pressable
                key={lvl}
                testID={`game-level-${lvl}`}
                onPress={() => {
                  hapticSelection();
                  if (lockedLvl) {
                    openProPrompt({
                      featureTag: `HARU PRO · ${lvl}`,
                      title: `Mở khóa Mini-game JLPT ${lvl}`,
                      description: `Thành viên Miễn phí trải nghiệm 50 câu JLPT N5 (10 câu/lượt). Nâng cấp Haru Pro để mở khóa toàn bộ kho 1.000+ câu từ N5 → N1 (20 câu/lượt).`,
                    });
                    return;
                  }
                  resetRoundState(mode, lvl, difficulty, playMode, 0);
                }}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 4,
                  borderRadius: 9999,
                  borderWidth: active ? 0 : 1,
                  borderColor: lockedLvl ? tokens.gold : tokens.border,
                  backgroundColor: active
                    ? tokens.primary
                    : lockedLvl
                      ? tokens.goldTint
                      : tokens.card,
                  paddingHorizontal: 13,
                  paddingVertical: 6,
                }}
              >
                {lockedLvl ? <Lock size={11} color={tokens.gold} /> : null}
                <Text
                  className="font-sans-bold text-xs"
                  style={{
                    color: active
                      ? '#FFFFFF'
                      : lockedLvl
                        ? tokens.gold
                        : tokens.textPrimary,
                  }}
                >
                  {lvl}
                </Text>
              </Pressable>
            );
          })}

          {isJapaneseModeSupported && (
            <Pressable
              testID="pure-japanese-toggle"
              onPress={() => {
                hapticSelection();
                setPureJapanese((v) => !v);
                setFeedback(null);
              }}
              style={{
                borderRadius: 9999,
                borderWidth: 1,
                borderColor: pureJapanese ? tokens.accent : tokens.border,
                backgroundColor: pureJapanese ? tokens.accentTint : tokens.card,
                paddingHorizontal: 12,
                paddingVertical: 6,
              }}
            >
              <Text
                className="font-jp-bold text-xs"
                style={{
                  color: pureJapanese ? tokens.accent : tokens.textSecondary,
                }}
              >
                {pureJapanese ? '日本語のみ ON' : '日本語のみ'}
              </Text>
            </Pressable>
          )}
        </ScrollView>

        {/* Difficulty Tier (Dễ / Bình thường / Khó) + Play Mode (Trộn / Chọn màn) */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 6, paddingTop: 8, alignItems: 'center' }}
        >
          {(
            [
              { id: 'easy', label: 'Dễ', proOnly: false },
              { id: 'medium', label: 'Bình thường', proOnly: false },
              { id: 'hard', label: 'Khó', proOnly: true },
            ] as const
          ).map((d) => {
            const active = difficulty === d.id;
            const lockedDiff = d.proOnly && !isPro;
            return (
              <Pressable
                key={d.id}
                testID={`difficulty-${d.id}`}
                onPress={() => {
                  hapticSelection();
                  if (lockedDiff) {
                    openProPrompt({
                      featureTag: 'HARU PRO · CẤP ĐỘ KHÓ',
                      title: 'Mở khóa chế độ Khó & AI phản xạ nhanh',
                      description:
                        'Cấp độ Khó tổng hợp Kanji nâng cao, bẫy ngữ pháp và nhân x1.5 XP xếp hạng dành riêng cho Haru Pro.',
                    });
                    return;
                  }
                  resetRoundState(mode, level, d.id, playMode, 0);
                }}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 4,
                  borderRadius: 9999,
                  borderWidth: 1,
                  borderColor: active
                    ? tokens.primary
                    : lockedDiff
                      ? tokens.gold
                      : tokens.border,
                  backgroundColor: active
                    ? tokens.primaryTint
                    : lockedDiff
                      ? tokens.goldTint
                      : tokens.card,
                  paddingHorizontal: 11,
                  paddingVertical: 5,
                }}
              >
                {lockedDiff ? <Lock size={10} color={tokens.gold} /> : null}
                <Text
                  className="font-sans-bold text-[11px]"
                  style={{
                    color: active
                      ? tokens.primary
                      : lockedDiff
                        ? tokens.gold
                        : tokens.textSecondary,
                  }}
                >
                  {d.label}
                </Text>
              </Pressable>
            );
          })}

          <View
            style={{
              width: 1,
              height: 16,
              backgroundColor: tokens.border,
              marginHorizontal: 2,
            }}
          />

          {(
            [
              { id: 'random', label: 'Trộn ngẫu nhiên' },
              { id: 'stage', label: 'Chọn màn' },
            ] as const
          ).map((pm) => {
            const active = playMode === pm.id;
            return (
              <Pressable
                key={pm.id}
                testID={`play-mode-${pm.id}`}
                onPress={() => {
                  hapticSelection();
                  resetRoundState(mode, level, difficulty, pm.id, 0);
                }}
                style={{
                  borderRadius: 9999,
                  borderWidth: 1,
                  borderColor: active ? tokens.accent : tokens.border,
                  backgroundColor: active ? tokens.accentTint : tokens.card,
                  paddingHorizontal: 11,
                  paddingVertical: 5,
                }}
              >
                <Text
                  className="font-sans-bold text-[11px]"
                  style={{
                    color: active ? tokens.accent : tokens.textSecondary,
                  }}
                >
                  {pm.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {playMode === 'stage' && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 6, paddingTop: 8 }}
          >
            {Array.from(
              {
                length: Math.min(
                  15,
                  Math.max(
                    5,
                    Math.ceil(
                      batchResult.accessiblePoolCount /
                        batchResult.batchSizeTarget,
                    ),
                  ),
                ),
              },
              (_, sIdx) => {
                const lockedStage =
                  !isPro &&
                  sIdx * batchResult.batchSizeTarget >= FREE_GAME_POOL_LIMIT;
                const active = stageIndex === sIdx;
                return (
                  <Pressable
                    key={`stage-${sIdx}`}
                    onPress={() => {
                      hapticSelection();
                      if (lockedStage) {
                        openProPrompt({
                          featureTag: 'HARU PRO · MÀN NÂNG CAO',
                          title: `Mở khóa Màn ${sIdx + 1} (${totalBankCount}+ câu)`,
                          description: `Gói Miễn phí mở 5 màn đầu (50 câu N5). Nâng cấp Pro để mở toàn bộ kho ${totalBankCount}+ câu không trùng lặp!`,
                        });
                        return;
                      }
                      resetRoundState(mode, level, difficulty, 'stage', sIdx);
                    }}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 4,
                      borderRadius: 12,
                      borderWidth: 1,
                      borderColor: active
                        ? tokens.primary
                        : lockedStage
                          ? tokens.gold
                          : tokens.border,
                      backgroundColor: active
                        ? tokens.primary
                        : lockedStage
                          ? tokens.goldTint
                          : tokens.card,
                      paddingHorizontal: 10,
                      paddingVertical: 5,
                    }}
                  >
                    {lockedStage ? <Lock size={10} color={tokens.gold} /> : null}
                    <Text
                      className="font-sans-bold text-[11px]"
                      style={{
                        color: active
                          ? '#FFFFFF'
                          : lockedStage
                            ? tokens.gold
                            : tokens.textPrimary,
                      }}
                    >
                      Màn {sIdx + 1}
                    </Text>
                  </Pressable>
                );
              },
            )}
          </ScrollView>
        )}

        {/* 6 Mode Scrollable Switcher */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            borderRadius: 9999,
            backgroundColor: tokens.warmSand,
            padding: 4,
            gap: 4,
            marginTop: 10,
          }}
        >
          {MODES.map((m) => {
            const active = m.id === mode;
            const Icon = m.icon;
            return (
              <Pressable
                key={m.id}
                testID={`game-mode-${m.id}`}
                onPress={() => {
                  hapticSelection();
                  resetRoundState(m.id, level);
                }}
                style={[
                  {
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 5,
                    borderRadius: 9999,
                    paddingHorizontal: 12,
                    paddingVertical: 8,
                    backgroundColor: active ? tokens.card : 'transparent',
                  },
                  active ? cardShadow : undefined,
                ]}
              >
                <Icon
                  size={14}
                  color={active ? tokens.primary : tokens.textSecondary}
                />
                <Text
                  className="font-sans-bold text-xs"
                  style={{
                    color: active ? tokens.textPrimary : tokens.textSecondary,
                  }}
                >
                  {m.label}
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
        {/* Round Progress & Streak Bar + Visual Festival Stage */}
        {!finished && (
          <>
            <GameFestivalStage
              mode={mode}
              combo={combo}
              roundProgress={Math.round(
                (Math.min(roundIdx, activeTotal) / Math.max(1, activeTotal)) *
                  100,
              )}
            />

            {/* Free Pool vs Pro Pool + AI Adaptive Info Pill */}
            <Pressable
              onPress={() => {
                if (!isPro) {
                  openProPrompt({
                    featureTag: 'HARU PRO · 1.000+ CÂU',
                    title: 'Mở khóa kho 1.000+ câu & 20 câu mỗi lượt',
                    description: `Bản Miễn phí giới hạn ${FREE_GAME_POOL_LIMIT} câu N5 (${batchResult.batchSizeTarget} câu/lượt). Bản Pro mở toàn bộ ${totalBankCount}+ câu N5–N1 (${PRO_GAME_BATCH_SIZE} câu/lượt) kèm AI phân tích chuyên sâu!`,
                  });
                }
              }}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderRadius: 14,
                borderWidth: 1,
                borderColor: isPro ? tokens.primary : tokens.gold,
                backgroundColor: isPro ? tokens.primaryTint : tokens.goldTint,
                paddingHorizontal: 12,
                paddingVertical: 8,
                gap: 8,
              }}
            >
              <View className="flex-row items-center gap-2 flex-1">
                {isPro ? (
                  <Brain size={15} color={tokens.primary} />
                ) : (
                  <Crown size={15} color={tokens.gold} />
                )}
                <Text
                  className="font-sans-semibold text-[11px] flex-1"
                  style={{ color: isPro ? tokens.primary : tokens.textPrimary }}
                >
                  {isPro
                    ? `Pro · ${batchResult.accessiblePoolCount}+ câu (${activeTotal} câu/lượt) · AI ưu tiên ${batchResult.weakIncludedCount} câu hay nhầm`
                    : `Miễn phí: ${batchResult.accessiblePoolCount} câu (${activeTotal} câu/lượt) · Chạm mở khóa 1.000+ câu Pro`}
                </Text>
              </View>
              {!isPro ? (
                <Badge variant="gold">
                  <Text>Nâng Pro</Text>
                </Badge>
              ) : null}
            </Pressable>
          </>
        )}

        <View className="gap-1.5">
          <View className="flex-row items-center justify-between">
            <Text variant="small">
              Câu {Math.min(roundIdx + 1, activeTotal)} / {activeTotal} · JLPT{' '}
              {level} ·{' '}
              {difficulty === 'hard'
                ? 'Khó'
                : difficulty === 'medium'
                  ? 'Bình thường'
                  : 'Dễ'}
            </Text>
            <View className="flex-row items-center gap-2">
              {popPoints !== null && (
                <Animated.View
                  entering={FadeIn.duration(160)}
                  style={{
                    borderRadius: 9999,
                    backgroundColor: tokens.primaryTint,
                    paddingHorizontal: 8,
                    paddingVertical: 2,
                  }}
                >
                  <Text
                    className="font-sans-bold text-xs"
                    style={{ color: tokens.primary }}
                  >
                    +{popPoints} XP
                  </Text>
                </Animated.View>
              )}
              <Text
                className="font-sans-bold text-xs"
                style={{ color: combo > 0 ? tokens.accent : tokens.textSecondary }}
              >
                Chuỗi đúng: {combo}x
              </Text>
            </View>
          </View>
          <Progress
            value={Math.round(
              (Math.min(roundIdx, activeTotal) / Math.max(1, activeTotal)) *
                100,
            )}
          />
        </View>

        {finished ? (
          <Card className="items-center gap-3.5 p-6">
            <View
              style={{
                width: 92,
                height: 76,
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              <Svg
                width={92}
                height={76}
                viewBox="0 0 92 76"
                style={{ position: 'absolute' }}
              >
                <Circle cx={18} cy={18} r={4} fill="#D99B26" />
                <Circle cx={74} cy={16} r={4} fill="#C83E37" />
                <Circle cx={46} cy={10} r={3.5} fill="#1F5E4B" />
                <Circle cx={46} cy={44} r={26} fill="#FDF3DC" />
              </Svg>
              <View className="flex-row items-center gap-2" style={{ marginTop: 8 }}>
                <HaruAvatar
                  avatarUrl="haru-preset://chibi"
                  size={44}
                  borderColor={tokens.primary}
                />
                <Award size={28} color={tokens.primary} />
              </View>
            </View>
            <Text variant="h2" className="text-center">
              Hoàn thành chặng {activeTotal} câu ({level})!
            </Text>
            <Text
              className="text-center text-sm"
              style={{ color: tokens.textSecondary }}
            >
              Tổng điểm: <Text className="font-sans-bold">{score}</Text> · Chính
              xác: <Text className="font-sans-bold">{batchSummary.accuracyPct}%</Text>{' '}
              · Phản xạ TB:{' '}
              <Text className="font-sans-bold">
                {(batchSummary.avgResponseMs / 1000).toFixed(1)}s
              </Text>
            </Text>

            {/* AI Telemetry Summary Box */}
            <View
              className="w-full gap-2 rounded-2xl p-3.5"
              style={{
                backgroundColor: tokens.exampleBg,
                borderWidth: 1,
                borderColor: tokens.border,
              }}
            >
              <View className="flex-row items-center gap-2">
                <Brain size={15} color={tokens.primary} />
                <Text
                  className="font-sans-bold text-xs"
                  style={{ color: tokens.primary }}
                >
                  AI Phân tích hiệu suất lượt chơi
                </Text>
              </View>
              <Text
                className="text-xs leading-relaxed"
                style={{ color: tokens.textPrimary }}
              >
                • Đã nắm vững & tạm ẩn khỏi hàng đợi:{' '}
                <Text className="font-sans-bold">
                  {batchResult.retiredMasteredCount} câu nhanh chuẩn
                </Text>
                {'\n'}• AI đánh dấu để lặp lại ở lượt tiếp:{' '}
                <Text className="font-sans-bold">
                  {batchSummary.weakItems.length} câu cần rèn thêm
                </Text>
              </Text>
              {batchSummary.weakItems.length > 0 && (
                <View className="flex-row flex-wrap gap-1.5 pt-1">
                  {batchSummary.weakItems.slice(0, 4).map((w, wIdx) => (
                    <Badge key={`weak-${wIdx}`} variant="hanko">
                      <Text numberOfLines={1}>{w}</Text>
                    </Badge>
                  ))}
                </View>
              )}
            </View>

            <Text
              className="text-center text-xs font-sans-semibold"
              style={{ color: tokens.textPrimary }}
            >
              Bạn có muốn tiếp tục chơi {batchResult.batchSizeTarget} câu mới
              nữa không?
            </Text>

            <View className="w-full gap-2.5 pt-1">
              <Button
                testID="continue-next-batch-button"
                className="rounded-full px-6"
                onPress={handleContinueNextBatch}
              >
                <Play size={16} color="#FFFFFF" />
                <Text>
                  Tiếp tục {batchResult.batchSizeTarget} câu (AI ôn câu hay sai)
                </Text>
              </Button>
              <Button
                variant="outline"
                className="rounded-full px-6"
                onPress={() => {
                  hapticLight();
                  resetRoundState(mode, level, difficulty, playMode, 0);
                }}
              >
                <RotateCcw size={15} color={tokens.textPrimary} />
                <Text>Làm mới chặng từ đầu</Text>
              </Button>
            </View>
          </Card>
        ) : mode === 'omikuji' && currentOmikuji ? (
          <OmikujiGame
            question={currentOmikuji}
            pureJapanese={pureJapanese}
            isLocked={Boolean(feedback?.ok)}
            shakeStyle={shakeStyle}
            onCorrect={handleCorrectAdvance}
            onWrong={handleWrongAttempt}
          />
        ) : mode === 'baccarat' && currentBaccarat ? (
          <JapaneseBaccaratGame
            round={currentBaccarat}
            pureJapanese={pureJapanese}
            isLocked={Boolean(feedback?.ok)}
            shakeStyle={shakeStyle}
            onCorrect={handleCorrectAdvance}
            onWrong={handleWrongAttempt}
          />
        ) : mode === 'chohan' && currentChohan ? (
          <JapaneseChohanGame
            round={currentChohan}
            pureJapanese={pureJapanese}
            isLocked={Boolean(feedback?.ok)}
            shakeStyle={shakeStyle}
            onCorrect={handleCorrectAdvance}
            onWrong={handleWrongAttempt}
          />
        ) : mode === 'lantern' && currentLantern ? (
          <>
            <Card className="items-center gap-3 p-5">
              <View className="flex-row items-center gap-2">
                <Badge variant="hanko">
                  <Text>Lồng đèn Kyoto</Text>
                </Badge>
                {currentLantern.sinoVi ? (
                  <Badge variant="outline">
                    <Text>{currentLantern.sinoVi}</Text>
                  </Badge>
                ) : null}
              </View>
              <Text variant="h2" className="text-center">
                {currentLantern.promptVi}
              </Text>
              <View className="flex-row items-center gap-2">
                <Text
                  className="font-jp-bold text-base"
                  style={{ color: tokens.primary }}
                >
                  {currentLantern.readingHint}
                </Text>
                <SpeakButton
                  text={currentLantern.audioText}
                  compact
                  size="sm"
                />
              </View>
            </Card>

            <Animated.View
              style={shakeStyle}
              className="flex-row flex-wrap justify-between gap-y-3"
            >
              {currentLantern.options.map((opt) => {
                const isTarget = feedback?.ok && opt === currentLantern.target;
                return (
                  <Pressable
                    key={opt}
                    onPress={() => handlePickLantern(opt)}
                    style={[
                      {
                        width: '48.2%',
                        minHeight: 112,
                        borderRadius: 22,
                        borderWidth: isTarget ? 2 : 1,
                        borderColor: isTarget ? tokens.primary : tokens.border,
                        backgroundColor: isTarget
                          ? tokens.primaryTint
                          : tokens.card,
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: 16,
                        gap: 6,
                      },
                      cardShadow,
                    ]}
                  >
                    <View
                      style={{
                        width: 24,
                        height: 5,
                        borderRadius: 3,
                        backgroundColor: tokens.accent,
                      }}
                    />
                    <Text
                      className="font-jp-bold text-[34px]"
                      style={{
                        color: isTarget ? tokens.primary : tokens.textPrimary,
                      }}
                    >
                      {opt}
                    </Text>
                  </Pressable>
                );
              })}
            </Animated.View>
          </>
        ) : mode === 'tower' && currentTower ? (
          <>
            <Card className="gap-2.5 p-5">
              <View className="flex-row items-center justify-between">
                <Badge variant="matcha">
                  <Text>Tầng {roundIdx + 1} · {currentTower.patternTag}</Text>
                </Badge>
                <SpeakButton text={currentTower.fullJa} compact size="sm" />
              </View>
              <Text variant="h3">{currentTower.meaningVi}</Text>

              {/* Built sentence staging box */}
              <View
                style={{
                  minHeight: 68,
                  borderRadius: 16,
                  borderWidth: 1.5,
                  borderStyle: 'dashed',
                  borderColor: feedback?.ok ? tokens.primary : tokens.border,
                  backgroundColor: feedback?.ok
                    ? tokens.primaryTint
                    : tokens.exampleBg,
                  padding: 12,
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                  gap: 8,
                  alignItems: 'center',
                }}
              >
                {pickedIndices.length === 0 ? (
                  <Text
                    className="text-xs"
                    style={{ color: tokens.textSecondary }}
                  >
                    Chạm từng khối từ bên dưới theo đúng trật tự câu...
                  </Text>
                ) : (
                  pickedIndices.map((idx, slot) => (
                    <View
                      key={`${idx}-${slot}`}
                      style={{
                        borderRadius: 10,
                        backgroundColor: tokens.card,
                        borderWidth: 1,
                        borderColor: tokens.primary,
                        paddingHorizontal: 10,
                        paddingVertical: 6,
                      }}
                    >
                      <Text
                        className="font-jp-bold text-sm"
                        style={{ color: tokens.primary }}
                      >
                        {currentTower.blocks[idx]}
                      </Text>
                    </View>
                  ))
                )}
              </View>

              <View className="flex-row gap-2 pt-1">
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-full"
                  disabled={pickedIndices.length === 0 || Boolean(feedback?.ok)}
                  onPress={() => {
                    hapticLight();
                    setPickedIndices((p) => p.slice(0, -1));
                    setFeedback(null);
                  }}
                >
                  <RotateCcw size={14} color={tokens.textPrimary} />
                  <Text>Hoàn tác</Text>
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="rounded-full"
                  disabled={pickedIndices.length === 0 || Boolean(feedback?.ok)}
                  onPress={() => {
                    hapticLight();
                    setPickedIndices([]);
                    setFeedback(null);
                  }}
                >
                  <Trash2 size={14} color={tokens.accent} />
                  <Text>Xóa xếp lại</Text>
                </Button>
              </View>
            </Card>

            {/* Scrambled Washi Blocks */}
            <View className="flex-row flex-wrap gap-2.5">
              {scrambledTowerBlocks.map((b) => {
                const used = pickedIndices.includes(b.origIdx);
                return (
                  <Pressable
                    key={b.origIdx}
                    disabled={used || Boolean(feedback?.ok)}
                    onPress={() => handlePickTowerBlock(b.origIdx)}
                    style={[
                      {
                        borderRadius: 14,
                        borderWidth: 1,
                        borderColor: used ? tokens.border : tokens.primary,
                        backgroundColor: used ? tokens.warmSand : tokens.card,
                        opacity: used ? 0.35 : 1,
                        paddingHorizontal: 14,
                        paddingVertical: 11,
                      },
                      !used ? cardShadow : undefined,
                    ]}
                  >
                    <Text
                      className="font-jp-bold text-base"
                      style={{ color: tokens.textPrimary }}
                    >
                      {b.text}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </>
        ) : mode === 'gate' && currentGate ? (
          <>
            <Card className="gap-3 p-5">
              <View className="flex-row items-center justify-between">
                <Badge variant="hanko">
                  <Text>Đấu trường Trợ từ</Text>
                </Badge>
                <Gamepad2 size={18} color={tokens.primary} />
              </View>
              <Text
                className="font-jp-bold text-[20px] leading-relaxed"
                style={{ color: tokens.textPrimary }}
              >
                {currentGate.beforeBlank}
                <Text
                  className="font-jp-bold text-[20px]"
                  style={{
                    backgroundColor: tokens.goldTint,
                    color: tokens.accent,
                  }}
                >
                  {'  （　）  '}
                </Text>
                {currentGate.afterBlank}
              </Text>
              <Text
                className="text-xs"
                style={{ color: tokens.textSecondary }}
              >
                Nghĩa: {currentGate.translationVi}
              </Text>
            </Card>

            <Animated.View style={shakeStyle} className="flex-row gap-2.5">
              {currentGate.gates.map((gateOpt) => {
                const isWinner =
                  feedback?.ok && gateOpt === currentGate.correctGate;
                return (
                  <Pressable
                    key={gateOpt}
                    onPress={() => handlePickGate(gateOpt)}
                    style={[
                      {
                        flex: 1,
                        minHeight: 116,
                        borderRadius: 20,
                        borderWidth: isWinner ? 2 : 1,
                        borderColor: isWinner ? tokens.primary : tokens.border,
                        backgroundColor: isWinner
                          ? tokens.primaryTint
                          : tokens.card,
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: 12,
                        gap: 8,
                      },
                      cardShadow,
                    ]}
                  >
                    <View
                      style={{
                        width: '72%',
                        height: 6,
                        borderRadius: 3,
                        backgroundColor: isWinner
                          ? tokens.primary
                          : tokens.accent,
                      }}
                    />
                    <Text
                      className="font-jp-bold text-[22px]"
                      style={{
                        color: isWinner ? tokens.primary : tokens.textPrimary,
                      }}
                    >
                      {gateOpt}
                    </Text>
                    <Text
                      className="text-[10px] font-sans-medium"
                      style={{ color: tokens.textSecondary }}
                    >
                      Chọn cổng
                    </Text>
                  </Pressable>
                );
              })}
            </Animated.View>
          </>
        ) : null}

        {feedback && (
          <View
            className="rounded-2xl p-4"
            style={{
              backgroundColor: feedback.ok
                ? tokens.primaryTint
                : isDark
                  ? '#361B1A'
                  : '#FDF2F1',
              borderWidth: 1,
              borderColor: feedback.ok ? tokens.primary : tokens.accent,
            }}
          >
            <Text
              className="font-sans-semibold text-xs leading-relaxed"
              style={{
                color: feedback.ok ? tokens.primary : tokens.accent,
              }}
            >
              {feedback.message}
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
