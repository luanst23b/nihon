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
import { Pressable, View, type GestureResponderEvent } from 'react-native';
import { Text } from '@/src/components/ui';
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
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'warn';
    text: string;
  } | null>(null);
  const drawingRef = useRef(false);
  const strokesRef = useRef<StrokePoint[][]>([]);
  const activeStrokeRef = useRef<StrokePoint[]>([]);
  const completedRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const guidePaths = useMemo(
    () => (Array.isArray(strokesSvg) ? strokesSvg.filter(Boolean) : []),
    [strokesSvg],
  );

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    clearTimer();
    strokesRef.current = [];
    activeStrokeRef.current = [];
    completedRef.current = false;
    setStrokes([]);
    setActiveStroke([]);
    setDemoStep(null);
    setIsCompleted(false);
    setFeedback(null);
    return () => clearTimer();
  }, [character]);

  const commitStroke = (drawn: StrokePoint[]) => {
    if (drawn.length === 0 || completedRef.current) return;
    const expectedIdx = strokesRef.current.length;
    const expectedSvg = guidePaths[expectedIdx];
    if (strictCheck && expectedSvg) {
      const result = evaluateKanjiStroke(drawn, expectedSvg, CANVAS_SIZE);
      if (!result.matched) {
        setFeedback({
          type: 'warn',
          text: `Nét ${expectedIdx + 1} chưa khớp thứ tự mẫu — thử viết lại nhé.`,
        });
        return;
      }
    }
    const next = [...strokesRef.current, drawn];
    strokesRef.current = next;
    setStrokes(next);
    if (guidePaths.length > 0 && next.length >= guidePaths.length) {
      completedRef.current = true;
      setIsCompleted(true);
      setFeedback({
        type: 'success',
        text: nextCharacterLabel
          ? `Chuẩn nét! Đang chuyển sang ${nextCharacterLabel}...`
          : 'Tuyệt vời! Bạn đã hoàn thành chữ này.',
      });
      clearTimer();
      timerRef.current = setTimeout(() => {
        onCompleteRef.current?.();
      }, 720);
    } else {
      setFeedback(null);
    }
  };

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

  const extractPoint = (e: GestureResponderEvent): StrokePoint => ({
    x: Math.max(0, Math.min(CANVAS_SIZE, e.nativeEvent.locationX ?? 0)),
    y: Math.max(0, Math.min(CANVAS_SIZE, e.nativeEvent.locationY ?? 0)),
  });

  const userPaths = useMemo(
    () => strokes.map(pointsToSvgPath).filter(Boolean),
    [strokes],
  );
  const activePath = useMemo(
    () => pointsToSvgPath(activeStroke),
    [activeStroke],
  );

  const targetStrokeIdx =
    demoStep !== null
      ? Math.max(0, demoStep - 1)
      : Math.min(strokes.length, Math.max(0, guidePaths.length - 1));
  const activeStartDot =
    showGuide && guidePaths[targetStrokeIdx]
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
                setStrictCheck((v) => !v);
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
              onPress={() => setDemoStep(1)}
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
            onPress={() => setShowGuide((v) => !v)}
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
          </Text>
        </View>
      )}

      <Pressable
        onPressIn={(e) => {
          if (completedRef.current) return;
          drawingRef.current = true;
          const pt = [extractPoint(e)];
          activeStrokeRef.current = pt;
          setActiveStroke(pt);
        }}
        onResponderMove={(e) => {
          if (!drawingRef.current || completedRef.current) return;
          const next = [...activeStrokeRef.current, extractPoint(e)];
          activeStrokeRef.current = next;
          setActiveStroke(next);
        }}
        onPressOut={() => {
          drawingRef.current = false;
          const drawn = activeStrokeRef.current;
          activeStrokeRef.current = [];
          setActiveStroke([]);
          commitStroke(drawn);
        }}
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
            position: 'relative',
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

        <svg
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
          viewBox={`0 0 ${CANVAS_SIZE} ${CANVAS_SIZE}`}
          style={{ position: 'absolute', inset: 0, touchAction: 'none' }}
        >
          <line
            x1={CANVAS_SIZE / 2}
            y1={0}
            x2={CANVAS_SIZE / 2}
            y2={CANVAS_SIZE}
            stroke={gridLineColor}
            strokeWidth={1.2}
            strokeDasharray="5 5"
          />
          <line
            x1={0}
            y1={CANVAS_SIZE / 2}
            x2={CANVAS_SIZE}
            y2={CANVAS_SIZE / 2}
            stroke={gridLineColor}
            strokeWidth={1.2}
            strokeDasharray="5 5"
          />
          <g transform={`scale(${CANVAS_SIZE / KANJIVG_VIEWBOX})`}>
            {showGuide &&
              guidePaths.map((d, idx) => (
                <path
                  key={`g-${idx}`}
                  d={d}
                  fill="none"
                  stroke={tokens.textSecondary}
                  strokeOpacity={0.18}
                  strokeWidth={5.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
            {demoStep !== null &&
              guidePaths.slice(0, demoStep).map((d, idx) => (
                <path
                  key={`d-${idx}`}
                  d={d}
                  fill="none"
                  stroke={idx === demoStep - 1 ? tokens.accent : tokens.primary}
                  strokeWidth={3.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
          </g>
          {userPaths.map((d, idx) => (
            <g key={`u-${idx}`}>
              <path
                d={d}
                fill="none"
                stroke={brushColor}
                strokeOpacity={0.1}
                strokeWidth={16}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={d}
                fill="none"
                stroke={brushColor}
                strokeWidth={8.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          ))}
          {activePath ? (
            <path
              d={activePath}
              fill="none"
              stroke={tokens.accent}
              strokeWidth={8.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : null}
          {activeStartDot && (
            <circle
              cx={activeStartDot.x}
              cy={activeStartDot.y}
              r={4.2}
              fill={tokens.accent}
            />
          )}
        </svg>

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
      </Pressable>

      <View className="w-full flex-row gap-2.5">
        <Pressable
          disabled={strokes.length === 0 || isCompleted}
          onPress={() => {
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
            clearTimer();
            strokesRef.current = [];
            activeStrokeRef.current = [];
            completedRef.current = false;
            setStrokes([]);
            setActiveStroke([]);
            setIsCompleted(false);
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
              clearTimer();
              onNext();
            }}
            style={{
              flex: 1,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 5,
              borderRadius: 14,
              backgroundColor: tokens.primaryTint,
              paddingVertical: 10,
            }}
          >
            <Text
              className="font-sans-bold text-xs"
              style={{ color: tokens.primary }}
            >
              Chữ tiếp
            </Text>
            <ArrowRight size={14} color={tokens.primary} />
          </Pressable>
        )}
      </View>
    </View>
  );
}
