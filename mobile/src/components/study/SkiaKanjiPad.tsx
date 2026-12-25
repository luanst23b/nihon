import {
  Canvas,
  Circle,
  DashPathEffect,
  Group,
  Line,
  Path,
  vec,
} from '@shopify/react-native-skia';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Play,
  RotateCcw,
  Trash2,
} from 'lucide-react-native';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { Text } from '@/src/components/ui';
import {
  hapticLight,
  hapticSelection,
  hapticSuccess,
  hapticWarning,
} from '@/src/lib/haptics';
import {
  evaluateKanjiStroke,
  extractSvgStartPoint,
  KANJI_CANVAS_SIZE as CANVAS_SIZE,
  KANJIVG_VIEWBOX,
  pointsToSvgPath,
  type StrokePoint,
} from '@/src/lib/kanji-stroke-matcher';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';

export function SkiaKanjiPad({
  character,
  strokesSvg,
  nextCharacterLabel,
  onComplete,
  onNext,
}: {
  character: string;
  strokesSvg?: string[] | null;
  nextCharacterLabel?: string | null;
  onComplete?: () => void;
  onNext?: () => void;
}) {
  const { tokens, isDark } = useHaruTheme();

  const [strokes, setStrokes] = useState<StrokePoint[][]>([]);
  const [activeStroke, setActiveStroke] = useState<StrokePoint[]>([]);
  const [showGuide, setShowGuide] = useState(true);
  const [strictCheck, setStrictCheck] = useState(true);
  const [demoStep, setDemoStep] = useState<number | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [missCount, setMissCount] = useState(0);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'warn';
    text: string;
  } | null>(null);

  const strokesRef = useRef<StrokePoint[][]>([]);
  const activeStrokeRef = useRef<StrokePoint[]>([]);
  const completedRef = useRef(false);
  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const guidePaths = useMemo(
    () => (Array.isArray(strokesSvg) ? strokesSvg.filter(Boolean) : []),
    [strokesSvg],
  );

  const clearAdvanceTimer = () => {
    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  };

  useEffect(() => {
    clearAdvanceTimer();
    strokesRef.current = [];
    activeStrokeRef.current = [];
    completedRef.current = false;
    setStrokes([]);
    setActiveStroke([]);
    setDemoStep(null);
    setIsCompleted(false);
    setMissCount(0);
    setFeedback(null);
    return () => clearAdvanceTimer();
  }, [character]);

  useEffect(() => {
    if (demoStep === null) return;
    if (demoStep >= guidePaths.length) {
      const t = setTimeout(() => setDemoStep(null), 900);
      return () => clearTimeout(t);
    }
    const timer = setTimeout(() => {
      setDemoStep((prev) => (prev === null ? null : prev + 1));
    }, 620);
    return () => clearTimeout(timer);
  }, [demoStep, guidePaths.length]);

  const commitStroke = (drawn: StrokePoint[]) => {
    if (drawn.length === 0 || completedRef.current) return;

    const expectedIdx = strokesRef.current.length;
    const expectedSvg = guidePaths[expectedIdx];

    if (strictCheck && expectedSvg) {
      const result = evaluateKanjiStroke(drawn, expectedSvg, CANVAS_SIZE);
      if (!result.matched) {
        hapticWarning();
        setMissCount((c) => c + 1);
        const msg =
          result.reason === 'short'
            ? `Nét ${expectedIdx + 1} hơi ngắn — kéo hết theo mẫu nhé.`
            : result.reason === 'start'
              ? `Bắt đầu nét ${expectedIdx + 1} gần chấm đỏ ${expectedIdx + 1} hơn nhé.`
              : result.reason === 'end'
                ? `Điểm kết thúc nét ${expectedIdx + 1} hơi lệch hướng — thử lại nhé.`
                : `Nét ${expectedIdx + 1} chưa khớp thứ tự mẫu — thử viết lại nhé.`;
        setFeedback({ type: 'warn', text: msg });
        return;
      }
    }

    const nextStrokes = [...strokesRef.current, drawn];
    strokesRef.current = nextStrokes;
    setStrokes(nextStrokes);
    setMissCount(0);

    if (guidePaths.length > 0 && nextStrokes.length >= guidePaths.length) {
      completedRef.current = true;
      setIsCompleted(true);
      hapticSuccess();
      setFeedback({
        type: 'success',
        text: nextCharacterLabel
          ? `Chuẩn nét! Đang chuyển sang ${nextCharacterLabel}...`
          : 'Tuyệt vời! Bạn đã hoàn thành chữ này.',
      });
      clearAdvanceTimer();
      advanceTimerRef.current = setTimeout(() => {
        onCompleteRef.current?.();
      }, 720);
    } else {
      hapticLight();
      setFeedback(null);
    }
  };

  const kanjiVgScale = CANVAS_SIZE / KANJIVG_VIEWBOX;

  const panGesture = Gesture.Pan()
    .runOnJS(true)
    .minDistance(0)
    .onStart((e) => {
      if (completedRef.current) return;
      const clampedX = Math.max(0, Math.min(CANVAS_SIZE, e.x));
      const clampedY = Math.max(0, Math.min(CANVAS_SIZE, e.y));
      const initial = [{ x: clampedX, y: clampedY }];
      activeStrokeRef.current = initial;
      setActiveStroke(initial);
    })
    .onUpdate((e) => {
      if (completedRef.current) return;
      const clampedX = Math.max(0, Math.min(CANVAS_SIZE, e.x));
      const clampedY = Math.max(0, Math.min(CANVAS_SIZE, e.y));
      const next = [...activeStrokeRef.current, { x: clampedX, y: clampedY }];
      activeStrokeRef.current = next;
      setActiveStroke(next);
    })
    .onEnd(() => {
      const drawn = activeStrokeRef.current;
      activeStrokeRef.current = [];
      setActiveStroke([]);
      commitStroke(drawn);
    });

  const userPaths = useMemo(
    () => strokes.map(pointsToSvgPath).filter(Boolean),
    [strokes],
  );
  const activeUserPath = useMemo(
    () => pointsToSvgPath(activeStroke),
    [activeStroke],
  );

  const targetStrokeIdx =
    demoStep !== null
      ? Math.max(0, demoStep - 1)
      : Math.min(strokes.length, Math.max(0, guidePaths.length - 1));
  const activeStartDot =
    !isCompleted && showGuide && guidePaths[targetStrokeIdx]
      ? extractSvgStartPoint(guidePaths[targetStrokeIdx])
      : null;

  const gridLineColor = isDark ? '#3B3F46' : '#D5CDC0';
  const paperBg = isDark ? '#14171A' : '#FFFFFF';
  const brushColor = isCompleted
    ? tokens.primary
    : isDark
      ? '#F4EFE6'
      : '#1C1917';

  return (
    <View className="items-center gap-3.5">
      {/* Header Control Bar */}
      <View className="w-full flex-row flex-wrap items-center justify-between gap-2">
        <View
          style={{
            borderRadius: 9999,
            backgroundColor: isCompleted ? tokens.primaryTint : tokens.warmSand,
            paddingHorizontal: 11,
            paddingVertical: 5,
          }}
        >
          <Text
            className="font-sans-bold text-xs"
            style={{
              color: isCompleted ? tokens.primary : tokens.textSecondary,
            }}
          >
            Nét {strokes.length}
            {guidePaths.length > 0 ? `/${guidePaths.length}` : ''}
          </Text>
        </View>

        <View className="flex-row items-center gap-1.5">
          {guidePaths.length > 0 && (
            <Pressable
              onPress={() => {
                hapticSelection();
                setStrictCheck((s) => !s);
                setFeedback(null);
              }}
              style={{
                borderRadius: 9999,
                backgroundColor: strictCheck
                  ? tokens.primaryTint
                  : tokens.warmSand,
                paddingHorizontal: 10,
                paddingVertical: 6,
              }}
            >
              <Text
                className="font-sans-bold text-[11px]"
                style={{
                  color: strictCheck ? tokens.primary : tokens.textSecondary,
                }}
              >
                {strictCheck ? 'Soi nét' : 'Tự do'}
              </Text>
            </Pressable>
          )}

          {guidePaths.length > 0 && (
            <Pressable
              onPress={() => {
                hapticLight();
                setDemoStep(1);
              }}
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
              <Play size={12} color={tokens.gold} fill={tokens.gold} />
              <Text
                className="font-sans-bold text-xs"
                style={{ color: tokens.gold }}
              >
                Thứ tự nét
              </Text>
            </Pressable>
          )}

          <Pressable
            onPress={() => {
              hapticSelection();
              setShowGuide((prev) => !prev);
            }}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 5,
              borderRadius: 9999,
              borderWidth: 1,
              borderColor: tokens.border,
              backgroundColor: tokens.card,
              paddingHorizontal: 11,
              paddingVertical: 6,
            }}
          >
            {showGuide ? (
              <EyeOff size={13} color={tokens.textPrimary} />
            ) : (
              <Eye size={13} color={tokens.textPrimary} />
            )}
            <Text
              className="font-sans-bold text-xs"
              style={{ color: tokens.textPrimary }}
            >
              {showGuide ? 'Ẩn mẫu' : 'Hiện mẫu'}
            </Text>
          </Pressable>
        </View>
      </View>

      {feedback && (
        <View
          className="w-full flex-row items-center gap-2 rounded-2xl px-3.5 py-2"
          style={{
            backgroundColor:
              feedback.type === 'success'
                ? tokens.primaryTint
                : tokens.accentTint,
            borderWidth: 1,
            borderColor:
              feedback.type === 'success' ? tokens.primary : tokens.accent,
          }}
        >
          {feedback.type === 'success' && (
            <CheckCircle2 size={15} color={tokens.primary} />
          )}
          <Text
            className="flex-1 font-sans-bold text-xs"
            style={{
              color:
                feedback.type === 'success' ? tokens.primary : tokens.accent,
            }}
          >
            {feedback.text}
            {feedback.type === 'warn' && missCount >= 3
              ? ' (hoặc chạm "Soi nét" để chuyển sang Tự do)'
              : ''}
          </Text>
        </View>
      )}

      {/* Square Japanese Writing Paper */}
      <View
        style={[
          {
            width: CANVAS_SIZE,
            height: CANVAS_SIZE,
            borderRadius: 18,
            borderWidth: isCompleted ? 2 : 1.5,
            borderColor: isCompleted ? tokens.primary : gridLineColor,
            backgroundColor: paperBg,
            overflow: 'hidden',
            alignItems: 'center',
            justifyContent: 'center',
          },
          isDark ? {} : HARU_CARD_SHADOW,
        ]}
      >
        {showGuide && guidePaths.length === 0 && (
          <View
            pointerEvents="none"
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              bottom: 0,
              left: 0,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text
              className="font-jp-bold"
              style={{
                fontSize: 172,
                lineHeight: 204,
                color: tokens.textPrimary,
                opacity: 0.13,
              }}
              selectable={false}
            >
              {character}
            </Text>
          </View>
        )}

        <GestureDetector gesture={panGesture}>
          <View
            style={{
              width: CANVAS_SIZE,
              height: CANVAS_SIZE,
              position: 'relative',
            }}
          >
            <Canvas style={{ width: CANVAS_SIZE, height: CANVAS_SIZE }}>
              {/* Dashed Japanese Crosshair Guidelines */}
              <Line
                p1={vec(CANVAS_SIZE / 2, 0)}
                p2={vec(CANVAS_SIZE / 2, CANVAS_SIZE)}
                color={gridLineColor}
                strokeWidth={1.2}
              >
                <DashPathEffect intervals={[5, 5]} />
              </Line>
              <Line
                p1={vec(0, CANVAS_SIZE / 2)}
                p2={vec(CANVAS_SIZE, CANVAS_SIZE / 2)}
                color={gridLineColor}
                strokeWidth={1.2}
              >
                <DashPathEffect intervals={[5, 5]} />
              </Line>

              {/* Ghost Calligraphy Guide + Animated Demo Strokes */}
              {guidePaths.length > 0 && (
                <Group transform={[{ scale: kanjiVgScale }]}>
                  {showGuide &&
                    guidePaths.map((svgD, idx) => (
                      <Path
                        key={`guide-${idx}`}
                        path={svgD}
                        color={tokens.textSecondary}
                        opacity={0.18}
                        style="stroke"
                        strokeWidth={5.5}
                        strokeCap="round"
                        strokeJoin="round"
                      />
                    ))}

                  {demoStep !== null &&
                    guidePaths.slice(0, demoStep).map((svgD, idx) => (
                      <Path
                        key={`demo-${idx}`}
                        path={svgD}
                        color={
                          idx === demoStep - 1 ? tokens.accent : tokens.primary
                        }
                        style="stroke"
                        strokeWidth={3.5}
                        strokeCap="round"
                        strokeJoin="round"
                      />
                    ))}
                </Group>
              )}

              {/* User Drawn Soft Brush Underlay + Crisp Sumi Ink */}
              {userPaths.map((d, idx) => (
                <Group key={`user-${idx}`}>
                  <Path
                    path={d}
                    color={brushColor}
                    opacity={0.1}
                    style="stroke"
                    strokeWidth={16}
                    strokeCap="round"
                    strokeJoin="round"
                  />
                  <Path
                    path={d}
                    color={brushColor}
                    style="stroke"
                    strokeWidth={8.5}
                    strokeCap="round"
                    strokeJoin="round"
                  />
                </Group>
              ))}
              {activeUserPath ? (
                <Path
                  path={activeUserPath}
                  color={tokens.accent}
                  style="stroke"
                  strokeWidth={8.5}
                  strokeCap="round"
                  strokeJoin="round"
                />
              ) : null}

              {/* Red Start Point Dot for Active Stroke */}
              {activeStartDot && (
                <Circle
                  cx={activeStartDot.x}
                  cy={activeStartDot.y}
                  r={4.2}
                  color={tokens.accent}
                />
              )}
            </Canvas>

            {/* Number Badge next to Red Start Dot */}
            {activeStartDot && (
              <View
                pointerEvents="none"
                style={{
                  position: 'absolute',
                  left: Math.max(4, activeStartDot.x - 16),
                  top: Math.max(2, activeStartDot.y - 16),
                }}
              >
                <Text
                  className="font-sans-bold text-[11px]"
                  style={{ color: tokens.accent }}
                >
                  {targetStrokeIdx + 1}
                </Text>
              </View>
            )}
          </View>
        </GestureDetector>
      </View>

      {/* Bottom Actions: Hoàn tác, Viết lại & Chữ tiếp */}
      <View className="w-full flex-row gap-2.5">
        <Pressable
          disabled={strokes.length === 0 || isCompleted}
          onPress={() => {
            hapticLight();
            const next = strokesRef.current.slice(0, -1);
            strokesRef.current = next;
            setStrokes(next);
            setFeedback(null);
          }}
          style={{
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 5,
            borderRadius: 14,
            borderWidth: 1,
            borderColor: tokens.border,
            backgroundColor: tokens.card,
            paddingVertical: 10,
            opacity: strokes.length === 0 || isCompleted ? 0.45 : 1,
          }}
        >
          <RotateCcw size={15} color={tokens.textPrimary} />
          <Text
            className="font-sans-semibold text-xs"
            style={{ color: tokens.textPrimary }}
          >
            Hoàn tác
          </Text>
        </Pressable>

        <Pressable
          disabled={strokes.length === 0 && activeStroke.length === 0}
          onPress={() => {
            hapticLight();
            clearAdvanceTimer();
            strokesRef.current = [];
            activeStrokeRef.current = [];
            completedRef.current = false;
            setStrokes([]);
            setActiveStroke([]);
            setIsCompleted(false);
            setMissCount(0);
            setFeedback(null);
          }}
          style={{
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 5,
            borderRadius: 14,
            borderWidth: 1,
            borderColor: tokens.border,
            backgroundColor: tokens.card,
            paddingVertical: 10,
            opacity:
              strokes.length === 0 && activeStroke.length === 0 ? 0.45 : 1,
          }}
        >
          <Trash2 size={15} color={tokens.textPrimary} />
          <Text
            className="font-sans-semibold text-xs"
            style={{ color: tokens.textPrimary }}
          >
            Viết lại
          </Text>
        </Pressable>

        {onNext && (
          <Pressable
            onPress={() => {
              hapticSelection();
              clearAdvanceTimer();
              onNext();
            }}
            style={{
              flex: 1,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 5,
              borderRadius: 14,
              backgroundColor:
                guidePaths.length === 0 && strokes.length > 0
                  ? tokens.primary
                  : tokens.primaryTint,
              paddingVertical: 10,
            }}
          >
            <Text
              className="font-sans-bold text-xs"
              style={{
                color:
                  guidePaths.length === 0 && strokes.length > 0
                    ? '#FFFFFF'
                    : tokens.primary,
              }}
            >
              Chữ tiếp
            </Text>
            <ArrowRight
              size={14}
              color={
                guidePaths.length === 0 && strokes.length > 0
                  ? '#FFFFFF'
                  : tokens.primary
              }
            />
          </Pressable>
        )}
      </View>
    </View>
  );
}
