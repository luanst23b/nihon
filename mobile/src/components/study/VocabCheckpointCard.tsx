import { CheckCircle2, RotateCcw, Sparkles, XCircle } from 'lucide-react-native';
import React, { useMemo, useRef, useState } from 'react';
import { Pressable, View } from 'react-native';
import { haruApi } from '@/src/api/haru-api';
import { SpeakButton } from '@/src/components/study/SpeakButton';
import { Badge, Button, Card, Progress, Text } from '@/src/components/ui';
import { hapticError, hapticLight, hapticSuccess } from '@/src/lib/haptics';
import { buildVocabCheckpointQuestions } from '@/src/lib/lesson-exercises';
import { useAuthStore } from '@/src/stores/auth-store';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';
import type { JlptLevel, Vocabulary } from '@/src/types';

export interface VocabCheckpointCardProps {
  lessonSlug: string;
  level: JlptLevel;
  batchIndex: number;
  startWordNumber: number;
  endWordNumber: number;
  batchVocab: Vocabulary[];
  allVocab: Vocabulary[];
}

export function VocabCheckpointCard({
  lessonSlug,
  level,
  batchIndex,
  startWordNumber,
  endWordNumber,
  batchVocab,
  allVocab,
}: VocabCheckpointCardProps) {
  const { tokens, isDark } = useHaruTheme();
  const user = useAuthStore((s) => s.user);
  const questions = useMemo(
    () => buildVocabCheckpointQuestions(batchVocab, allVocab, batchIndex),
    [batchVocab, allVocab, batchIndex],
  );

  const [stepIdx, setStepIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [results, setResults] = useState<
    { word: string; isCorrect: boolean }[]
  >([]);
  const [completed, setCompleted] = useState(false);
  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  if (questions.length === 0) return null;

  const currentQ = questions[stepIdx];
  const cardShadow = isDark ? {} : HARU_CARD_SHADOW;

  const handleSelectOption = (option: string) => {
    if (!currentQ || selectedOpt !== null) return;
    setSelectedOpt(option);
    const isCorrect = option === currentQ.correctAnswer;
    if (isCorrect) hapticSuccess();
    else hapticError();

    const nextResults = [...results, { word: currentQ.word, isCorrect }];
    setResults(nextResults);

    if (advanceTimerRef.current) clearTimeout(advanceTimerRef.current);
    advanceTimerRef.current = setTimeout(() => {
      advanceTimerRef.current = null;
      if (stepIdx + 1 >= questions.length) {
        setCompleted(true);
        const correctCount = nextResults.filter((r) => r.isCorrect).length;
        const accuracyPct = Math.round(
          (correctCount / Math.max(1, nextResults.length)) * 100,
        );
        if (user?.id) {
          void haruApi
            .recordPracticeActivity({
              type: 'VOCAB_CHECKPOINT',
              level,
              targetId: `${lessonSlug}-cp-${batchIndex + 1}`,
              score: accuracyPct,
              passed: accuracyPct >= 65,
              weakItems: nextResults
                .filter((r) => !r.isCorrect)
                .map((r) => r.word),
              strongItems: nextResults
                .filter((r) => r.isCorrect)
                .map((r) => r.word),
            })
            .catch(() => undefined);
        }
      } else {
        setStepIdx((s) => s + 1);
        setSelectedOpt(null);
      }
    }, 850);
  };

  const handleReset = () => {
    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    hapticLight();
    setStepIdx(0);
    setSelectedOpt(null);
    setResults([]);
    setCompleted(false);
  };

  const correctTotal = results.filter((r) => r.isCorrect).length;

  return (
    <Card
      testID={`vocab-checkpoint-${batchIndex}`}
      className="gap-3 p-5"
      style={[
        {
          borderWidth: 1.5,
          borderColor: completed ? tokens.primary : tokens.gold,
          borderLeftWidth: 4,
          borderLeftColor: tokens.primary,
          backgroundColor: isDark ? tokens.card : '#FFFCF5',
        },
        cardShadow,
      ]}
    >
      <View className="flex-row items-center justify-between gap-2">
        <View className="flex-row items-center gap-2 flex-1">
          <Sparkles size={16} color={tokens.gold} />
          <View className="flex-1">
            <Text
              className="font-sans-bold text-sm"
              style={{ color: tokens.textPrimary }}
            >
              Kiểm tra nhanh · Từ {startWordNumber}–{endWordNumber}
            </Text>
            <Text className="text-[11px]" style={{ color: tokens.textSecondary }}>
              Củng cố nghĩa & điền từ vào câu ngay sau cụm 20 từ
            </Text>
          </View>
        </View>
        <Badge variant="gold">
          <Text>
            {completed
              ? `${correctTotal}/${questions.length}`
              : `${stepIdx + 1}/${questions.length}`}
          </Text>
        </Badge>
      </View>

      <Progress
        value={Math.round(
          ((completed ? questions.length : stepIdx + 1) / questions.length) *
            100,
        )}
      />

      {completed ? (
        <View className="items-center gap-3 py-2">
          <CheckCircle2 size={32} color={tokens.primary} />
          <Text
            className="font-sans-bold text-base text-center"
            style={{ color: tokens.textPrimary }}
          >
            Hoàn thành chặng từ {startWordNumber}–{endWordNumber}! ({correctTotal}/
            {questions.length} câu đúng)
          </Text>
          <Button
            size="sm"
            variant="outline"
            className="rounded-full"
            onPress={handleReset}
          >
            <RotateCcw size={14} color={tokens.textPrimary} />
            <Text>Ôn lại chặng này</Text>
          </Button>
        </View>
      ) : currentQ ? (
        <View className="gap-2.5">
          <View className="flex-row items-center justify-between">
            <Badge
              variant={currentQ.kind === 'cloze' ? 'hanko' : 'matcha'}
            >
              <Text>
                {currentQ.kind === 'cloze'
                  ? 'Điền từ vào câu'
                  : 'Từ vựng ↔ Nghĩa'}
              </Text>
            </Badge>
            <SpeakButton text={currentQ.audioText} compact size="sm" />
          </View>

          <View
            style={{
              borderRadius: 14,
              backgroundColor: tokens.exampleBg,
              padding: 12,
              gap: 3,
            }}
          >
            <Text
              className="font-jp-bold text-base leading-relaxed"
              style={{ color: tokens.textPrimary }}
            >
              {currentQ.prompt}
            </Text>
            {currentQ.promptViHint ? (
              <Text
                className="text-xs"
                style={{ color: tokens.textSecondary }}
              >
                {currentQ.promptViHint}
              </Text>
            ) : null}
          </View>

          <View className="gap-2">
            {currentQ.options.map((opt, idx) => {
              const chosen = selectedOpt === opt;
              const isCorrect =
                selectedOpt !== null && opt === currentQ.correctAnswer;
              const isWrongPicked =
                chosen && opt !== currentQ.correctAnswer;
              return (
                <Pressable
                  key={`${currentQ.id}-opt-${idx}`}
                  disabled={selectedOpt !== null}
                  onPress={() => handleSelectOption(opt)}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderRadius: 14,
                    borderWidth: isCorrect || isWrongPicked ? 1.5 : 1,
                    borderColor: isCorrect
                      ? tokens.primary
                      : isWrongPicked
                        ? tokens.accent
                        : tokens.border,
                    backgroundColor: isCorrect
                      ? tokens.primaryTint
                      : isWrongPicked
                        ? tokens.accentTint
                        : tokens.card,
                    paddingHorizontal: 14,
                    paddingVertical: 11,
                  }}
                >
                  <Text
                    className={
                      currentQ.kind === 'cloze'
                        ? 'font-jp-bold text-sm flex-1'
                        : 'font-sans-medium text-sm flex-1'
                    }
                    style={{
                      color: isCorrect
                        ? tokens.primary
                        : isWrongPicked
                          ? tokens.accent
                          : tokens.textPrimary,
                    }}
                  >
                    {opt}
                  </Text>
                  {isCorrect ? (
                    <CheckCircle2 size={16} color={tokens.primary} />
                  ) : isWrongPicked ? (
                    <XCircle size={16} color={tokens.accent} />
                  ) : null}
                </Pressable>
              );
            })}
          </View>

          {selectedOpt !== null && (
            <Text
              className="text-xs font-sans-semibold"
              style={{
                color:
                  selectedOpt === currentQ.correctAnswer
                    ? tokens.primary
                    : tokens.accent,
              }}
            >
              {currentQ.explanation}
            </Text>
          )}
        </View>
      ) : null}
    </Card>
  );
}

