import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { router, useNavigation } from 'expo-router';
import { ArrowRight, Award, Check, Mic, RefreshCw, Square } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { haruApi } from '@/src/api/haru-api';
import { HaruBackButton } from '@/src/components/study/HaruBackButton';
import { SpeakButton } from '@/src/components/study/SpeakButton';
import {
  Badge,
  Button,
  Card,
  Input,
  Progress,
  Text,
} from '@/src/components/ui';
import { hapticError, hapticSelection, hapticSuccess } from '@/src/lib/haptics';
import { useMobileVoiceRecorder } from '@/src/lib/use-voice-recorder';
import { useAuthStore } from '@/src/stores/auth-store';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';
import type { PlacementReport } from '@/src/types';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function PlacementTestScreen() {
  const { tokens, isDark } = useHaruTheme();

  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);
  const queryClient = useQueryClient();
  const recorder = useMobileVoiceRecorder();
  const navigation = useNavigation();

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [writtenText, setWrittenText] = useState('');
  const [spokenText, setSpokenText] = useState('');
  const [audioClip, setAudioClip] = useState<{
    base64: string;
    mimeType: string;
  } | null>(null);
  const [report, setReport] = useState<PlacementReport | null>(null);

  const hasUnsavedWork =
    !report &&
    (Object.keys(answers).length > 0 ||
      writtenText.trim().length > 0 ||
      spokenText.trim().length > 0 ||
      Boolean(audioClip));

  useEffect(() => {
    const typedNav = navigation as unknown as {
      addListener: (
        event: 'beforeRemove',
        cb: (e: {
          preventDefault: () => void;
          data: { action: Parameters<typeof navigation.dispatch>[0] };
        }) => void,
      ) => () => void;
    };
    const unsubscribe = typedNav.addListener('beforeRemove', (e) => {
      if (!hasUnsavedWork) return;
      e.preventDefault();
      Alert.alert(
        'Thoát bài Test 4 kỹ năng?',
        'Các câu trả lời bạn đã chọn chưa nộp sẽ bị mất nếu rời màn hình ngay lúc này.',
        [
          { text: 'Làm tiếp', style: 'cancel' },
          {
            text: 'Thoát',
            style: 'destructive',
            onPress: () => navigation.dispatch(e.data.action),
          },
        ],
      );
    });
    return unsubscribe;
  }, [hasUnsavedWork, navigation]);

  const { data: bank, isLoading } = useQuery({
    queryKey: ['placement-questions'],
    queryFn: () => haruApi.getPlacementQuestions(),
    enabled: Boolean(user?.id),
  });

  const submitMutation = useMutation({
    mutationFn: () =>
      haruApi.submitPlacementTest({
        answers,
        writtenText: writtenText.trim() || undefined,
        spokenText: spokenText.trim() || undefined,
        spokenAudioBase64: audioClip?.base64,
        spokenAudioMimeType: audioClip?.mimeType,
      }),
    onSuccess: (res) => {
      hapticSuccess();
      setReport(res);
      if (user) {
        setUser({ ...user, jlptLevel: res.detectedLevel });
      }
      void queryClient.invalidateQueries({ queryKey: ['placement-status'] });
      void queryClient.invalidateQueries({ queryKey: ['progress-summary'] });
      void queryClient.invalidateQueries({ queryKey: ['daily-plan'] });
      void queryClient.invalidateQueries({ queryKey: ['courses'] });
      void queryClient.invalidateQueries({ queryKey: ['readiness'] });
    },
    onError: () => {
      hapticError();
    },
  });

  const toggleAudio = async () => {
    if (!recorder.isRecording) {
      await recorder.startRecording();
      return;
    }
    const res = await recorder.stopRecording();
    if (res.ok) {
      hapticSuccess();
      setAudioClip({ base64: res.clip.base64, mimeType: res.clip.mimeType });
    } else {
      hapticError();
    }
  };

  const cardShadow = isDark ? {} : HARU_CARD_SHADOW;

  if (!user) {
    return (
      <SafeAreaView
        className="flex-1 p-6"
        style={{ backgroundColor: tokens.background }}
      >
        <HaruBackButton style={{ marginBottom: 16 }} />
        <Card className="my-auto items-center gap-3.5 p-6">
          <View
            style={{
              width: 56,
              height: 56,
              borderRadius: 28,
              backgroundColor: tokens.primaryTint,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Award size={28} color={tokens.primary} />
          </View>
          <Text variant="h3" className="text-center">
            Đăng nhập để làm bài Test 4 kỹ năng
          </Text>
          <Text variant="muted" className="text-center text-xs leading-relaxed">
            Kết quả đánh giá 4 kỹ năng sẽ tự động đồng bộ cấp độ JLPT phù hợp
            nhất cho tài khoản của bạn.
          </Text>
          <Button
            className="mt-1 rounded-full px-6"
            onPress={() => router.push('/(auth)/login')}
          >
            <Text>Đăng nhập ngay</Text>
          </Button>
        </Card>
      </SafeAreaView>
    );
  }

  const totalMcq = bank?.mcqItems.length ?? 0;
  const answeredCount = Object.keys(answers).length;

  return (
    <SafeAreaView
      edges={['top']}
      className="flex-1"
      style={{ backgroundColor: tokens.background }}
    >
      <View
        className="flex-row items-center gap-3 px-4 py-3"
        style={{
          borderBottomWidth: 1,
          borderBottomColor: tokens.border,
          backgroundColor: tokens.background,
        }}
      >
        <HaruBackButton />
        <View className="flex-1">
          <Text
            className="font-sans-bold text-[17px]"
            style={{ color: tokens.textPrimary }}
          >
            Test trình độ 4 kỹ năng
          </Text>
          <Text className="text-xs" style={{ color: tokens.textSecondary }}>
            Đánh giá năng lực &amp; đồng bộ lộ trình
          </Text>
        </View>
        {!report && totalMcq > 0 && (
          <View
            style={{
              borderRadius: 9999,
              backgroundColor: tokens.goldTint,
              paddingHorizontal: 11,
              paddingVertical: 5,
            }}
          >
            <Text
              className="font-sans-bold text-xs"
              style={{ color: isDark ? '#F5C469' : '#6A4712' }}
            >
              {answeredCount}/{totalMcq} câu
            </Text>
          </View>
        )}
      </View>

      {isLoading || !bank ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color={tokens.primary} />
        </View>
      ) : report ? (
        <ScrollView
          contentContainerStyle={{ padding: 16, paddingBottom: 36, gap: 14 }}
        >
          <Card className="items-center gap-3 p-6">
            <View
              style={{
                width: 62,
                height: 62,
                borderRadius: 31,
                backgroundColor: tokens.primaryTint,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Award size={32} color={tokens.primary} />
            </View>
            <Badge variant="hanko">
              <Text>Trình độ phù hợp: JLPT {report.detectedLevel}</Text>
            </Badge>
            <Text variant="h2">Tổng điểm: {report.overallScore}/100</Text>
            <Text variant="muted" className="text-center text-xs leading-relaxed">
              {report.levelSummaryVi}
            </Text>
          </Card>

          <Card className="gap-3 p-5">
            <Text variant="h3">Điểm 4 kỹ năng</Text>
            <View className="gap-2">
              <View className="flex-row justify-between">
                <Text variant="small">Từ vựng &amp; Ngữ pháp</Text>
                <Text className="font-sans-bold text-xs">
                  {report.skillScores.grammarVocab}%
                </Text>
              </View>
              <Progress value={report.skillScores.grammarVocab} />
            </View>
            <View className="gap-2">
              <View className="flex-row justify-between">
                <Text variant="small">Đọc hiểu</Text>
                <Text className="font-sans-bold text-xs">
                  {report.skillScores.reading}%
                </Text>
              </View>
              <Progress value={report.skillScores.reading} />
            </View>
            <View className="gap-2">
              <View className="flex-row justify-between">
                <Text variant="small">Nghe hiểu</Text>
                <Text className="font-sans-bold text-xs">
                  {report.skillScores.listening}%
                </Text>
              </View>
              <Progress value={report.skillScores.listening} />
            </View>
            <View className="gap-2">
              <View className="flex-row justify-between">
                <Text variant="small">Viết &amp; Nói</Text>
                <Text className="font-sans-bold text-xs">
                  {report.skillScores.speakingWriting}%
                </Text>
              </View>
              <Progress value={report.skillScores.speakingWriting} />
            </View>
          </Card>

          {report.recommendedLessons && report.recommendedLessons.length > 0 && (
            <Card className="gap-2.5 p-5">
              <Text variant="h3">
                Bài học gợi ý cho lộ trình {report.detectedLevel}
              </Text>
              {report.recommendedLessons.slice(0, 3).map((lesson) => (
                <Pressable
                  key={lesson.slug}
                  onPress={() => router.push(`/lessons/${lesson.slug}`)}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderRadius: 12,
                    borderWidth: 1,
                    borderColor: tokens.border,
                    backgroundColor: tokens.exampleBg,
                    padding: 12,
                  }}
                >
                  <View className="flex-1 pr-2">
                    <Text
                      className="font-sans-bold text-xs"
                      style={{ color: tokens.primary }}
                    >
                      Bài {String(lesson.order).padStart(2, '0')}
                    </Text>
                    <Text
                      numberOfLines={1}
                      className="font-sans-semibold text-sm"
                      style={{ color: tokens.textPrimary }}
                    >
                      {lesson.title}
                    </Text>
                  </View>
                  <ArrowRight size={16} color={tokens.primary} />
                </Pressable>
              ))}
            </Card>
          )}

          <Button
            className="rounded-full"
            onPress={() => router.replace('/(tabs)/lessons')}
          >
            <Text>Bắt đầu học lộ trình {report.detectedLevel}</Text>
            <ArrowRight size={17} color="#FFFFFF" />
          </Button>
        </ScrollView>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: 16, paddingBottom: 42, gap: 15 }}
        >
          {totalMcq > 0 && (
            <View className="gap-1.5">
              <Progress
                value={Math.round((answeredCount / Math.max(1, totalMcq)) * 100)}
              />
            </View>
          )}

          {bank.mcqItems.map((q, idx) => (
            <Card key={q.id} className="gap-3 p-5">
              <View className="flex-row items-center justify-between gap-2">
                <Badge variant="matcha">
                  <Text>
                    Câu {idx + 1} · {q.tier}
                  </Text>
                </Badge>
                {q.audioScriptJa && (
                  <SpeakButton
                    text={q.audioScriptJa}
                    options={{ rate: q.speechRate ?? 0.95 }}
                    label="Nghe câu hỏi"
                  />
                )}
              </View>

              {q.passageJp && (
                <View
                  style={{
                    borderRadius: 12,
                    backgroundColor: tokens.exampleBg,
                    borderLeftWidth: 3,
                    borderLeftColor: tokens.primary,
                    padding: 12,
                  }}
                >
                  <Text
                    className="font-jp text-xs leading-relaxed"
                    style={{ color: tokens.textPrimary }}
                  >
                    {q.passageJp}
                  </Text>
                </View>
              )}

              <Text
                className="font-sans-semibold text-xs"
                style={{ color: tokens.textSecondary }}
              >
                {q.promptVi}
              </Text>
              {q.promptJp && (
                <Text
                  className="font-jp-bold text-[17px] leading-snug"
                  style={{ color: tokens.textPrimary }}
                >
                  {q.promptJp}
                </Text>
              )}

              <View className="gap-2 pt-1">
                {q.options.map((opt, oIdx) => {
                  const chosen = answers[q.id] === oIdx;
                  const letter = OPTION_LETTERS[oIdx] ?? String(oIdx + 1);
                  return (
                    <Pressable
                      key={oIdx}
                      onPress={() => {
                        hapticSelection();
                        setAnswers((prev) => ({ ...prev, [q.id]: oIdx }));
                      }}
                      style={[
                        {
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          borderRadius: 14,
                          borderWidth: chosen ? 1.5 : 1,
                          borderColor: chosen ? tokens.primary : tokens.border,
                          backgroundColor: chosen
                            ? tokens.chatMint
                            : tokens.card,
                          paddingHorizontal: 12,
                          paddingVertical: 11,
                        },
                        !chosen ? cardShadow : undefined,
                      ]}
                    >
                      <View className="flex-1 flex-row items-center gap-2.5 pr-2">
                        <View
                          style={{
                            width: 26,
                            height: 26,
                            borderRadius: 13,
                            backgroundColor: chosen
                              ? tokens.primary
                              : tokens.warmSand,
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Text
                            className="font-sans-bold text-[11px]"
                            style={{
                              color: chosen ? '#FFFFFF' : tokens.textPrimary,
                            }}
                          >
                            {letter}
                          </Text>
                        </View>
                        <Text
                          className="flex-1 font-jp text-sm"
                          style={{ color: tokens.textPrimary }}
                        >
                          {opt}
                        </Text>
                      </View>
                      {chosen && <Check size={16} color={tokens.primary} />}
                    </Pressable>
                  );
                })}
              </View>
            </Card>
          ))}

          {/* Writing & Speaking Section */}
          <Card className="gap-3.5 p-5">
            <Text variant="h3">{bank.writingPrompt.titleVi}</Text>
            <Text variant="muted" className="text-xs leading-relaxed">
              {bank.writingPrompt.instructionVi}
            </Text>
            <Input
              value={writtenText}
              onChangeText={setWrittenText}
              placeholder="Viết 1–3 câu tiếng Nhật tại đây..."
              multiline
              className="min-h-24"
            />

            <Text variant="h3" className="mt-2">
              {bank.speakingPrompt.titleVi}
            </Text>
            <Text
              className="font-jp-bold text-base"
              style={{ color: tokens.primary }}
            >
              {bank.speakingPrompt.promptJa}
            </Text>
            <Button
              variant={recorder.isRecording ? 'destructive' : 'hanko'}
              className="rounded-full"
              onPress={() => void toggleAudio()}
            >
              {recorder.isRecording ? (
                <Square size={16} color="#FFFFFF" />
              ) : (
                <Mic size={16} color="#FFFFFF" />
              )}
              <Text>
                {recorder.isRecording
                  ? 'Dừng & Lưu đoạn nói'
                  : audioClip
                    ? 'Đã lưu đoạn nói (Nhấn thu lại)'
                    : 'Thu âm câu trả lời'}
              </Text>
            </Button>
            <Input
              value={spokenText}
              onChangeText={setSpokenText}
              placeholder="Hoặc gõ câu nói của bạn..."
            />
          </Card>

          {submitMutation.isError && (
            <View
              style={{
                borderRadius: 16,
                borderWidth: 1,
                borderColor: tokens.accent,
                backgroundColor: tokens.accentTint,
                padding: 14,
                gap: 8,
              }}
            >
              <Text
                className="font-sans-bold text-xs"
                style={{ color: tokens.accent }}
              >
                Không thể nộp bài lúc này (kiểm tra lại mạng)
              </Text>
              <Text className="text-xs" style={{ color: tokens.textPrimary }}>
                Toàn bộ câu trả lời đã chọn vẫn được giữ nguyên. Bấm nút bên
                dưới để thử nộp lại.
              </Text>
              <Button
                variant="outline"
                size="sm"
                className="self-start rounded-full"
                onPress={() => submitMutation.mutate()}
              >
                <RefreshCw size={14} color={tokens.primary} />
                <Text>Thử nộp lại</Text>
              </Button>
            </View>
          )}

          <Button
            variant="default"
            size="lg"
            className="rounded-full"
            loading={submitMutation.isPending}
            onPress={() => submitMutation.mutate()}
          >
            <Text>Nộp bài &amp; Đồng bộ lộ trình</Text>
            <ArrowRight size={18} color="#FFFFFF" />
          </Button>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
