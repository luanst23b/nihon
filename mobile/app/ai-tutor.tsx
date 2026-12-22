import { useMutation, useQuery } from '@tanstack/react-query';
import { router } from 'expo-router';
import {
  Check,
  CheckCircle2,
  Circle,
  Keyboard,
  Languages,
  Lightbulb,
  MessageSquare,
  Mic,
  Send,
  Square,
  User as UserIcon,
} from 'lucide-react-native';
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  View,
} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { haruApi } from '@/src/api/haru-api';
import { HankoSeal } from '@/src/components/study/HankoSeal';
import { HaruBackButton } from '@/src/components/study/HaruBackButton';
import { SpeakButton } from '@/src/components/study/SpeakButton';
import { Button, Card, Input, Text } from '@/src/components/ui';
import { speakJapaneseText, stopJapaneseSpeech } from '@/src/lib/audio';
import {
  hapticError,
  hapticLight,
  hapticSelection,
  hapticSuccess,
} from '@/src/lib/haptics';
import { useMobileVoiceRecorder } from '@/src/lib/use-voice-recorder';
import { useAuthStore } from '@/src/stores/auth-store';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';
import type { VoiceTutorTurnResponse } from '@/src/types';

type TutorMode = 'voice' | 'chat';

function makeSessionId(): string {
  return `mob_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function SoundwaveOrb({
  active,
  busy,
}: {
  active: boolean;
  busy: boolean;
}) {
  const { tokens } = useHaruTheme();
  const pulse = useSharedValue(0);

  useEffect(() => {
    pulse.value = withRepeat(
      withTiming(1, { duration: active ? 900 : 2100, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
  }, [active, pulse]);

  const outerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + pulse.value * (active ? 0.14 : 0.06) }],
    opacity: 0.35 + pulse.value * 0.25,
  }));

  const barHeights = active
    ? [20, 42, 62, 46, 26]
    : busy
      ? [16, 30, 42, 30, 16]
      : [14, 24, 34, 24, 14];

  return (
    <View className="items-center gap-3 py-2">
      <View
        style={{
          width: 146,
          height: 146,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Animated.View
          style={[
            {
              position: 'absolute',
              width: 138,
              height: 138,
              borderRadius: 69,
              borderWidth: 1.5,
              borderColor: active ? tokens.accent : tokens.primaryTint,
            },
            outerStyle,
          ]}
        />
        <View
          style={{
            width: 112,
            height: 112,
            borderRadius: 56,
            borderWidth: 1.5,
            borderColor: active ? tokens.accent : tokens.primaryTint,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <View
            style={{
              width: 84,
              height: 84,
              borderRadius: 42,
              backgroundColor: active ? tokens.accent : tokens.primary,
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'row',
              gap: 5,
              shadowColor: active ? tokens.accent : tokens.primary,
              shadowOffset: { width: 0, height: 6 },
              shadowOpacity: 0.25,
              shadowRadius: 12,
              elevation: 4,
            }}
          >
            {barHeights.map((h, i) => (
              <View
                key={i}
                style={{
                  width: 3.5,
                  height: h * 0.65,
                  borderRadius: 2,
                  backgroundColor: 'rgba(255,255,255,0.9)',
                }}
              />
            ))}
          </View>
        </View>
      </View>

      <Text className="text-xs font-sans-medium" style={{ color: tokens.textSecondary }}>
        {active
          ? 'Đang lắng nghe...'
          : busy
            ? 'Haru Sensei đang phản hồi...'
            : 'Chạm micro bên dưới để nói'}
      </Text>
    </View>
  );
}

function SenseiFormattedText({
  content,
  textColor,
  primaryColor,
}: {
  content: string;
  textColor: string;
  primaryColor: string;
}) {
  const lines = content.replace(/\r\n/g, '\n').split('\n');

  const renderBoldSpans = (rawLine: string, keyPrefix: string) => {
    const segments = rawLine.split(/\*\*([^*]+)\*\*/g);
    return segments.map((seg, idx) => (
      <Text
        key={`${keyPrefix}-${idx}`}
        className={idx % 2 === 1 ? 'font-sans-bold' : 'font-sans'}
        style={{ color: idx % 2 === 1 ? primaryColor : textColor }}
      >
        {seg}
      </Text>
    ));
  };

  return (
    <View className="gap-1.5">
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <View key={i} style={{ height: 4 }} />;
        }

        // Heading lines (`### ...` / `## ...`)
        const headingMatch = /^#{1,4}\s+(.+)$/.exec(trimmed);
        if (headingMatch) {
          const cleanHeading = headingMatch[1].replace(/\*\*/g, '').trim();
          return (
            <Text
              key={i}
              className="pt-1 font-sans-bold text-[14px] leading-snug"
              style={{ color: primaryColor }}
            >
              {cleanHeading}
            </Text>
          );
        }

        // Bullet lines (`• ...` or `- ...` or `* ...`)
        const bulletMatch = /^[•\-*]\s+(.+)$/.exec(trimmed);
        if (bulletMatch) {
          return (
            <View key={i} className="flex-row items-start gap-2 pl-1">
              <Text
                className="font-sans-bold text-sm"
                style={{ color: primaryColor }}
              >
                •
              </Text>
              <Text
                className="flex-1 text-sm leading-relaxed"
                style={{ color: textColor }}
              >
                {renderBoldSpans(bulletMatch[1], `b-${i}`)}
              </Text>
            </View>
          );
        }

        return (
          <Text
            key={i}
            className="text-sm leading-relaxed"
            style={{ color: textColor }}
          >
            {renderBoldSpans(trimmed, `p-${i}`)}
          </Text>
        );
      })}
    </View>
  );
}

export default function AiTutorScreen() {
  const { tokens, isDark } = useHaruTheme();

  const user = useAuthStore((s) => s.user);
  const [mode, setMode] = useState<TutorMode>('voice');
  const [sessionId] = useState(makeSessionId);
  const [showTranslations, setShowTranslations] = useState(true);
  const [showHints, setShowHints] = useState(false);
  const [showTextBar, setShowTextBar] = useState(false);
  const voiceScrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const chatScrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);

  const [voiceHistory, setVoiceHistory] = useState<VoiceTutorTurnResponse[]>(
    [],
  );
  const [voiceInput, setVoiceInput] = useState('');
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const recorder = useMobileVoiceRecorder();

  const [chatHistory, setChatHistory] = useState<
    { role: 'user' | 'assistant'; content: string }[]
  >([
    {
      role: 'assistant',
      content:
        'Ồ hô! Haru AI Sensei đây. Bạn muốn hỏi ngữ pháp, phân biệt trợ từ hay luyện đặt câu tiếng Nhật nào?',
    },
  ]);
  const [chatInput, setChatInput] = useState('');

  const { data: voiceQuota, refetch: refetchQuota } = useQuery({
    queryKey: ['voice-quota', user?.id],
    queryFn: () => haruApi.getVoiceTutorQuota(),
    enabled: Boolean(user?.id),
  });

  const voiceTurnMutation = useMutation({
    mutationFn: (payload: {
      startNew?: boolean;
      audioBase64?: string;
      audioMimeType?: string;
      userSpeech?: string;
      durationMs?: number;
    }) =>
      haruApi.sendVoiceTutorTurn({
        sessionId,
        targetLevel: user?.jlptLevel ?? 'N5',
        ...payload,
      }),
    onSuccess: (turn) => {
      setVoiceError(null);
      hapticSuccess();
      setVoiceHistory((prev) => [...prev, turn]);
      void refetchQuota();
      if (turn.replyJa) {
        void speakJapaneseText(turn.replyJa, { lang: 'ja', style: 'neutral' });
      }
    },
    onError: (err) => {
      hapticError();
      setVoiceError(
        err instanceof Error
          ? err.message
          : 'Không thể kết nối Haru Voice Tutor.',
      );
    },
  });

  const chatMutation = useMutation({
    mutationFn: (message: string) =>
      haruApi.chatWithSensei({
        message,
        history: chatHistory.slice(-8),
      }),
    onSuccess: (res, message) => {
      hapticSuccess();
      setChatHistory((prev) => [
        ...prev,
        { role: 'user', content: message },
        { role: 'assistant', content: res.reply },
      ]);
    },
    onError: (err) => {
      hapticError();
      setChatHistory((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            err instanceof Error
              ? err.message
              : 'Haru Sensei đang bận một chút, thử lại sau nhé.',
        },
      ]);
    },
  });

  useEffect(() => {
    if (user?.id && voiceHistory.length === 0 && !voiceTurnMutation.isPending) {
      voiceTurnMutation.mutate({ startNew: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  const handleToggleMic = async () => {
    if (!user) {
      router.push('/(auth)/login');
      return;
    }
    setVoiceError(null);
    if (!recorder.isRecording) {
      stopJapaneseSpeech();
      hapticLight();
      const started = await recorder.startRecording();
      if (!started) {
        hapticError();
        setVoiceError(
          'Vui lòng cấp quyền Micro trong Cài đặt để nói chuyện cùng Sensei.',
        );
      }
      return;
    }

    const stopRes = await recorder.stopRecording();
    if (!stopRes.ok) {
      hapticError();
      setVoiceError(
        stopRes.reason === 'too-short'
          ? 'Đoạn nói hơi ngắn (<0.7s). Hãy giữ và nói rõ câu hơn nhé.'
          : stopRes.reason === 'too-quiet'
            ? 'Chưa nghe rõ giọng bạn, hãy đưa mic gần hơn hoặc chạm nút Gõ chữ.'
            : 'Không đọc được tệp âm thanh vừa thu.',
      );
      return;
    }

    voiceTurnMutation.mutate({
      audioBase64: stopRes.clip.base64,
      audioMimeType: stopRes.clip.mimeType,
      durationMs: stopRes.clip.durationMs,
    });
  };

  const latestTurn = voiceHistory[voiceHistory.length - 1];
  const latestQuota = latestTurn?.voiceQuota ?? voiceQuota;
  const cardShadow = isDark ? {} : HARU_CARD_SHADOW;

  return (
    <SafeAreaView
      edges={['top']}
      className="flex-1"
      style={{ backgroundColor: tokens.background }}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        {/* Top Bar (Mockup #10) */}
        <View className="px-4 pb-2 pt-2">
          <View className="flex-row items-center justify-between gap-2">
            <HaruBackButton
              onPress={() => {
                stopJapaneseSpeech();
                router.back();
              }}
            />

            <View className="mx-1 flex-1">
              <Text
                className="font-sans-bold text-[17px]"
                style={{ color: tokens.textPrimary }}
              >
                Gia sư AI Sensei
              </Text>
              <View className="flex-row items-center gap-1.5">
                <View
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: 4,
                    backgroundColor: recorder.isRecording
                      ? tokens.accent
                      : tokens.primary,
                  }}
                />
                <Text
                  className="font-sans-medium text-xs"
                  style={{ color: tokens.textSecondary }}
                >
                  {recorder.isRecording
                    ? 'Đang thu âm'
                    : voiceTurnMutation.isPending
                      ? 'Đang xử lý'
                      : latestQuota
                        ? `Còn ${latestQuota.remaining}/${latestQuota.limit} lượt`
                        : 'Sẵn sàng'}
                </Text>
              </View>
            </View>

            <View
              style={{
                borderRadius: 9999,
                backgroundColor: tokens.warmSand,
                paddingHorizontal: 11,
                paddingVertical: 5,
              }}
            >
              <Text
                className="font-sans-bold text-xs"
                style={{ color: tokens.textPrimary }}
              >
                JLPT {latestTurn?.detectedLevel || user?.jlptLevel || 'N5'}
              </Text>
            </View>
          </View>

          {/* Compact Pill Switcher */}
          <View
            style={{
              marginTop: 10,
              flexDirection: 'row',
              borderRadius: 9999,
              backgroundColor: tokens.warmSand,
              padding: 4,
              gap: 4,
            }}
          >
            <Pressable
              onPress={() => {
                hapticSelection();
                setMode('voice');
              }}
              style={[
                {
                  flex: 1,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  borderRadius: 9999,
                  paddingVertical: 7,
                  backgroundColor:
                    mode === 'voice' ? tokens.card : 'transparent',
                },
                mode === 'voice' ? cardShadow : undefined,
              ]}
            >
              <Mic
                size={14}
                color={
                  mode === 'voice' ? tokens.accent : tokens.textSecondary
                }
              />
              <Text
                className="font-sans-bold text-xs"
                style={{
                  color:
                    mode === 'voice'
                      ? tokens.textPrimary
                      : tokens.textSecondary,
                }}
              >
                Luyện nói 1-1
              </Text>
            </Pressable>

            <Pressable
              onPress={() => {
                hapticSelection();
                setMode('chat');
              }}
              style={[
                {
                  flex: 1,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  borderRadius: 9999,
                  paddingVertical: 7,
                  backgroundColor:
                    mode === 'chat' ? tokens.card : 'transparent',
                },
                mode === 'chat' ? cardShadow : undefined,
              ]}
            >
              <MessageSquare
                size={14}
                color={
                  mode === 'chat' ? tokens.primary : tokens.textSecondary
                }
              />
              <Text
                className="font-sans-bold text-xs"
                style={{
                  color:
                    mode === 'chat' ? tokens.textPrimary : tokens.textSecondary,
                }}
              >
                Hỏi đáp AI
              </Text>
            </Pressable>
          </View>
        </View>

        {mode === 'voice' ? (
          !user ? (
            <View className="flex-1 items-center justify-center p-6">
              <Card className="w-full items-center gap-3 p-6">
                <HankoSeal size={50} />
                <Text variant="h3" className="text-center">
                  Đăng nhập để luyện nói với Haru Sensei
                </Text>
                <Text variant="muted" className="text-center text-xs">
                  Haru Sensei ghi nhớ trình độ, 3 nhiệm vụ giao tiếp và các lỗi
                  bạn hay gặp để luyện nói sát thực tế nhất.
                </Text>
                <Button
                  className="mt-1 rounded-full px-6"
                  onPress={() => router.push('/(auth)/login')}
                >
                  <Text>Đăng nhập ngay</Text>
                </Button>
              </Card>
            </View>
          ) : (
            <View className="flex-1">
              <ScrollView
                ref={voiceScrollRef}
                onContentSizeChange={() =>
                  voiceScrollRef.current?.scrollToEnd({ animated: true })
                }
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                  paddingHorizontal: 16,
                  paddingBottom: 24,
                  gap: 12,
                }}
              >
                <SoundwaveOrb
                  active={recorder.isRecording}
                  busy={voiceTurnMutation.isPending}
                />

                {voiceError && (
                  <View
                    className="rounded-2xl px-4 py-2.5"
                    style={{
                      backgroundColor: tokens.accentTint,
                      borderWidth: 1,
                      borderColor: tokens.accent,
                    }}
                  >
                    <Text
                      className="font-sans-medium text-xs"
                      style={{ color: tokens.accent }}
                    >
                      {voiceError}
                    </Text>
                  </View>
                )}

                {/* Collapsible Hints & Missions Drawer */}
                {showHints && latestTurn && (
                  <Card className="gap-3 p-4">
                    {latestTurn.missions.length > 0 && (
                      <View className="gap-1.5">
                        <Text
                          className="font-sans-bold text-[11px] uppercase"
                          style={{ color: tokens.textSecondary }}
                        >
                          Nhiệm vụ hội thoại
                        </Text>
                        {latestTurn.missions.map((m) => (
                          <View
                            key={m.id}
                            className="flex-row items-center gap-2"
                          >
                            {m.completed ? (
                              <CheckCircle2 size={15} color={tokens.primary} />
                            ) : (
                              <Circle size={15} color={tokens.textSecondary} />
                            )}
                            <Text
                              className="flex-1 text-xs"
                              style={{
                                color: m.completed
                                  ? tokens.primary
                                  : tokens.textPrimary,
                                textDecorationLine: m.completed
                                  ? 'line-through'
                                  : 'none',
                              }}
                            >
                              {m.titleVi}
                            </Text>
                          </View>
                        ))}
                      </View>
                    )}

                    {latestTurn.suggestedReply?.ja ? (
                      <Pressable
                        onPress={() => {
                          if (!voiceTurnMutation.isPending) {
                            voiceTurnMutation.mutate({
                              userSpeech: latestTurn.suggestedReply.ja,
                            });
                            setShowHints(false);
                          }
                        }}
                        style={{
                          borderRadius: 12,
                          backgroundColor: tokens.formulaBg,
                          padding: 11,
                          gap: 3,
                        }}
                      >
                        <Text
                          className="font-sans-bold text-[11px]"
                          style={{ color: tokens.primary }}
                        >
                          Gợi ý trả lời (chạm để gửi):
                        </Text>
                        <Text
                          className="font-jp-bold text-sm"
                          style={{ color: tokens.textPrimary }}
                        >
                          {latestTurn.suggestedReply.ja}
                        </Text>
                        <Text
                          className="text-xs"
                          style={{ color: tokens.textSecondary }}
                        >
                          {latestTurn.suggestedReply.vi}
                        </Text>
                      </Pressable>
                    ) : null}
                  </Card>
                )}

                {/* Conversation Turn Stream (Mockup #10) */}
                {voiceHistory.map((turn, idx) => (
                  <View key={idx} className="gap-3">
                    {turn.transcript ? (
                      <View
                        style={{
                          alignSelf: 'flex-end',
                          maxWidth: '86%',
                          borderRadius: 18,
                          borderTopRightRadius: 6,
                          borderWidth: 1,
                          borderColor: isDark ? '#264336' : '#CFE5DB',
                          backgroundColor: tokens.chatMint,
                          padding: 14,
                          gap: 8,
                        }}
                      >
                        <View className="flex-row items-center justify-end gap-1.5">
                          <Text
                            className="font-sans-bold text-xs"
                            style={{ color: tokens.textPrimary }}
                          >
                            Bạn
                          </Text>
                          <UserIcon size={14} color={tokens.textPrimary} />
                        </View>

                        <Text
                          className="font-jp-bold text-[15px]"
                          style={{ color: tokens.textPrimary }}
                        >
                          {turn.transcript}
                        </Text>

                        {turn.pronunciationScore !== null && (
                          <View
                            style={{
                              alignSelf: 'flex-end',
                              flexDirection: 'row',
                              alignItems: 'center',
                              gap: 4,
                              borderRadius: 9999,
                              backgroundColor: tokens.primaryTint,
                              paddingHorizontal: 10,
                              paddingVertical: 4,
                            }}
                          >
                            <Check size={12} color={tokens.primary} />
                            <Text
                              className="font-sans-semibold text-[11px]"
                              style={{ color: tokens.primary }}
                            >
                              Phát âm {turn.pronunciationScore}%
                              {turn.pronunciationTip
                                ? ` · ${turn.pronunciationTip}`
                                : ' · Tự nhiên'}
                            </Text>
                          </View>
                        )}
                      </View>
                    ) : null}

                    {/* Haru Sensei Card */}
                    <Card className="gap-2.5 p-4" style={{ maxWidth: '92%' }}>
                      <View className="flex-row items-center justify-between gap-2">
                        <View className="flex-row items-center gap-2">
                          <HankoSeal size={22} />
                          <Text
                            className="font-sans-bold text-xs"
                            style={{ color: tokens.textPrimary }}
                          >
                            Haru Sensei
                          </Text>
                        </View>
                        <SpeakButton text={turn.replyJa} compact size="sm" />
                      </View>

                      <Text
                        className="font-jp-bold text-[16px] leading-relaxed"
                        style={{ color: tokens.textPrimary }}
                      >
                        {turn.replyJa}
                      </Text>

                      {showTranslations && (
                        <Text
                          className="text-xs leading-relaxed"
                          style={{ color: tokens.textSecondary }}
                        >
                          {turn.replyVi}
                        </Text>
                      )}

                      {turn.correction?.hasError && (
                        <View
                          style={{
                            borderRadius: 12,
                            backgroundColor: tokens.accentTint,
                            borderWidth: 1,
                            borderColor: isDark ? '#542623' : '#F3CFCB',
                            padding: 10,
                            gap: 3,
                          }}
                        >
                          <Text
                            className="font-sans-bold text-xs"
                            style={{ color: tokens.accent }}
                          >
                            Sửa lỗi: {turn.correction.wrongSegment} →{' '}
                            {turn.correction.correctedSegment}
                          </Text>
                          <Text
                            className="text-xs"
                            style={{ color: tokens.textPrimary }}
                          >
                            {turn.correction.explanationVi}
                          </Text>
                          {turn.correction.nativeAlternative ? (
                            <Text
                              className="font-jp text-[11px]"
                              style={{ color: tokens.textSecondary }}
                            >
                              Tự nhiên hơn: {turn.correction.nativeAlternative}
                            </Text>
                          ) : null}
                        </View>
                      )}
                    </Card>
                  </View>
                ))}
              </ScrollView>

              {/* Optional Quick Type Bar */}
              {showTextBar && (
                <View
                  className="flex-row items-center gap-2 px-4 py-2.5"
                  style={{
                    borderTopWidth: 1,
                    borderTopColor: tokens.border,
                    backgroundColor: tokens.card,
                  }}
                >
                  <Input
                    value={voiceInput}
                    onChangeText={setVoiceInput}
                    placeholder="Nhập câu tiếng Nhật..."
                    className="flex-1"
                  />
                  <Button
                    size="icon"
                    disabled={!voiceInput.trim() || voiceTurnMutation.isPending}
                    onPress={() => {
                      const msg = voiceInput.trim();
                      setVoiceInput('');
                      voiceTurnMutation.mutate({ userSpeech: msg });
                    }}
                  >
                    <Send size={16} color="#FFFFFF" />
                  </Button>
                </View>
              )}

              {/* Bottom 3-Button Voice Dock (Mockup #10) */}
              <View
                style={{
                  borderTopWidth: 1,
                  borderTopColor: tokens.border,
                  backgroundColor: tokens.card,
                  paddingHorizontal: 20,
                  paddingTop: 12,
                  paddingBottom: 16,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-around',
                }}
              >
                <Pressable
                  onPress={() => {
                    hapticSelection();
                    setShowHints((v) => !v);
                  }}
                  className="items-center gap-1"
                >
                  <View
                    style={[
                      {
                        width: 48,
                        height: 48,
                        borderRadius: 24,
                        borderWidth: 1,
                        borderColor: showHints ? tokens.gold : tokens.border,
                        backgroundColor: showHints
                          ? tokens.goldTint
                          : tokens.card,
                        alignItems: 'center',
                        justifyContent: 'center',
                      },
                      cardShadow,
                    ]}
                  >
                    <Lightbulb size={20} color={tokens.gold} />
                  </View>
                  <Text
                    className="font-sans-semibold text-xs"
                    style={{ color: tokens.textSecondary }}
                  >
                    Gợi ý
                  </Text>
                </Pressable>

                <Pressable
                  disabled={voiceTurnMutation.isPending}
                  onPress={() => void handleToggleMic()}
                  className="items-center gap-1.5"
                >
                  <View
                    style={{
                      width: 72,
                      height: 72,
                      borderRadius: 36,
                      backgroundColor: recorder.isRecording
                        ? tokens.accentTint
                        : tokens.primaryTint,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <View
                      style={{
                        width: 58,
                        height: 58,
                        borderRadius: 29,
                        backgroundColor: recorder.isRecording
                          ? tokens.accent
                          : tokens.primary,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {recorder.isRecording ? (
                        <Square size={22} color="#FFFFFF" fill="#FFFFFF" />
                      ) : (
                        <Mic size={24} color="#FFFFFF" />
                      )}
                    </View>
                  </View>
                  <Text
                    className="font-sans-bold text-xs"
                    style={{ color: tokens.textPrimary }}
                  >
                    {recorder.isRecording ? 'Gửi câu nói' : 'Chạm để nói'}
                  </Text>
                </Pressable>

                <View className="flex-row items-center gap-3">
                  <Pressable
                    onPress={() => {
                      hapticSelection();
                      setShowTranslations((v) => !v);
                    }}
                    className="items-center gap-1"
                  >
                    <View
                      style={[
                        {
                          width: 48,
                          height: 48,
                          borderRadius: 24,
                          borderWidth: 1,
                          borderColor: showTranslations
                            ? tokens.primary
                            : tokens.border,
                          backgroundColor: showTranslations
                            ? tokens.primaryTint
                            : tokens.card,
                          alignItems: 'center',
                          justifyContent: 'center',
                        },
                        cardShadow,
                      ]}
                    >
                      <Languages
                        size={19}
                        color={
                          showTranslations
                            ? tokens.primary
                            : tokens.textPrimary
                        }
                      />
                    </View>
                    <Text
                      className="font-sans-semibold text-xs"
                      style={{ color: tokens.textSecondary }}
                    >
                      Dịch
                    </Text>
                  </Pressable>

                  <Pressable
                    onPress={() => {
                      hapticSelection();
                      setShowTextBar((v) => !v);
                    }}
                    className="items-center gap-1"
                  >
                    <View
                      style={[
                        {
                          width: 40,
                          height: 40,
                          borderRadius: 20,
                          borderWidth: 1,
                          borderColor: tokens.border,
                          backgroundColor: tokens.card,
                          alignItems: 'center',
                          justifyContent: 'center',
                        },
                        cardShadow,
                      ]}
                    >
                      <Keyboard size={16} color={tokens.textSecondary} />
                    </View>
                    <Text
                      className="font-sans-medium text-[10px]"
                      style={{ color: tokens.textSecondary }}
                    >
                      Gõ
                    </Text>
                  </Pressable>
                </View>
              </View>
            </View>
          )
        ) : (
          <View className="flex-1">
            <ScrollView
              ref={chatScrollRef}
              onContentSizeChange={() =>
                chatScrollRef.current?.scrollToEnd({ animated: true })
              }
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: 24 }}
            >
              {chatHistory.map((item, idx) => (
                <View
                  key={idx}
                  style={[
                    {
                      alignSelf:
                        item.role === 'user' ? 'flex-end' : 'flex-start',
                      maxWidth: '90%',
                      borderRadius: 18,
                      borderWidth: 1,
                      borderColor:
                        item.role === 'user'
                          ? isDark
                            ? '#264336'
                            : '#CFE5DB'
                          : tokens.border,
                      backgroundColor:
                        item.role === 'user' ? tokens.chatMint : tokens.card,
                      padding: 14,
                      gap: 8,
                    },
                    item.role !== 'user' ? cardShadow : undefined,
                  ]}
                >
                  {item.role === 'assistant' && (
                    <View className="flex-row items-center justify-between gap-2">
                      <View className="flex-row items-center gap-2">
                        <HankoSeal size={22} />
                        <Text
                          className="font-sans-bold text-xs"
                          style={{ color: tokens.textPrimary }}
                        >
                          Haru Sensei
                        </Text>
                      </View>
                      <SpeakButton
                        text={item.content}
                        options={{ lang: 'vi', style: 'sensei' }}
                        compact
                        size="sm"
                      />
                    </View>
                  )}

                  {item.role === 'assistant' ? (
                    <SenseiFormattedText
                      content={item.content}
                      textColor={tokens.textPrimary}
                      primaryColor={tokens.primary}
                    />
                  ) : (
                    <Text
                      className="text-sm leading-relaxed"
                      style={{ color: tokens.textPrimary }}
                    >
                      {item.content}
                    </Text>
                  )}
                </View>
              ))}
              {chatMutation.isPending && (
                <ActivityIndicator size="small" color={tokens.primary} />
              )}
            </ScrollView>

            <View
              className="flex-row items-center gap-2 p-3"
              style={{
                borderTopWidth: 1,
                borderTopColor: tokens.border,
                backgroundColor: tokens.card,
              }}
            >
              <Input
                value={chatInput}
                onChangeText={setChatInput}
                placeholder="Hỏi Haru Sensei bất cứ điều gì..."
                className="flex-1"
              />
              <Button
                size="icon"
                disabled={!chatInput.trim() || chatMutation.isPending}
                onPress={() => {
                  const q = chatInput.trim();
                  setChatInput('');
                  chatMutation.mutate(q);
                }}
              >
                <Send size={16} color="#FFFFFF" />
              </Button>
            </View>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
