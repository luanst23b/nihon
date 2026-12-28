import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import {
  Brain,
  Check,
  CheckCircle2,
  Circle,
  Flag,
  Headphones,
  Keyboard,
  Languages,
  Lightbulb,
  MessageSquare,
  Mic,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  Square,
  User as UserIcon,
} from 'lucide-react-native';
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Linking,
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
import { HaruAvatar } from '@/src/components/study/HaruAvatar';
import { HaruBackButton } from '@/src/components/study/HaruBackButton';
import { ProGateCard } from '@/src/components/study/ProGateCard';
import { SpeakButton } from '@/src/components/study/SpeakButton';
import { Badge, Button, Card, Input, Text } from '@/src/components/ui';
import { speakJapaneseText, stopJapaneseSpeech } from '@/src/lib/audio';
import {
  buildVoiceCorrectionSpeechVi,
  speakVoiceTurnFeedback,
} from '@/src/lib/voice-feedback';
import {
  containsBlockedContent,
  filterAiSafeDisplayText,
} from '@/src/lib/content-safety';
import {
  hapticError,
  hapticLight,
  hapticSelection,
  hapticSuccess,
} from '@/src/lib/haptics';
import { useMobileVoiceRecorder } from '@/src/lib/use-voice-recorder';
import { useAuthStore } from '@/src/stores/auth-store';
import { useProPromptStore } from '@/src/stores/pro-prompt-store';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';
import type {
  AiListeningExercise,
  RemedialDrillResponse,
  VoiceTutorTurnResponse,
} from '@/src/types';

type TutorMode = 'voice' | 'chat' | 'studio';
type SpeechPace = 'slow' | 'normal' | 'natural';
type CoachFocus = 'conversation' | 'pronunciation';

const PACE_OPTIONS: { value: SpeechPace; label: string; rate: number }[] = [
  { value: 'slow', label: 'Chậm', rate: 0.82 },
  { value: 'normal', label: 'Vừa', rate: 1.0 },
  { value: 'natural', label: 'Tự nhiên', rate: 1.15 },
];

const DEFAULT_SCENARIOS = [
  { id: '', title: 'Tự do' },
  { id: 'restaurant', title: 'Quán ăn' },
  { id: 'interview', title: 'Phỏng vấn' },
  { id: 'hotel', title: 'Khách sạn' },
  { id: 'hospital', title: 'Bệnh viện' },
  { id: 'meeting', title: 'Công ty' },
];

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
      withTiming(1, {
        duration: active ? 900 : 2100,
        easing: Easing.inOut(Easing.ease),
      }),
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
          width: 140,
          height: 140,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Animated.View
          style={[
            {
              position: 'absolute',
              width: 132,
              height: 132,
              borderRadius: 66,
              borderWidth: 1.5,
              borderColor: active ? tokens.accent : tokens.primaryTint,
            },
            outerStyle,
          ]}
        />
        <View
          style={{
            width: 106,
            height: 106,
            borderRadius: 53,
            borderWidth: 1.5,
            borderColor: active ? tokens.accent : tokens.primaryTint,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <View
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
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

      <Text
        className="font-sans-medium text-xs"
        style={{ color: tokens.textSecondary }}
      >
        {active
          ? 'Đang lắng nghe...'
          : busy
            ? 'Haru Sensei đang phân tích & trả lời...'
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
  const queryClient = useQueryClient();

  const user = useAuthStore((s) => s.user);
  const activeLevel = user?.jlptLevel ?? 'N5';
  const [mode, setMode] = useState<TutorMode>('voice');
  const turnAudioGenRef = useRef(0);

  useEffect(() => {
    return () => {
      turnAudioGenRef.current += 1;
      stopJapaneseSpeech();
    };
  }, [mode]);

  // Voice Tutor state
  const [sessionId, setSessionId] = useState(makeSessionId);
  const [scenarioId, setScenarioId] = useState<string>('');
  const [speechPace, setSpeechPace] = useState<SpeechPace>('normal');
  const [coachFocus, setCoachFocus] = useState<CoachFocus>('conversation');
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
  const autoVoiceSubmitRef = useRef<
    ((res: Awaited<ReturnType<typeof recorder.stopRecording>>) => void) | null
  >(null);
  const recorder = useMobileVoiceRecorder({
    onInterrupted: () => {
      setVoiceError(
        'Phiên thu âm đã tự động tạm dừng do cuộc gọi hoặc ứng dụng chuyển nền. Bấm chạm để nói lại khi sẵn sàng.',
      );
    },
    onAutoStopped: (res) => {
      autoVoiceSubmitRef.current?.(res);
    },
  });

  // Chat AI state
  const [chatHistory, setChatHistory] = useState<
    { role: 'user' | 'assistant'; content: string }[]
  >([
    {
      role: 'assistant',
      content: `Chào bạn! Haru AI Sensei đã đồng bộ trình độ **JLPT ${activeLevel}** của bạn. Hôm nay bạn muốn giải thích ngữ pháp, sửa câu hay thử thách phản xạ nhanh nào?`,
    },
  ]);
  const [chatInput, setChatInput] = useState('');

  // Studio (Weakness Drill & Listening Generator) state
  const [drill, setDrill] = useState<RemedialDrillResponse | null>(null);
  const [drillAnswers, setDrillAnswers] = useState<Record<string, string>>({});
  const [listeningTopic, setListeningTopic] = useState('');
  const [listening, setListening] = useState<AiListeningExercise | null>(null);
  const [listeningAnswers, setListeningAnswers] = useState<
    Record<string, string>
  >({});
  const [listeningProLocked, setListeningProLocked] = useState(false);
  const [playingListening, setPlayingListening] = useState(false);
  const [reportedAiIds, setReportedAiIds] = useState<Record<string, boolean>>(
    {},
  );
  const listenAudioGenRef = useRef(0);

  const handleReportAiOutput = (targetId: string, excerpt: string) => {
    hapticLight();
    const submitReport = async (reason: string) => {
      setReportedAiIds((prev) => ({ ...prev, [targetId]: true }));
      if (user) {
        await haruApi
          .reportSafety({
            targetType: 'AI_CONTENT',
            targetId,
            reason,
            excerpt: excerpt.slice(0, 350),
          })
          .catch(() => undefined);
      }
      hapticSuccess();
      Alert.alert(
        'Đã tiếp nhận báo cáo',
        'Nội dung phản hồi đã được ẩn và gửi về bộ phận kiểm duyệt chất lượng AI.',
      );
    };

    Alert.alert(
      'Báo cáo nội dung AI',
      'Chọn lý do báo cáo phản hồi này của Gia sư AI:',
      [
        {
          text: 'Ngôn từ không phù hợp',
          onPress: () => void submitReport('Ngôn từ không phù hợp'),
        },
        {
          text: 'Giải thích sai kiến thức',
          onPress: () => void submitReport('Nội dung học thuật chưa chính xác'),
        },
        { text: 'Hủy', style: 'cancel' },
      ],
    );
  };

  const activePaceRate =
    PACE_OPTIONS.find((p) => p.value === speechPace)?.rate ?? 1.0;

  useEffect(() => {
    return () => {
      listenAudioGenRef.current += 1;
      stopJapaneseSpeech();
    };
  }, []);

  const { data: voiceQuota, refetch: refetchVoiceQuota } = useQuery({
    queryKey: ['voice-quota', user?.id],
    queryFn: () => haruApi.getVoiceTutorQuota(),
    enabled: Boolean(user?.id),
  });

  const { data: aiQuota, refetch: refetchAiQuota } = useQuery({
    queryKey: ['ai-quota', user?.id],
    queryFn: () => haruApi.getAiQuota(),
    enabled: Boolean(user?.id),
  });

  const { data: scenariosData } = useQuery({
    queryKey: ['roleplay-scenarios'],
    queryFn: () => haruApi.getRoleplayScenarios(),
  });

  const {
    data: weaknesses,
    isLoading: loadingWeaknesses,
    refetch: refetchWeaknesses,
  } = useQuery({
    queryKey: ['ai-weaknesses', user?.id, activeLevel],
    queryFn: () => haruApi.getAiWeaknesses(),
    enabled: Boolean(user?.id) && mode === 'studio',
  });

  const { data: cognitiveProfile } = useQuery({
    queryKey: ['ai-cognitive-profile', user?.id],
    queryFn: () => haruApi.getCognitiveProfile(),
    enabled: Boolean(user?.id) && mode === 'studio',
  });

  const scenarioChoices = React.useMemo(() => {
    const seen = new Set<string>(['', 'free']);
    const list: { id: string; title: string }[] = [{ id: '', title: 'Tự do' }];
    if (Array.isArray(scenariosData) && scenariosData.length > 0) {
      for (const sc of scenariosData) {
        if (!sc?.id || seen.has(sc.id)) continue;
        seen.add(sc.id);
        list.push({ id: sc.id, title: sc.title });
        if (list.length >= 7) break;
      }
      return list;
    }
    return DEFAULT_SCENARIOS;
  }, [scenariosData]);

  const voiceTurnMutation = useMutation({
    mutationFn: (payload: {
      overrideSessionId?: string;
      overrideScenarioId?: string;
      startNew?: boolean;
      audioBase64?: string;
      audioMimeType?: string;
      userSpeech?: string;
      durationMs?: number;
    }) =>
      haruApi.sendVoiceTutorTurn({
        sessionId: payload.overrideSessionId ?? sessionId,
        targetLevel: activeLevel,
        scenarioId:
          (payload.overrideScenarioId ?? scenarioId) || undefined,
        speechPace,
        coachFocus,
        startNew: payload.startNew,
        audioBase64: payload.audioBase64,
        audioMimeType: payload.audioMimeType,
        userSpeech: payload.userSpeech,
        durationMs: payload.durationMs,
      }),
    onSuccess: (turn, vars) => {
      setVoiceError(null);
      hapticSuccess();
      setVoiceHistory((prev) =>
        vars.startNew ? [turn] : [...prev, turn],
      );
      void refetchVoiceQuota();
      const seqGen = ++turnAudioGenRef.current;
      void speakVoiceTurnFeedback(
        turn,
        activePaceRate,
        speakJapaneseText,
        () => turnAudioGenRef.current !== seqGen,
      );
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
      void refetchAiQuota();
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

  const drillMutation = useMutation({
    mutationFn: (focusTopic?: string) =>
      haruApi.buildRemedialDrill({ level: activeLevel, focusTopic }),
    onSuccess: (res) => {
      hapticSuccess();
      setDrill(res);
      setDrillAnswers({});
    },
    onError: () => hapticError(),
  });

  const listeningMutation = useMutation({
    mutationFn: () =>
      haruApi.generateAiListening({
        level: activeLevel,
        topic: listeningTopic.trim() || undefined,
        includeWeakWords: true,
      }),
    onSuccess: (res) => {
      hapticSuccess();
      setListeningProLocked(false);
      setListening(res);
      setListeningAnswers({});
      void refetchAiQuota();
    },
    onError: (err) => {
      hapticError();
      if (
        err instanceof Error &&
        /pro/i.test(err.message)
      ) {
        setListeningProLocked(true);
        useProPromptStore.getState().openProPrompt({
          title: 'Mở khóa AI Sinh Bài Nghe không giới hạn',
          description:
            'Tính năng AI tạo hội thoại luyện nghe JLPT N5 → N1 cá nhân hóa theo từ yếu của bạn dành cho Haru Pro.',
          featureTag: 'AI LISTENING PRO',
        });
      }
    },
  });

  useEffect(() => {
    if (user?.id && voiceHistory.length === 0 && !voiceTurnMutation.isPending) {
      voiceTurnMutation.mutate({ startNew: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  const startFreshVoiceSession = (nextScenarioId = scenarioId) => {
    stopJapaneseSpeech();
    hapticSelection();
    const nextSid = makeSessionId();
    setScenarioId(nextScenarioId);
    setSessionId(nextSid);
    setVoiceHistory([]);
    setShowHints(false);
    voiceTurnMutation.mutate({
      startNew: true,
      overrideSessionId: nextSid,
      overrideScenarioId: nextScenarioId,
    });
  };

  const applyVoiceOutcome = (
    stopRes: Awaited<ReturnType<typeof recorder.stopRecording>>,
  ) => {
    if (!stopRes.ok) {
      hapticError();
      setVoiceError(
        stopRes.reason === 'too-short'
          ? 'Đoạn nói hơi ngắn (<0.7s). Hãy giữ và nói rõ câu hơn nhé.'
          : stopRes.reason === 'too-quiet'
            ? 'Chưa nghe rõ giọng bạn, hãy đưa mic gần hơn hoặc chạm nút Gõ.'
            : stopRes.reason === 'too-large'
              ? 'Đoạn thu vượt giới hạn dung lượng an toàn (tối đa 40 giây). Hãy nói câu ngắn hơn nhé.'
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
  autoVoiceSubmitRef.current = applyVoiceOutcome;

  const handleToggleMic = async () => {
    if (!user) {
      router.push('/(auth)/login');
      return;
    }
    setVoiceError(null);
    if (!recorder.isRecording) {
      turnAudioGenRef.current += 1;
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
    applyVoiceOutcome(stopRes);
  };

  const handleToggleListeningDialogue = async () => {
    if (!listening?.dialogue.length) return;
    hapticLight();
    if (playingListening) {
      listenAudioGenRef.current += 1;
      setPlayingListening(false);
      stopJapaneseSpeech();
      return;
    }

    const gen = ++listenAudioGenRef.current;
    setPlayingListening(true);
    try {
      for (const line of listening.dialogue) {
        if (listenAudioGenRef.current !== gen) break;
        await speakJapaneseText(line.jp, {
          gender: line.gender,
          rate: activePaceRate,
        });
      }
    } finally {
      if (listenAudioGenRef.current === gen) {
        setPlayingListening(false);
      }
    }
  };

  const latestTurn = voiceHistory[voiceHistory.length - 1];
  const latestVoiceQuota = latestTurn?.voiceQuota ?? voiceQuota;
  const cardShadow = isDark ? {} : HARU_CARD_SHADOW;

  const quickChatPrompts = [
    `Giải thích trọng tâm JLPT ${activeLevel}`,
    'Sửa câu tiếng Nhật giúp tôi: 昨日学校へ行きます。',
    `Phân biệt trợ từ は và が bằng ví dụ ${activeLevel}`,
    `Tạo nhanh 3 câu hỏi ôn tập trình độ ${activeLevel}`,
  ];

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
        {/* Top Bar */}
        <View className="px-4 pb-2 pt-2">
          <View className="flex-row items-center justify-between gap-2">
            <HaruBackButton
              onPress={() => {
                stopJapaneseSpeech();
                router.back();
              }}
            />

            <HaruAvatar
              avatarUrl="haru-preset://chibi"
              size={38}
              borderColor={
                recorder.isRecording ? tokens.accent : tokens.primary
              }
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
                  {mode === 'voice'
                    ? recorder.isRecording
                      ? 'Đang thu âm'
                      : voiceTurnMutation.isPending
                        ? 'Đang xử lý'
                        : latestVoiceQuota
                          ? `Nói: còn ${latestVoiceQuota.remaining}/${latestVoiceQuota.limit} lượt`
                          : 'Sẵn sàng'
                    : aiQuota
                      ? `Hỏi đáp: còn ${aiQuota.remaining}/${aiQuota.limit} lượt`
                      : `Đồng bộ JLPT ${activeLevel}`}
                </Text>
              </View>
            </View>

            <Pressable
              onPress={() => {
                hapticLight();
                void queryClient.invalidateQueries({ queryKey: ['ai-weaknesses'] });
                router.push('/placement-test');
              }}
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
                JLPT {latestTurn?.detectedLevel || activeLevel}
              </Text>
            </Pressable>
          </View>

          {/* 3-Tab Switcher */}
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
            {[
              { id: 'voice' as const, label: 'Nói 1-1', icon: Mic },
              { id: 'chat' as const, label: 'Hỏi đáp AI', icon: MessageSquare },
              { id: 'studio' as const, label: 'Vá lỗi & Nghe', icon: Brain },
            ].map((t) => {
              const active = mode === t.id;
              const Icon = t.icon;
              return (
                <Pressable
                  key={t.id}
                  onPress={() => {
                    hapticSelection();
                    setMode(t.id);
                  }}
                  style={[
                    {
                      flex: 1,
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 5,
                      borderRadius: 9999,
                      paddingVertical: 7,
                      backgroundColor: active ? tokens.card : 'transparent',
                    },
                    active ? cardShadow : undefined,
                  ]}
                >
                  <Icon
                    size={13}
                    color={active ? tokens.primary : tokens.textSecondary}
                  />
                  <Text
                    numberOfLines={1}
                    className="font-sans-bold text-[11px]"
                    style={{
                      color: active ? tokens.textPrimary : tokens.textSecondary,
                    }}
                  >
                    {t.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {mode === 'voice' ? (
          !user ? (
            <View className="flex-1 items-center justify-center p-6">
              <Card className="w-full items-center gap-3 p-6">
                <View className="flex-row items-center gap-3">
                  <HaruAvatar
                    avatarUrl="haru-preset://chibi"
                    size={60}
                    borderColor={tokens.primary}
                  />
                  <HaruAvatar
                    avatarUrl="haru-preset://student-m"
                    size={54}
                    borderColor={tokens.accent}
                  />
                </View>
                <Text variant="h3" className="text-center">
                  Đăng nhập để luyện nói với Haru Sensei
                </Text>
                <Text variant="muted" className="text-center text-xs">
                  Haru Sensei tự đồng bộ cấp độ JLPT, ghi nhớ điểm yếu và tạo
                  tình huống giao tiếp 1-1 cho riêng bạn.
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
              {/* Scenario Picker + Pace & Focus Controls */}
              <View className="gap-2 pb-1">
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{ paddingHorizontal: 16, gap: 6 }}
                >
                  {scenarioChoices.map((sc, idx) => {
                    const active = scenarioId === sc.id;
                    return (
                      <Pressable
                        key={`sc-${sc.id || 'default'}-${idx}`}
                        disabled={voiceTurnMutation.isPending}
                        onPress={() => startFreshVoiceSession(sc.id)}
                        style={{
                          maxWidth: 185,
                          borderRadius: 9999,
                          borderWidth: active ? 0 : 1,
                          borderColor: tokens.border,
                          backgroundColor: active
                            ? tokens.primary
                            : tokens.card,
                          paddingHorizontal: 12,
                          paddingVertical: 5.5,
                        }}
                      >
                        <Text
                          numberOfLines={1}
                          className="font-sans-bold text-[11px]"
                          style={{
                            color: active ? '#FFFFFF' : tokens.textPrimary,
                          }}
                        >
                          {sc.title}
                        </Text>
                      </Pressable>
                    );
                  })}
                </ScrollView>

                <View className="flex-row items-center justify-between gap-2 px-4">
                  <View className="flex-row gap-1">
                    {PACE_OPTIONS.map((p) => {
                      const active = speechPace === p.value;
                      return (
                        <Pressable
                          key={p.value}
                          onPress={() => {
                            hapticSelection();
                            setSpeechPace(p.value);
                          }}
                          style={{
                            borderRadius: 9999,
                            backgroundColor: active
                              ? tokens.primaryTint
                              : tokens.warmSand,
                            paddingHorizontal: 9,
                            paddingVertical: 4,
                          }}
                        >
                          <Text
                            className="font-sans-bold text-[10px]"
                            style={{
                              color: active
                                ? tokens.primary
                                : tokens.textSecondary,
                            }}
                          >
                            {p.label}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>

                  <View className="flex-row items-center gap-1.5">
                    <Pressable
                      onPress={() => {
                        hapticSelection();
                        setCoachFocus((f) =>
                          f === 'conversation'
                            ? 'pronunciation'
                            : 'conversation',
                        );
                      }}
                      style={{
                        borderRadius: 9999,
                        backgroundColor:
                          coachFocus === 'pronunciation'
                            ? tokens.accentTint
                            : tokens.warmSand,
                        paddingHorizontal: 9,
                        paddingVertical: 4,
                      }}
                    >
                      <Text
                        className="font-sans-bold text-[10px]"
                        style={{
                          color:
                            coachFocus === 'pronunciation'
                              ? tokens.accent
                              : tokens.textPrimary,
                        }}
                      >
                        {coachFocus === 'pronunciation'
                          ? 'Soi phát âm'
                          : 'Hội thoại'}
                      </Text>
                    </Pressable>

                    <Pressable
                      disabled={voiceTurnMutation.isPending}
                      onPress={() => startFreshVoiceSession(scenarioId)}
                      style={{
                        borderRadius: 9999,
                        backgroundColor: tokens.warmSand,
                        padding: 5,
                      }}
                    >
                      <RotateCcw size={13} color={tokens.textPrimary} />
                    </Pressable>
                  </View>
                </View>
              </View>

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
                    {recorder.permissionDenied && Platform.OS !== 'web' && (
                      <Pressable
                        onPress={() => void Linking.openSettings()}
                        className="mt-2 self-start rounded-full px-3 py-1"
                        style={{ backgroundColor: tokens.accent }}
                      >
                        <Text className="font-sans-bold text-[11px] text-white">
                          Mở Cài đặt cấp quyền Micro
                        </Text>
                      </Pressable>
                    )}
                  </View>
                )}

                {/* Collapsible Hints, Vocab & Missions Drawer */}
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

                    {latestTurn.vocabHints?.length > 0 && (
                      <View className="gap-1.5">
                        <Text
                          className="font-sans-bold text-[11px] uppercase"
                          style={{ color: tokens.textSecondary }}
                        >
                          Từ vựng gợi ý nên dùng
                        </Text>
                        <View className="flex-row flex-wrap gap-1.5">
                          {latestTurn.vocabHints.map((vh, i) => (
                            <Pressable
                              key={i}
                              onPress={() =>
                                void speakJapaneseText(vh.word, {
                                  rate: activePaceRate,
                                })
                              }
                              style={{
                                borderRadius: 10,
                                borderWidth: 1,
                                borderColor: tokens.border,
                                backgroundColor: tokens.exampleBg,
                                paddingHorizontal: 9,
                                paddingVertical: 5,
                              }}
                            >
                              <Text
                                className="font-jp-bold text-xs"
                                style={{ color: tokens.primary }}
                              >
                                {vh.word} ({vh.reading}) · {vh.meaningVi}
                              </Text>
                            </Pressable>
                          ))}
                        </View>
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

                {/* Conversation Turn Stream */}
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
                              gap: 6,
                              borderRadius: 14,
                              backgroundColor: tokens.primaryTint,
                              paddingHorizontal: 10,
                              paddingVertical: 6,
                            }}
                          >
                            <Check size={12} color={tokens.primary} />
                            <Text
                              className="font-sans-semibold text-[11px]"
                              style={{ color: tokens.primary, flexShrink: 1 }}
                            >
                              Phát âm {turn.pronunciationScore}%
                              {turn.pronunciationTip
                                ? ` · ${turn.pronunciationTip}`
                                : ' · Tự nhiên'}
                            </Text>
                            {turn.pronunciationTip ? (
                              <SpeakButton
                                text={turn.pronunciationTip}
                                options={{
                                  lang: 'vi',
                                  style: 'sensei',
                                  rate: 1.0,
                                }}
                                compact
                                size="sm"
                              />
                            ) : null}
                          </View>
                        )}
                      </View>
                    ) : null}

                    {/* Haru Sensei Card */}
                    <Card className="gap-2.5 p-4" style={{ maxWidth: '92%' }}>
                      <View className="flex-row items-center justify-between gap-2">
                        <View className="flex-row items-center gap-2">
                          <HaruAvatar
                            avatarUrl="haru-preset://chibi"
                            size={26}
                            borderColor={tokens.primary}
                          />
                          <Text
                            className="font-sans-bold text-xs"
                            style={{ color: tokens.textPrimary }}
                          >
                            Haru Sensei
                          </Text>
                        </View>
                        <View className="flex-row items-center gap-2">
                          <Pressable
                            onPress={() =>
                              handleReportAiOutput(
                                `voice-${idx}`,
                                turn.replyJa,
                              )
                            }
                            hitSlop={8}
                            accessibilityLabel="Báo cáo nội dung AI"
                            style={{ padding: 4 }}
                          >
                            <Flag size={14} color={tokens.textSecondary} />
                          </Pressable>
                          <SpeakButton
                            text={turn.replyJa}
                            options={{ rate: activePaceRate }}
                            compact
                            size="sm"
                          />
                        </View>
                      </View>

                      {reportedAiIds[`voice-${idx}`] ? (
                        <Text
                          className="text-xs italic"
                          style={{ color: tokens.textSecondary }}
                        >
                          Đã ẩn phản hồi này theo báo cáo an toàn của bạn.
                        </Text>
                      ) : (
                        <>
                          <Text
                            className="font-jp-bold text-[16px] leading-relaxed"
                            style={{ color: tokens.textPrimary }}
                          >
                            {filterAiSafeDisplayText(turn.replyJa).text}
                          </Text>

                          {showTranslations && (
                            <Text
                              className="text-xs leading-relaxed"
                              style={{ color: tokens.textSecondary }}
                            >
                              {filterAiSafeDisplayText(turn.replyVi).text}
                            </Text>
                          )}
                        </>
                      )}

                      {turn.correction?.hasError && (
                        <View
                          style={{
                            borderRadius: 12,
                            backgroundColor: tokens.accentTint,
                            borderWidth: 1,
                            borderColor: isDark ? '#542623' : '#F3CFCB',
                            padding: 10,
                            gap: 4,
                          }}
                        >
                          <View
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: 8,
                            }}
                          >
                            <Text
                              className="font-sans-bold text-xs"
                              style={{ color: tokens.accent, flex: 1 }}
                            >
                              Sửa lỗi: {turn.correction.wrongSegment} →{' '}
                              {turn.correction.correctedSegment}
                            </Text>
                            <SpeakButton
                              text={buildVoiceCorrectionSpeechVi(
                                turn.correction,
                              )}
                              label="Nghe"
                              options={{
                                lang: 'vi',
                                style: 'sensei',
                                rate: 1.0,
                              }}
                              size="sm"
                            />
                          </View>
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
                      if (containsBlockedContent(msg)) {
                        hapticError();
                        Alert.alert(
                          'Kiểm duyệt nội dung',
                          'Câu nhập chứa từ ngữ không phù hợp môi trường học tập. Vui lòng thử lại.',
                        );
                        return;
                      }
                      setVoiceInput('');
                      voiceTurnMutation.mutate({ userSpeech: msg });
                    }}
                  >
                    <Send size={16} color="#FFFFFF" />
                  </Button>
                </View>
              )}

              {/* Bottom 3-Button Voice Dock */}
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
        ) : mode === 'chat' ? (
          <View className="flex-1">
            {/* Smart Prompt Chips + Reset */}
            <View className="gap-2 pb-1">
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 16, gap: 6 }}
              >
                {quickChatPrompts.map((q) => (
                  <Pressable
                    key={q}
                    disabled={chatMutation.isPending}
                    onPress={() => {
                      hapticSelection();
                      chatMutation.mutate(q);
                    }}
                    style={{
                      borderRadius: 9999,
                      borderWidth: 1,
                      borderColor: tokens.border,
                      backgroundColor: tokens.card,
                      paddingHorizontal: 11,
                      paddingVertical: 6,
                    }}
                  >
                    <Text
                      className="font-sans-medium text-[11px]"
                      style={{ color: tokens.primary }}
                    >
                      {q}
                    </Text>
                  </Pressable>
                ))}
              </ScrollView>
            </View>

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
                        <HaruAvatar
                          avatarUrl="haru-preset://chibi"
                          size={26}
                          borderColor={tokens.primary}
                        />
                        <Text
                          className="font-sans-bold text-xs"
                          style={{ color: tokens.textPrimary }}
                        >
                          Haru Sensei
                        </Text>
                      </View>
                      <View className="flex-row items-center gap-2">
                        <Pressable
                          onPress={() =>
                            handleReportAiOutput(`chat-${idx}`, item.content)
                          }
                          hitSlop={8}
                          accessibilityLabel="Báo cáo tin nhắn AI"
                          style={{ padding: 4 }}
                        >
                          <Flag size={14} color={tokens.textSecondary} />
                        </Pressable>
                        <SpeakButton
                          text={item.content}
                          options={{ lang: 'vi', style: 'sensei' }}
                          compact
                          size="sm"
                        />
                      </View>
                    </View>
                  )}

                  {item.role === 'assistant' ? (
                    reportedAiIds[`chat-${idx}`] ? (
                      <Text
                        className="text-xs italic"
                        style={{ color: tokens.textSecondary }}
                      >
                        Đã ẩn phản hồi này theo báo cáo an toàn của bạn.
                      </Text>
                    ) : (
                      <SenseiFormattedText
                        content={filterAiSafeDisplayText(item.content).text}
                        textColor={tokens.textPrimary}
                        primaryColor={tokens.primary}
                      />
                    )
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
                placeholder={`Hỏi Sensei về JLPT ${activeLevel}...`}
                className="flex-1"
              />
              <Button
                size="icon"
                disabled={!chatInput.trim() || chatMutation.isPending}
                onPress={() => {
                  const q = chatInput.trim();
                  if (containsBlockedContent(q)) {
                    hapticError();
                    Alert.alert(
                      'Kiểm duyệt nội dung',
                      'Câu hỏi chứa từ ngữ không phù hợp môi trường học tập. Vui lòng thử lại.',
                    );
                    return;
                  }
                  setChatInput('');
                  chatMutation.mutate(q);
                }}
              >
                <Send size={16} color="#FFFFFF" />
              </Button>
            </View>
          </View>
        ) : (
          /* Tab 3: Weakness Diagnosis, Remedial Drill & AI Listening Generator */
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ padding: 16, paddingBottom: 42, gap: 15 }}
          >
            {!user ? (
              <Card className="items-center gap-3 p-6">
                <Brain size={32} color={tokens.primary} />
                <Text variant="h3" className="text-center">
                  Đăng nhập để AI chẩn đoán &amp; sinh bài luyện riêng
                </Text>
                <Button
                  className="rounded-full px-6"
                  onPress={() => router.push('/(auth)/login')}
                >
                  <Text>Đăng nhập ngay</Text>
                </Button>
              </Card>
            ) : (
              <>
                {cognitiveProfile && (
                  <Card className="gap-3.5 p-5">
                    <View className="flex-row items-center justify-between gap-2">
                      <View className="flex-row items-center gap-2">
                        <Brain size={18} color={tokens.primary} />
                        <Text variant="h3">Hồ sơ năng lực AI</Text>
                      </View>
                      <Badge variant="matcha">
                        <Text>
                          Mức {cognitiveProfile.glicko2.estimatedJlpt} ·{' '}
                          {cognitiveProfile.examReadinessPct}% sẵn sàng
                        </Text>
                      </Badge>
                    </View>

                    <Text
                      className="text-xs leading-relaxed"
                      style={{ color: tokens.textSecondary }}
                    >
                      {cognitiveProfile.diagnosisVi}
                    </Text>

                    <View className="gap-2 pt-1">
                      {cognitiveProfile.skills.slice(0, 7).map((sk) => (
                        <View key={sk.skill} className="gap-1">
                          <View className="flex-row items-center justify-between">
                            <Text
                              className="font-sans-medium text-[11px]"
                              style={{ color: tokens.textPrimary }}
                            >
                              {sk.labelVi}
                            </Text>
                            <Text
                              className="font-sans-bold text-[11px]"
                              style={{
                                color:
                                  sk.status === 'STRONG'
                                    ? tokens.primary
                                    : sk.status === 'NEEDS_FOCUS'
                                      ? tokens.accent
                                      : tokens.textSecondary,
                              }}
                            >
                              {sk.masteryPct}%
                            </Text>
                          </View>
                          <View
                            style={{
                              height: 6,
                              borderRadius: 9999,
                              backgroundColor: tokens.warmSand,
                              overflow: 'hidden',
                            }}
                          >
                            <View
                              style={{
                                height: '100%',
                                width: `${Math.max(4, Math.min(100, sk.masteryPct))}%`,
                                borderRadius: 9999,
                                backgroundColor:
                                  sk.status === 'NEEDS_FOCUS'
                                    ? tokens.accent
                                    : tokens.primary,
                              }}
                            />
                          </View>
                        </View>
                      ))}
                    </View>

                    {cognitiveProfile.nextBestActions[0] && (
                      <Pressable
                        onPress={() => {
                          const targetHref =
                            cognitiveProfile.nextBestActions[0].href;
                          if (targetHref && targetHref !== '/ai-tutor') {
                            hapticLight();
                            router.push(targetHref as never);
                          }
                        }}
                        style={{
                          borderRadius: 14,
                          borderWidth: 1,
                          borderColor: tokens.primary,
                          backgroundColor: tokens.primaryTint,
                          padding: 12,
                          gap: 4,
                        }}
                      >
                        <Text
                          className="font-sans-bold text-[11px]"
                          style={{ color: tokens.primary }}
                        >
                          Gợi ý tối ưu tiếp theo · ~
                          {cognitiveProfile.nextBestActions[0].estimatedMinutes}{' '}
                          phút
                        </Text>
                        <Text
                          className="font-sans-bold text-xs"
                          style={{ color: tokens.textPrimary }}
                        >
                          {cognitiveProfile.nextBestActions[0].titleVi}
                        </Text>
                        <Text
                          className="text-[11px]"
                          style={{ color: tokens.textSecondary }}
                        >
                          {cognitiveProfile.nextBestActions[0].reasonVi}
                        </Text>
                      </Pressable>
                    )}
                  </Card>
                )}

                {/* 1. Weakness Diagnosis & Remedial Drill */}
                <Card className="gap-3.5 p-5">
                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center gap-2">
                      <Sparkles size={18} color={tokens.accent} />
                      <Text variant="h3">Chẩn đoán điểm yếu AI</Text>
                    </View>
                    <Badge variant="matcha">
                      <Text>JLPT {weaknesses?.targetLevel ?? activeLevel}</Text>
                    </Badge>
                  </View>

                  {loadingWeaknesses ? (
                    <ActivityIndicator size="small" color={tokens.primary} />
                  ) : weaknesses ? (
                    <>
                      <Text
                        className="text-xs leading-relaxed"
                        style={{ color: tokens.textSecondary }}
                      >
                        {weaknesses.focusAdviceVi}
                      </Text>

                      {weaknesses.weakPatterns.length > 0 && (
                        <View className="flex-row flex-wrap gap-1.5">
                          {weaknesses.weakPatterns.slice(0, 5).map((p, i) => (
                            <Badge key={i} variant="outline">
                              <Text>{p}</Text>
                            </Badge>
                          ))}
                        </View>
                      )}

                      {weaknesses.topWeaknesses.slice(0, 3).map((w, idx) => (
                        <View
                          key={idx}
                          style={{
                            borderRadius: 12,
                            backgroundColor: tokens.exampleBg,
                            borderLeftWidth: 3,
                            borderLeftColor: tokens.accent,
                            padding: 10,
                            gap: 2,
                          }}
                        >
                          <Text
                            className="font-sans-bold text-xs"
                            style={{ color: tokens.textPrimary }}
                          >
                            {w.topic}
                          </Text>
                          <Text
                            className="text-[11px]"
                            style={{ color: tokens.textSecondary }}
                          >
                            {w.detailVi}
                          </Text>
                        </View>
                      ))}
                    </>
                  ) : null}

                  <Button
                    className="rounded-full"
                    loading={drillMutation.isPending}
                    onPress={() => {
                      void refetchWeaknesses();
                      drillMutation.mutate(
                        weaknesses?.weakPatterns?.[0] || undefined,
                      );
                    }}
                  >
                    <Brain size={16} color="#FFFFFF" />
                    <Text>Tạo bài luyện vá lỗ hổng ({activeLevel})</Text>
                  </Button>

                  {drill && (
                    <View className="gap-3 pt-2">
                      <Text
                        className="font-sans-bold text-sm"
                        style={{ color: tokens.primary }}
                      >
                        {drill.title}
                      </Text>
                      {drill.items.map((item, idx) => {
                        const chosen = drillAnswers[item.id];
                        const answered = Boolean(chosen);
                        return (
                          <Card key={item.id} className="gap-2 p-3.5">
                            <Text
                              className="font-jp-bold text-xs"
                              style={{ color: tokens.textPrimary }}
                            >
                              Câu {idx + 1}: {item.prompt}
                            </Text>
                            {item.options.map((opt, optIdx) => {
                              const isCorrect = opt === item.correctAnswer;
                              const isChosen = chosen === opt;
                              return (
                                <Button
                                  key={`${item.id}-opt-${optIdx}`}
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
                                  onPress={() => {
                                    hapticSelection();
                                    setDrillAnswers((p) => ({
                                      ...p,
                                      [item.id]: opt,
                                    }));
                                  }}
                                >
                                  <Text>{opt}</Text>
                                </Button>
                              );
                            })}
                            {answered && (
                              <Text
                                className="text-[11px]"
                                style={{ color: tokens.textSecondary }}
                              >
                                {item.explanation}
                              </Text>
                            )}
                          </Card>
                        );
                      })}
                    </View>
                  )}
                </Card>

                {/* 2. AI Listening Generator aligned to User Level */}
                <Card className="gap-3.5 p-5">
                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center gap-2">
                      <Headphones size={18} color={tokens.primary} />
                      <Text variant="h3">AI Sinh Bài Nghe {activeLevel}</Text>
                    </View>
                    <Badge variant="hanko">
                      <Text>Cá nhân hóa</Text>
                    </Badge>
                  </View>

                  <Text
                    className="text-xs leading-relaxed"
                    style={{ color: tokens.textSecondary }}
                  >
                    Tự động lồng ghép từ vựng đang yếu của bạn vào hội thoại
                    chuẩn cấp độ {activeLevel}.
                  </Text>

                  <Input
                    value={listeningTopic}
                    onChangeText={setListeningTopic}
                    placeholder="Nhập chủ đề (VD: Quán ăn, Đi tàu, Phỏng vấn...)"
                  />

                  <Button
                    className="rounded-full"
                    loading={listeningMutation.isPending}
                    onPress={() => listeningMutation.mutate()}
                  >
                    <Sparkles size={16} color="#FFFFFF" />
                    <Text>Sinh bài nghe mới ({activeLevel})</Text>
                  </Button>

                  {listeningProLocked && (
                    <ProGateCard title="Mở khóa AI Sinh Bài Nghe không giới hạn" />
                  )}

                  {listening && (
                    <View className="gap-3 pt-1">
                      <View className="flex-row items-center justify-between gap-2">
                        <Text
                          className="flex-1 font-jp-bold text-sm"
                          style={{ color: tokens.primary }}
                        >
                          {listening.title}
                        </Text>
                        <Pressable
                          onPress={() => void handleToggleListeningDialogue()}
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            gap: 5,
                            borderRadius: 9999,
                            backgroundColor: playingListening
                              ? tokens.primary
                              : tokens.primaryTint,
                            paddingHorizontal: 11,
                            paddingVertical: 6,
                          }}
                        >
                          {playingListening ? (
                            <Square size={12} color="#FFFFFF" fill="#FFFFFF" />
                          ) : (
                            <Play size={13} color={tokens.primary} />
                          )}
                          <Text
                            className="font-sans-bold text-xs"
                            style={{
                              color: playingListening
                                ? '#FFFFFF'
                                : tokens.primary,
                            }}
                          >
                            {playingListening ? 'Dừng' : 'Nghe cả bài'}
                          </Text>
                        </Pressable>
                      </View>

                      {listening.dialogue.map((line, i) => (
                        <View
                          key={i}
                          style={{
                            borderRadius: 12,
                            backgroundColor: tokens.exampleBg,
                            padding: 11,
                            gap: 4,
                          }}
                        >
                          <View className="flex-row items-center justify-between">
                            <Text
                              className="font-sans-bold text-xs"
                              style={{ color: tokens.primary }}
                            >
                              {line.speaker}
                            </Text>
                            <SpeakButton
                              text={line.jp}
                              options={{
                                gender: line.gender,
                                rate: activePaceRate,
                              }}
                              compact
                              size="sm"
                            />
                          </View>
                          <Text className="font-jp-bold text-sm">
                            {line.jp}
                          </Text>
                          <Text
                            className="text-xs"
                            style={{ color: tokens.textSecondary }}
                          >
                            {line.vi}
                          </Text>
                        </View>
                      ))}

                      {listening.questions.map((q, qIdx) => {
                        const chosen = listeningAnswers[q.id];
                        const answered = Boolean(chosen);
                        return (
                          <Card key={q.id} className="gap-2 p-3.5">
                            <Text className="font-jp-bold text-xs">
                              Câu hỏi {qIdx + 1}: {q.prompt}
                            </Text>
                            {q.options.map((opt, optIdx) => {
                              const isCorrect = opt === q.correctAnswer;
                              const isChosen = chosen === opt;
                              return (
                                <Button
                                  key={`${q.id}-opt-${optIdx}`}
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
                                  onPress={() => {
                                    hapticSelection();
                                    setListeningAnswers((p) => ({
                                      ...p,
                                      [q.id]: opt,
                                    }));
                                  }}
                                >
                                  <Text>{opt}</Text>
                                </Button>
                              );
                            })}
                            {answered && (
                              <Text
                                className="text-[11px]"
                                style={{ color: tokens.textSecondary }}
                              >
                                {q.explanation}
                              </Text>
                            )}
                          </Card>
                        );
                      })}
                    </View>
                  )}
                </Card>
              </>
            )}
          </ScrollView>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
