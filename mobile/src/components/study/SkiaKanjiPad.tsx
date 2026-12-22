import {
  Canvas,
  Circle,
  DashPathEffect,
  Group,
  Line,
  Path,
  vec,
} from '@shopify/react-native-skia';
import { Eye, EyeOff, Play, RotateCcw, Trash2 } from 'lucide-react-native';
import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { Text } from '@/src/components/ui';
import { hapticLight, hapticSelection } from '@/src/lib/haptics';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';

interface StrokePoint {
  x: number;
  y: number;
}

const CANVAS_SIZE = 276;
const KANJIVG_VIEWBOX = 109;

function extractSvgStartPoint(svgPath: string): StrokePoint | null {
  const match = /[Mm]\s*(-?\d+(?:\.\d+)?)[,\s]+(-?\d+(?:\.\d+)?)/.exec(svgPath);
  if (!match) return null;
  const x = (Number.parseFloat(match[1]) * CANVAS_SIZE) / KANJIVG_VIEWBOX;
  const y = (Number.parseFloat(match[2]) * CANVAS_SIZE) / KANJIVG_VIEWBOX;
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
  return {
    x: Math.max(12, Math.min(CANVAS_SIZE - 12, x)),
    y: Math.max(12, Math.min(CANVAS_SIZE - 12, y)),
  };
}

function pointsToSvgPath(points: StrokePoint[]): string {
  if (points.length === 0) return '';
  if (points.length === 1) {
    return `M ${points[0].x} ${points[0].y} L ${points[0].x + 0.5} ${points[0].y + 0.5}`;
  }
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 1; i < points.length - 1; i += 1) {
    const midX = (points[i].x + points[i + 1].x) / 2;
    const midY = (points[i].y + points[i + 1].y) / 2;
    d += ` Q ${points[i].x.toFixed(1)} ${points[i].y.toFixed(1)} ${midX.toFixed(1)} ${midY.toFixed(1)}`;
  }
  const last = points[points.length - 1];
  d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  return d;
}

export function SkiaKanjiPad({
  character,
  strokesSvg,
}: {
  character: string;
  strokesSvg?: string[] | null;
}) {
  const { tokens, isDark } = useHaruTheme();

  const [strokes, setStrokes] = useState<StrokePoint[][]>([]);
  const [activeStroke, setActiveStroke] = useState<StrokePoint[]>([]);
  const [showGuide, setShowGuide] = useState(true);
  const [demoStep, setDemoStep] = useState<number | null>(null);

  const guidePaths = useMemo(
    () => (Array.isArray(strokesSvg) ? strokesSvg.filter(Boolean) : []),
    [strokesSvg],
  );

  useEffect(() => {
    setStrokes([]);
    setActiveStroke([]);
    setDemoStep(null);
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

  const kanjiVgScale = CANVAS_SIZE / KANJIVG_VIEWBOX;

  const panGesture = Gesture.Pan()
    .runOnJS(true)
    .minDistance(0)
    .onStart((e) => {
      const clampedX = Math.max(0, Math.min(CANVAS_SIZE, e.x));
      const clampedY = Math.max(0, Math.min(CANVAS_SIZE, e.y));
      setActiveStroke([{ x: clampedX, y: clampedY }]);
    })
    .onUpdate((e) => {
      const clampedX = Math.max(0, Math.min(CANVAS_SIZE, e.x));
      const clampedY = Math.max(0, Math.min(CANVAS_SIZE, e.y));
      setActiveStroke((prev) => [...prev, { x: clampedX, y: clampedY }]);
    })
    .onEnd(() => {
      setActiveStroke((curr) => {
        if (curr.length > 0) {
          setStrokes((prev) => [...prev, curr]);
        }
        return [];
      });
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
    showGuide && guidePaths[targetStrokeIdx]
      ? extractSvgStartPoint(guidePaths[targetStrokeIdx])
      : null;

  const gridLineColor = isDark ? '#3B3F46' : '#D5CDC0';
  const paperBg = isDark ? '#14171A' : '#FFFFFF';
  const brushColor = isDark ? '#F4EFE6' : '#1C1917';

  return (
    <View className="items-center gap-3.5">
      {/* Header Control Bar */}
      <View className="w-full flex-row items-center justify-between gap-2">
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
            style={{ color: tokens.textSecondary }}
          >
            Nét {strokes.length}
            {guidePaths.length > 0 ? `/${guidePaths.length}` : ''}
          </Text>
        </View>

        <View className="flex-row items-center gap-2">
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
                paddingHorizontal: 12,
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
              paddingHorizontal: 12,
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

      {/* Square Japanese Writing Paper */}
      <View
        style={[
          {
            width: CANVAS_SIZE,
            height: CANVAS_SIZE,
            borderRadius: 18,
            borderWidth: 1.5,
            borderColor: gridLineColor,
            backgroundColor: paperBg,
            overflow: 'hidden',
            alignItems: 'center',
            justifyContent: 'center',
          },
          isDark ? {} : HARU_CARD_SHADOW,
        ]}
      >
        {showGuide && guidePaths.length === 0 && (
          <Text
            className="font-jp-bold text-[168px]"
            style={{ color: tokens.textPrimary, opacity: 0.08 }}
            selectable={false}
          >
            {character}
          </Text>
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

      {/* Bottom Actions: Hoàn tác & Viết lại */}
      <View className="w-full flex-row gap-3">
        <Pressable
          disabled={strokes.length === 0}
          onPress={() => {
            hapticLight();
            setStrokes((prev) => prev.slice(0, -1));
          }}
          style={{
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            borderRadius: 14,
            borderWidth: 1,
            borderColor: tokens.border,
            backgroundColor: tokens.card,
            paddingVertical: 10,
            opacity: strokes.length === 0 ? 0.45 : 1,
          }}
        >
          <RotateCcw size={16} color={tokens.textPrimary} />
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
            setStrokes([]);
            setActiveStroke([]);
          }}
          style={{
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            borderRadius: 14,
            borderWidth: 1,
            borderColor: tokens.border,
            backgroundColor: tokens.card,
            paddingVertical: 10,
            opacity:
              strokes.length === 0 && activeStroke.length === 0 ? 0.45 : 1,
          }}
        >
          <Trash2 size={16} color={tokens.textPrimary} />
          <Text
            className="font-sans-semibold text-xs"
            style={{ color: tokens.textPrimary }}
          >
            Viết lại
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
