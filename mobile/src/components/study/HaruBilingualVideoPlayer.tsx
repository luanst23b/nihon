import React, { useEffect, useMemo, useState } from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  View,
  type ImageSourcePropType,
} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import {
  Captions,
  Pause,
  Play,
  Repeat,
  SkipBack,
  SkipForward,
  Volume2,
} from 'lucide-react-native';
import {
  Scene3DDioramaArtwork,
  type Diorama3DKind,
} from '@/src/components/study/Haru3DCharacters';
import {
  HaruAvatar,
  resolveSpeakerAvatarUri,
} from '@/src/components/study/HaruAvatar';
import { RubyText } from '@/src/components/study/RubyText';
import { Text } from '@/src/components/ui';
import type { VideoEpisode } from '@/src/data/video-lessons';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const SCENE_RAMEN = require('../../../assets/images/3d/scene-ramen-dining.jpg') as ImageSourcePropType;
// eslint-disable-next-line @typescript-eslint/no-require-imports
const SCENE_KYOTO = require('../../../assets/images/3d/scene-kyoto-matsuri.jpg') as ImageSourcePropType;
// eslint-disable-next-line @typescript-eslint/no-require-imports
const SCENE_FUJI = require('../../../assets/images/japan-hero-fuji.webp') as ImageSourcePropType;

export type VideoSubtitleMode = 'bilingual' | 'ja' | 'off';
export type VideoPlaybackRate = 0.75 | 1 | 1.25;

type ResolvedBackdrop =
  | { kind: 'photo'; source: ImageSourcePropType }
  | { kind: 'diorama'; scene: Diorama3DKind };

function resolveEpisodeBackdrop(episode: VideoEpisode): ResolvedBackdrop {
  const hint =
    `${episode.sceneLabel} ${episode.titleVi} ${episode.slug} ${episode.backdropImage}`.toLowerCase();

  if (
    /ramen|quán|nhà hàng|cà phê|cafe|trà|bánh|siêu thị|cơm|sushi|izakaya|dining|ẩm thực|nấu|bếp/.test(
      hint,
    )
  ) {
    return { kind: 'photo', source: SCENE_RAMEN };
  }
  if (
    /kyoto|đền|chùa|lễ hội|ga |tàu|shinjuku|shibuya|asakusa|akihabara|phố|khách sạn|du lịch|đường|xe buýt|bưu điện/.test(
      hint,
    )
  ) {
    return { kind: 'photo', source: SCENE_KYOTO };
  }
  if (
    /phú sĩ|fuji|núi|biển|công viên|hoa anh đào|thời tiết|mùa|sân bay|chuyến bay|khởi hành|thiên nhiên|ôn tuyền|onsen/.test(
      hint,
    )
  ) {
    return { kind: 'photo', source: SCENE_FUJI };
  }
  if (/mua sắm|cửa hàng|giá|tiền|thanh toán|konbini|shop|thuốc|siêu thị/.test(hint)) {
    return { kind: 'diorama', scene: 'shop-counter' };
  }
  if (/nhà|gia đình|phòng|thuê trọ|bạn cùng phòng|hàng xóm|tối|sáng/.test(hint)) {
    return { kind: 'diorama', scene: 'cozy-home' };
  }
  if (/giờ|lịch|hẹn|chuyến|trễ|thời gian|khám|bệnh viện/.test(hint)) {
    return { kind: 'diorama', scene: 'time-clock' };
  }
  if (/chúc mừng|vui|lễ tốt nghiệp|tỏ tình|tiệc|cảm ơn|xin lỗi|cảm xúc/.test(hint)) {
    return { kind: 'diorama', scene: 'emotion-joy' };
  }
  return { kind: 'diorama', scene: 'study-desk' };
}

function SpeakerPortraitCard({
  speaker,
  sideIndex,
  isSpeaking,
  playingAll,
}: {
  speaker: string;
  sideIndex: number;
  isSpeaking: boolean;
  playingAll: boolean;
}) {
  const pulse = useSharedValue(1);
  const floatY = useSharedValue(0);

  useEffect(() => {
    if (isSpeaking && playingAll) {
      pulse.value = withRepeat(
        withSequence(
          withTiming(1.07, { duration: 420, easing: Easing.inOut(Easing.ease) }),
          withTiming(1.0, { duration: 420, easing: Easing.inOut(Easing.ease) }),
        ),
        -1,
        true,
      );
      floatY.value = withRepeat(
        withSequence(
          withTiming(-4, { duration: 520, easing: Easing.inOut(Easing.ease) }),
          withTiming(0, { duration: 520, easing: Easing.inOut(Easing.ease) }),
        ),
        -1,
        true,
      );
    } else if (isSpeaking) {
      pulse.value = withSpring(1.04);
      floatY.value = withSpring(-2);
    } else {
      pulse.value = withTiming(0.93, { duration: 220 });
      floatY.value = withTiming(2, { duration: 220 });
    }
  }, [floatY, isSpeaking, playingAll, pulse]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }, { translateY: floatY.value }],
    opacity: isSpeaking ? 1 : 0.72,
  }));

  return (
    <Animated.View style={animStyle} className="items-center">
      <View
        className="rounded-full p-0.5"
        style={{
          backgroundColor: isSpeaking
            ? 'rgba(31, 94, 75, 0.92)'
            : 'rgba(255, 255, 255, 0.35)',
        }}
      >
        <HaruAvatar
          avatarUrl={resolveSpeakerAvatarUri(speaker, sideIndex)}
          name={speaker}
          size={52}
          borderColor={isSpeaking ? '#F6D365' : 'rgba(255,255,255,0.65)'}
        />
      </View>
      <View
        className="mt-1 flex-row items-center gap-1 rounded-full px-2.5 py-0.5"
        style={{
          backgroundColor: isSpeaking
            ? 'rgba(31, 94, 75, 0.95)'
            : 'rgba(28, 25, 23, 0.65)',
        }}
      >
        {isSpeaking ? <Volume2 size={10} color="#FDE68A" /> : null}
        <Text
          className="font-sans-bold text-[10px] text-white"
          numberOfLines={1}
        >
          {speaker}
        </Text>
      </View>
    </Animated.View>
  );
}

export function HaruBilingualVideoPlayer({
  episode,
  activeLineIdx,
  playingAll,
  speedRate,
  subtitleMode,
  loopLine,
  showFurigana,
  onTogglePlay,
  onSelectLine,
  onPrevLine,
  onNextLine,
  onCycleSpeed,
  onCycleSubtitles,
  onToggleLoop,
}: {
  episode: VideoEpisode;
  activeLineIdx: number;
  playingAll: boolean;
  speedRate: VideoPlaybackRate;
  subtitleMode: VideoSubtitleMode;
  loopLine: boolean;
  showFurigana: boolean;
  onTogglePlay: () => void;
  onSelectLine: (idx: number) => void;
  onPrevLine: () => void;
  onNextLine: () => void;
  onCycleSpeed: () => void;
  onCycleSubtitles: () => void;
  onToggleLoop: () => void;
}) {
  const { tokens, isDark } = useHaruTheme();
  const [stageWidth, setStageWidth] = useState(340);

  const safeIdx = Math.max(
    0,
    Math.min(activeLineIdx, Math.max(0, episode.lines.length - 1)),
  );
  const activeLine = episode.lines[safeIdx];

  const backdrop = useMemo(() => resolveEpisodeBackdrop(episode), [episode]);

  const castSpeakers = useMemo(() => {
    const unique: string[] = [];
    for (const line of episode.lines) {
      if (!unique.includes(line.speaker)) {
        unique.push(line.speaker);
      }
      if (unique.length >= 2) break;
    }
    return unique;
  }, [episode.lines]);

  // Smooth Ken Burns camera pan/zoom while episode plays
  const camScale = useSharedValue(1);
  const camX = useSharedValue(0);

  useEffect(() => {
    if (playingAll) {
      camScale.value = withRepeat(
        withSequence(
          withTiming(1.07, { duration: 4800, easing: Easing.inOut(Easing.ease) }),
          withTiming(1.01, { duration: 4800, easing: Easing.inOut(Easing.ease) }),
        ),
        -1,
        true,
      );
      camX.value = withRepeat(
        withSequence(
          withTiming(-10, { duration: 5400, easing: Easing.inOut(Easing.ease) }),
          withTiming(10, { duration: 5400, easing: Easing.inOut(Easing.ease) }),
        ),
        -1,
        true,
      );
    } else {
      camScale.value = withTiming(1.02, { duration: 350 });
      camX.value = withTiming(0, { duration: 350 });
    }
  }, [camScale, camX, playingAll, episode.id]);

  const camStyle = useAnimatedStyle(() => ({
    transform: [{ scale: camScale.value }, { translateX: camX.value }],
  }));

  const subtitleLabel =
    subtitleMode === 'bilingual'
      ? 'Song ngữ'
      : subtitleMode === 'ja'
        ? 'Chỉ Nhật'
        : 'Ẩn phụ đề';

  const stageHeight = Math.max(236, Math.round(stageWidth * 0.62));

  return (
    <View
      className="mb-3 overflow-hidden rounded-[22px] border"
      style={{
        backgroundColor: tokens.card,
        borderColor: tokens.border,
        ...(isDark ? {} : HARU_CARD_SHADOW),
      }}
    >
      {/* 3D Animated Cinema Viewport */}
      <View
        onLayout={(e) => {
          const w = e.nativeEvent.layout.width;
          if (w > 120) setStageWidth(w);
        }}
        style={{ height: stageHeight, backgroundColor: '#131D1A' }}
        className="relative w-full overflow-hidden"
      >
        <Animated.View style={[StyleSheet.absoluteFill, camStyle]}>
          {backdrop.kind === 'photo' ? (
            <Image
              source={backdrop.source}
              style={[StyleSheet.absoluteFill, { width: '100%', height: '100%' }]}
              resizeMode="cover"
            />
          ) : (
            <View style={StyleSheet.absoluteFill}>
              <Scene3DDioramaArtwork
                scene={backdrop.scene}
                width={stageWidth + 24}
                height={stageHeight + 16}
              />
            </View>
          )}
        </Animated.View>

        {/* Cinema contrast scrim so 3D speakers & subtitles always pop */}
        <View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: 'rgba(14, 22, 19, 0.34)' },
          ]}
        />

        {/* Top cinema HUD */}
        <View className="flex-row items-center justify-between px-3 pt-2.5">
          <View
            className="flex-row items-center gap-1.5 rounded-full px-2.5 py-1"
            style={{ backgroundColor: 'rgba(20, 29, 26, 0.78)' }}
          >
            <View
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: playingAll ? '#34D399' : '#FBBF24',
              }}
            />
            <Text className="font-sans-bold text-[10px] text-white">
              {playingAll ? 'Đang phát video 3D' : `Tập ${episode.episodeNo} · Tự tạo`}
            </Text>
          </View>

          <Pressable
            onPress={onCycleSubtitles}
            accessibilityLabel="Chế độ phụ đề"
            className="flex-row items-center gap-1 rounded-full px-2.5 py-1"
            style={{ backgroundColor: 'rgba(20, 29, 26, 0.78)' }}
          >
            <Captions size={12} color="#E8F2EE" />
            <Text className="font-sans-bold text-[10px] text-white">
              {subtitleLabel}
            </Text>
          </Pressable>
        </View>

        {/* Animated 3D Cast Dialogue Stage */}
        <View className="flex-1 flex-row items-center justify-around px-4 pt-1">
          {castSpeakers.map((sp, idx) => {
            const isSpeaking = activeLine?.speaker === sp;
            return (
              <SpeakerPortraitCard
                key={`${episode.id}-cast-${sp}`}
                speaker={sp}
                sideIndex={idx}
                isSpeaking={isSpeaking}
                playingAll={playingAll}
              />
            );
          })}
        </View>

        {/* Lower-third Synchronized Subtitles */}
        {subtitleMode !== 'off' && activeLine ? (
          <View className="px-3 pb-2.5">
            <View
              className="rounded-2xl border px-3 py-2"
              style={{
                backgroundColor: isDark
                  ? 'rgba(18, 25, 23, 0.92)'
                  : 'rgba(255, 252, 246, 0.94)',
                borderColor: isDark
                  ? 'rgba(255,255,255,0.12)'
                  : 'rgba(236, 231, 222, 0.95)',
              }}
            >
              <RubyText
                ruby={activeLine.jpRuby}
                showFurigana={showFurigana}
                fontSize="sm"
              />
              {subtitleMode === 'bilingual' ? (
                <Text
                  className="mt-0.5 font-sans-semibold text-xs leading-4"
                  style={{ color: tokens.primary }}
                  numberOfLines={2}
                >
                  {activeLine.vi}
                </Text>
              ) : null}
            </View>
          </View>
        ) : null}
      </View>

      {/* Interactive Timeline Scrubber + Transport Controls */}
      <View className="px-3.5 py-3">
        {/* Scene Segment Bars */}
        <View className="mb-2 flex-row items-center gap-1.5">
          {episode.lines.map((line, idx) => {
            const isDone = idx < safeIdx;
            const isCurrent = idx === safeIdx;
            return (
              <Pressable
                key={`${episode.id}-seg-${line.id}`}
                onPress={() => onSelectLine(idx)}
                accessibilityLabel={`Chuyển đến câu ${idx + 1}`}
                className="flex-1 py-1.5"
              >
                <View
                  className="h-1.5 w-full rounded-full"
                  style={{
                    backgroundColor: isCurrent
                      ? tokens.accent
                      : isDone
                        ? tokens.primary
                        : tokens.warmSand,
                  }}
                />
              </Pressable>
            );
          })}
        </View>

        <View className="mb-2.5 flex-row items-center justify-between">
          <Text
            className="font-sans-medium text-[11px]"
            style={{ color: tokens.textSecondary }}
          >
            Câu {safeIdx + 1}/{episode.lines.length} · {activeLine?.timeLabel ?? '00:00'}
          </Text>
          <Text
            className="font-sans-medium text-[11px]"
            style={{ color: tokens.textSecondary }}
          >
            {episode.sceneLabel} · {episode.durationLabel}
          </Text>
        </View>

        {/* Video Transport Controls */}
        <View className="flex-row items-center justify-between">
          <Pressable
            onPress={onToggleLoop}
            accessibilityLabel="Lặp lại câu hiện tại"
            className="flex-row items-center gap-1 rounded-full border px-2.5 py-1.5"
            style={{
              backgroundColor: loopLine ? tokens.primaryTint : tokens.warmSand,
              borderColor: loopLine ? tokens.primary : tokens.border,
            }}
          >
            <Repeat
              size={13}
              color={loopLine ? tokens.primary : tokens.textSecondary}
            />
            <Text
              className="font-sans-semibold text-[11px]"
              style={{
                color: loopLine ? tokens.primary : tokens.textSecondary,
              }}
            >
              Lặp câu
            </Text>
          </Pressable>

          <View className="flex-row items-center gap-3">
            <Pressable
              onPress={onPrevLine}
              accessibilityLabel="Câu trước"
              className="h-9 w-9 items-center justify-center rounded-full"
              style={{ backgroundColor: tokens.warmSand }}
            >
              <SkipBack size={16} color={tokens.textPrimary} />
            </Pressable>

            <Pressable
              onPress={onTogglePlay}
              accessibilityLabel={playingAll ? 'Tạm dừng video' : 'Phát video'}
              className="h-11 w-11 items-center justify-center rounded-full"
              style={{ backgroundColor: tokens.primary }}
            >
              {playingAll ? (
                <Pause size={18} color="#FFFFFF" />
              ) : (
                <Play size={18} color="#FFFFFF" />
              )}
            </Pressable>

            <Pressable
              onPress={onNextLine}
              accessibilityLabel="Câu tiếp theo"
              className="h-9 w-9 items-center justify-center rounded-full"
              style={{ backgroundColor: tokens.warmSand }}
            >
              <SkipForward size={16} color={tokens.textPrimary} />
            </Pressable>
          </View>

          <Pressable
            onPress={onCycleSpeed}
            accessibilityLabel="Tốc độ phát"
            className="rounded-full border px-3 py-1.5"
            style={{
              backgroundColor:
                speedRate !== 1 ? tokens.primaryTint : tokens.warmSand,
              borderColor: speedRate !== 1 ? tokens.primary : tokens.border,
            }}
          >
            <Text
              className="font-sans-bold text-[11px]"
              style={{
                color: speedRate !== 1 ? tokens.primary : tokens.textPrimary,
              }}
            >
              {speedRate}x
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

