import {
  CheckCircle2,
  Square,
  Volume2,
} from 'lucide-react-native';
import React, { useEffect, useRef, useState } from 'react';
import {
  Pressable,
  ScrollView,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  HaruBilingualVideoPlayer,
  type VideoPlaybackRate,
  type VideoSubtitleMode,
} from '@/src/components/study/HaruBilingualVideoPlayer';
import { HaruBackButton } from '@/src/components/study/HaruBackButton';
import { RubyText } from '@/src/components/study/RubyText';
import { SpeakButton } from '@/src/components/study/SpeakButton';
import { Badge, Button, Card, Text } from '@/src/components/ui';
import {
  ROLE_META,
  VIDEO_EPISODES_BY_LEVEL,
  VIDEO_LEVEL_META,
  type VideoEpisode,
} from '@/src/data/video-lessons';
import { speakJapaneseText, stopJapaneseSpeech } from '@/src/lib/audio';
import { ALL_JLPT_LEVELS } from '@/src/lib/curriculum-meta';
import { hapticLight, hapticSelection } from '@/src/lib/haptics';
import { useAuthStore } from '@/src/stores/auth-store';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';
import type { JlptLevel } from '@/src/types';

export default function VideoImmersionScreen() {
  const { tokens, isDark } = useHaruTheme();

  const user = useAuthStore((s) => s.user);
  const [level, setLevel] = useState<JlptLevel>(user?.jlptLevel ?? 'N5');
  const episodes = VIDEO_EPISODES_BY_LEVEL[level] ?? [];
  const [selectedEp, setSelectedEp] = useState<VideoEpisode | null>(
    episodes[0] ?? null,
  );

  useEffect(() => {
    if (user?.jlptLevel) {
      setLevel(user.jlptLevel);
      setSelectedEp(VIDEO_EPISODES_BY_LEVEL[user.jlptLevel]?.[0] ?? null);
    }
  }, [user?.jlptLevel]);

  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [playingAll, setPlayingAll] = useState(false);
  const [speedRate, setSpeedRate] = useState<VideoPlaybackRate>(1);
  const [subtitleMode, setSubtitleMode] =
    useState<VideoSubtitleMode>('bilingual');
  const [loopLine, setLoopLine] = useState(false);

  const seqGenRef = useRef(0);
  const speedRateRef = useRef<VideoPlaybackRate>(1);
  const loopLineRef = useRef(false);

  speedRateRef.current = speedRate;
  loopLineRef.current = loopLine;

  const currentEp =
    selectedEp && selectedEp.level === level ? selectedEp : episodes[0];
  const cardShadow = isDark ? {} : HARU_CARD_SHADOW;

  const stopSequentialAudio = () => {
    seqGenRef.current += 1;
    setPlayingAll(false);
    stopJapaneseSpeech();
  };

  useEffect(() => {
    return () => {
      seqGenRef.current += 1;
      stopJapaneseSpeech();
    };
  }, []);

  const playFromIndex = async (startIdx: number) => {
    if (!currentEp?.lines.length) return;
    stopSequentialAudio();
    const gen = ++seqGenRef.current;
    setPlayingAll(true);
    try {
      let i = Math.max(0, Math.min(startIdx, currentEp.lines.length - 1));
      let loopGuards = 0;
      while (i < currentEp.lines.length && seqGenRef.current === gen) {
        const line = currentEp.lines[i];
        setActiveLineIdx(i);
        await speakJapaneseText(line.jpRuby, {
          gender: line.gender,
          rate: speedRateRef.current,
        });
        if (seqGenRef.current !== gen) break;
        if (loopLineRef.current && loopGuards < 20) {
          loopGuards += 1;
          continue;
        }
        loopGuards = 0;
        i += 1;
      }
    } finally {
      if (seqGenRef.current === gen) {
        setPlayingAll(false);
      }
    }
  };

  const speakSingleLine = async (idx: number) => {
    if (!currentEp?.lines[idx]) return;
    stopSequentialAudio();
    const line = currentEp.lines[idx];
    setActiveLineIdx(idx);
    await speakJapaneseText(line.jpRuby, {
      gender: line.gender,
      rate: speedRateRef.current,
    });
  };

  const handleTogglePlayAll = async () => {
    if (!currentEp?.lines.length) return;
    hapticLight();
    if (playingAll) {
      stopSequentialAudio();
      return;
    }
    const startIdx =
      activeLineIdx >= currentEp.lines.length - 1 ? 0 : activeLineIdx;
    await playFromIndex(startIdx);
  };

  const handleSelectLine = (idx: number) => {
    if (!currentEp?.lines.length) return;
    hapticSelection();
    if (playingAll) {
      void playFromIndex(idx);
    } else {
      void speakSingleLine(idx);
    }
  };

  const handlePrevLine = () => {
    if (!currentEp?.lines.length) return;
    const prevIdx = Math.max(0, activeLineIdx - 1);
    handleSelectLine(prevIdx);
  };

  const handleNextLine = () => {
    if (!currentEp?.lines.length) return;
    const nextIdx = Math.min(currentEp.lines.length - 1, activeLineIdx + 1);
    handleSelectLine(nextIdx);
  };

  const handleCycleSpeed = () => {
    hapticSelection();
    setSpeedRate((prev) => (prev === 0.75 ? 1 : prev === 1 ? 1.25 : 0.75));
  };

  const handleCycleSubtitles = () => {
    hapticSelection();
    setSubtitleMode((prev) =>
      prev === 'bilingual' ? 'ja' : prev === 'ja' ? 'off' : 'bilingual',
    );
  };

  const handleToggleLoop = () => {
    hapticSelection();
    setLoopLine((prev) => !prev);
  };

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
        <View className="flex-row items-center gap-3">
          <HaruBackButton />
          <View className="flex-1">
            <Text
              className="font-sans-bold text-[18px]"
              style={{ color: tokens.textPrimary }}
            >
              125 Tập Hội thoại Song ngữ
            </Text>
            <Text className="text-xs" style={{ color: tokens.textSecondary }}>
              {VIDEO_LEVEL_META[level].titleVi}
            </Text>
          </View>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8, paddingTop: 10 }}
        >
          {ALL_JLPT_LEVELS.map((lvl) => {
            const active = lvl === level;
            return (
              <Pressable
                key={lvl}
                onPress={() => {
                  hapticSelection();
                  stopSequentialAudio();
                  setLevel(lvl);
                  const first = VIDEO_EPISODES_BY_LEVEL[lvl]?.[0] ?? null;
                  setSelectedEp(first);
                  setActiveLineIdx(0);
                  setQuizAnswers({});
                }}
                style={{
                  borderRadius: 9999,
                  borderWidth: active ? 0 : 1,
                  borderColor: tokens.border,
                  backgroundColor: active ? tokens.primary : tokens.card,
                  paddingHorizontal: 14,
                  paddingVertical: 7,
                }}
              >
                <Text
                  className="font-sans-bold text-xs"
                  style={{ color: active ? '#FFFFFF' : tokens.textPrimary }}
                >
                  {lvl} ({VIDEO_EPISODES_BY_LEVEL[lvl].length})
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
        {/* Episode Switcher */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8 }}
        >
          {episodes.map((ep) => {
            const active = ep.id === currentEp?.id;
            return (
              <Pressable
                key={ep.id}
                onPress={() => {
                  hapticSelection();
                  stopSequentialAudio();
                  setSelectedEp(ep);
                  setActiveLineIdx(0);
                  setQuizAnswers({});
                }}
                style={[
                  {
                    maxWidth: 205,
                    borderRadius: 14,
                    borderWidth: active ? 1.5 : 1,
                    borderColor: active ? tokens.primary : tokens.border,
                    backgroundColor: active ? tokens.chatMint : tokens.card,
                    padding: 12,
                  },
                  !active ? cardShadow : undefined,
                ]}
              >
                <Text
                  className="font-sans-bold text-xs"
                  style={{ color: tokens.primary }}
                >
                  Tập {ep.episodeNo} · {ep.durationLabel}
                </Text>
                <Text
                  numberOfLines={1}
                  className="mt-0.5 font-sans-semibold text-xs"
                  style={{ color: tokens.textPrimary }}
                >
                  {ep.titleVi}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {currentEp && (
          <>
            {/* Self-Contained Animated 3D Bilingual Video Player */}
            <HaruBilingualVideoPlayer
              episode={currentEp}
              activeLineIdx={activeLineIdx}
              playingAll={playingAll}
              speedRate={speedRate}
              subtitleMode={subtitleMode}
              loopLine={loopLine}
              showFurigana
              onTogglePlay={() => void handleTogglePlayAll()}
              onSelectLine={handleSelectLine}
              onPrevLine={handlePrevLine}
              onNextLine={handleNextLine}
              onCycleSpeed={handleCycleSpeed}
              onCycleSubtitles={handleCycleSubtitles}
              onToggleLoop={handleToggleLoop}
            />

            <Card className="gap-2.5 p-4">
              <View className="flex-row items-center justify-between gap-2">
                <Badge variant="hanko">
                  <Text>{currentEp.sceneLabel}</Text>
                </Badge>
                <Pressable
                  onPress={() => void handleTogglePlayAll()}
                  hitSlop={6}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 6,
                    paddingHorizontal: 12,
                    paddingVertical: 6,
                    borderRadius: 9999,
                    backgroundColor: playingAll
                      ? tokens.primary
                      : tokens.primaryTint,
                  }}
                >
                  {playingAll ? (
                    <Square size={13} color="#FFFFFF" fill="#FFFFFF" />
                  ) : (
                    <Volume2 size={15} color={tokens.primary} />
                  )}
                  <Text
                    className="font-sans-semibold text-xs"
                    style={{
                      color: playingAll ? '#FFFFFF' : tokens.primary,
                    }}
                  >
                    {playingAll
                      ? `Dừng (${activeLineIdx + 1}/${currentEp.lines.length})`
                      : 'Nghe cả đoạn'}
                  </Text>
                </Pressable>
              </View>
              <Text variant="h3">{currentEp.titleVi}</Text>
              <Text
                className="font-jp text-sm"
                style={{ color: tokens.primary }}
              >
                {currentEp.titleJp}
              </Text>
              <Text
                className="text-xs leading-relaxed"
                style={{ color: tokens.textSecondary }}
              >
                {currentEp.summaryVi}
              </Text>
            </Card>

            {/* Line-by-line Interactive Script */}
            {currentEp.lines.map((line, idx) => {
              const selected = idx === activeLineIdx;
              return (
                <Pressable
                  key={line.id}
                  onPress={() => {
                    hapticSelection();
                    setActiveLineIdx(idx);
                  }}
                >
                  <Card
                    className="gap-2.5 p-4"
                    style={{
                      borderColor: selected ? tokens.primary : tokens.border,
                      borderWidth: selected ? 1.5 : 1,
                    }}
                  >
                    <View className="flex-row items-center justify-between">
                      <View className="flex-row items-center gap-2">
                        <Badge variant="matcha">
                          <Text>{line.speaker}</Text>
                        </Badge>
                        <Text variant="small">{line.timeLabel}</Text>
                      </View>
                      <SpeakButton
                        text={line.jpRuby}
                        options={{ gender: line.gender }}
                        compact
                        size="sm"
                      />
                    </View>

                    <RubyText ruby={line.jpRuby} showFurigana />
                    <Text
                      className="text-xs font-sans-medium"
                      style={{ color: tokens.textSecondary }}
                    >
                      {line.vi}
                    </Text>

                    {selected && (
                      <View
                        className="mt-1 gap-2 rounded-xl p-3"
                        style={{ backgroundColor: tokens.exampleBg }}
                      >
                        <View className="flex-row flex-wrap gap-1.5">
                          {line.tokens.map((tok, tIdx) => (
                            <Badge key={tIdx} variant="outline">
                              <Text>
                                {tok.text} ({ROLE_META[tok.role]?.label}):{' '}
                                {tok.meaningVi}
                              </Text>
                            </Badge>
                          ))}
                        </View>
                        <View
                          className="pt-2"
                          style={{
                            borderTopWidth: 1,
                            borderTopColor: tokens.border,
                          }}
                        >
                          <Text
                            className="font-jp-bold text-xs"
                            style={{ color: tokens.primary }}
                          >
                            {line.grammarPoint.pattern} —{' '}
                            {line.grammarPoint.formulaVi}
                          </Text>
                          <Text
                            className="mt-0.5 text-xs"
                            style={{ color: tokens.textSecondary }}
                          >
                            {line.grammarPoint.explanationVi}
                          </Text>
                        </View>
                      </View>
                    )}
                  </Card>
                </Pressable>
              );
            })}

            {/* Comprehension Quiz */}
            {currentEp.comprehensionQuiz.length > 0 && (
              <Card className="gap-3 p-4">
                <Text variant="h3">Kiểm tra hiểu bài</Text>
                {currentEp.comprehensionQuiz.map((q) => {
                  const chosen = quizAnswers[q.id];
                  const answered = chosen !== undefined;
                  return (
                    <View key={q.id} className="gap-2">
                      <Text
                        className="font-sans-semibold text-xs"
                        style={{ color: tokens.textPrimary }}
                      >
                        {q.questionVi}
                      </Text>
                      {q.options.map((opt, oIdx) => {
                        const isCorrect = oIdx === q.correctIndex;
                        const isChosen = chosen === oIdx;
                        return (
                          <Button
                            key={oIdx}
                            size="sm"
                            variant={
                              answered
                                ? isCorrect
                                  ? 'default'
                                  : isChosen
                                    ? 'destructive'
                                    : 'outline'
                                : 'outline'
                            }
                            onPress={() =>
                              setQuizAnswers((prev) => ({
                                ...prev,
                                [q.id]: oIdx,
                              }))
                            }
                          >
                            <Text>{opt}</Text>
                          </Button>
                        );
                      })}
                      {answered && (
                        <View
                          className="flex-row items-center gap-1.5 rounded-xl p-2.5"
                          style={{ backgroundColor: tokens.primaryTint }}
                        >
                          <CheckCircle2 size={14} color={tokens.primary} />
                          <Text
                            className="flex-1 text-[11px]"
                            style={{ color: tokens.textPrimary }}
                          >
                            {q.explanationVi}
                          </Text>
                        </View>
                      )}
                    </View>
                  );
                })}
              </Card>
            )}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
