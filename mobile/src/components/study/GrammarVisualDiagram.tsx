import React, { useMemo } from 'react';
import { View } from 'react-native';
import Svg, {
  Circle,
  Line,
  Path,
  Polygon,
  Rect,
  Text as SvgText,
} from 'react-native-svg';
import { Text } from '@/src/components/ui';
import { useHaruTheme } from '@/src/theme/tokens';

type DiagramKind =
  | 'tense'
  | 'direction'
  | 'contrast'
  | 'condition'
  | 'comparison'
  | 'formula';

function classifyDiagramKind(pattern: string, meaningVi: string): DiagramKind {
  const hay = `${pattern} ${meaningVi}`;
  if (/(ました|ている|ていた|てある|たい|ない|たばかり|ところ)/.test(hay)) {
    return 'tense';
  }
  if (/(へ|から|まで|にいき|にき|にかえ|を通|場所)/.test(hay)) {
    return 'direction';
  }
  if (/(たら|ば|と|なら|ても|のに|tuy nhiên|nếu)/i.test(hay)) {
    return 'condition';
  }
  if (/(より|のほうが|いちばん|一番|ほど|hơn|nhất)/i.test(hay)) {
    return 'comparison';
  }
  if (/(は.*が|けど|ながら|vừa.*vừa|nhưng|khác với)/i.test(hay)) {
    return 'contrast';
  }
  return 'formula';
}

/**
 * Clean vector visual diagram helping learners grasp Japanese grammar patterns intuitively.
 */
export function GrammarVisualDiagram({
  pattern,
  structure,
  meaningVi,
}: {
  pattern: string;
  structure?: string | null;
  meaningVi: string;
}) {
  const { tokens, isDark } = useHaruTheme();
  const kind = useMemo(
    () => classifyDiagramKind(pattern, meaningVi),
    [pattern, meaningVi],
  );

  const bg = isDark ? '#17231E' : '#F3F8F5';
  const cardFill = isDark ? '#1E2A24' : '#FFFFFF';
  const strokeMain = tokens.primary;
  const strokeAccent = tokens.accent;
  const strokeGold = tokens.gold;

  const chips = useMemo(() => {
    const src = (structure || pattern)
      .split(/[+＋・/]/)
      .map((s) => s.trim())
      .filter(Boolean);
    return src.slice(0, 4);
  }, [pattern, structure]);

  const subtitle =
    kind === 'tense'
      ? 'Sơ đồ trục thời gian & trạng thái hành động'
      : kind === 'direction'
        ? 'Sơ đồ hướng dịch chuyển / mốc thời gian'
        : kind === 'condition'
          ? 'Sơ đồ điều kiện ➔ Hệ quả tự nhiên'
          : kind === 'comparison'
            ? 'Sơ đồ so sánh mức độ'
            : kind === 'contrast'
              ? 'Sơ đồ đối chiếu hai vế câu'
              : 'Sơ đồ khối ghép câu trực quan';

  return (
    <View
      style={{
        borderRadius: 14,
        backgroundColor: bg,
        borderWidth: 1,
        borderColor: isDark ? '#274337' : '#D9EAE1',
        padding: 11,
        gap: 6,
      }}
    >
      <Text
        className="font-sans-bold text-[10px] uppercase tracking-wider"
        style={{ color: tokens.primary }}
      >
        {subtitle}
      </Text>

      <Svg width="100%" height={74} viewBox="0 0 320 74">
        {kind === 'tense' && (
          <>
            <Line x1={26} y1={34} x2={294} y2={34} stroke={strokeMain} strokeWidth={3} strokeLinecap="round" />
            <Polygon points="292,28 304,34 292,40" fill={strokeMain} />
            <Circle cx={58} cy={34} r={7} fill={cardFill} stroke={strokeGold} strokeWidth={2.5} />
            <Circle cx={160} cy={34} r={8.5} fill={strokeAccent} />
            <Circle cx={260} cy={34} r={7} fill={cardFill} stroke={strokeMain} strokeWidth={2.5} />
            <SvgText x={58} y={60} fontSize={10} fontWeight="bold" fill={tokens.textSecondary} textAnchor="middle">
              Quá khứ (た)
            </SvgText>
            <SvgText x={160} y={60} fontSize={10} fontWeight="bold" fill={strokeAccent} textAnchor="middle">
              Trọng tâm mẫu câu
            </SvgText>
            <SvgText x={260} y={60} fontSize={10} fontWeight="bold" fill={tokens.textSecondary} textAnchor="middle">
              Dự định / Tiếp
            </SvgText>
          </>
        )}

        {kind === 'direction' && (
          <>
            <Rect x={14} y={18} width={78} height={36} rx={10} fill={cardFill} stroke={strokeGold} strokeWidth={1.6} />
            <SvgText x={53} y={40} fontSize={11} fontWeight="bold" fill={tokens.textPrimary} textAnchor="middle">
              Điểm đầu
            </SvgText>
            <Path d="M 98 36 Q 160 12 220 36" stroke={strokeAccent} strokeWidth={2.6} strokeDasharray="5 4" fill="none" />
            <Polygon points="214,31 225,36 214,41" fill={strokeAccent} />
            <Rect x={228} y={18} width={78} height={36} rx={10} fill={strokeMain} />
            <SvgText x={267} y={40} fontSize={11} fontWeight="bold" fill="#FFFFFF" textAnchor="middle">
              Đích / Nơi
            </SvgText>
            <SvgText x={160} y={63} fontSize={10} fontWeight="bold" fill={strokeAccent} textAnchor="middle">
              {pattern.slice(0, 26)}
            </SvgText>
          </>
        )}

        {kind === 'condition' && (
          <>
            <Rect x={12} y={16} width={118} height={40} rx={12} fill={cardFill} stroke={strokeGold} strokeWidth={1.8} />
            <SvgText x={71} y={34} fontSize={10} fontWeight="bold" fill={strokeGold} textAnchor="middle">
              ĐIỀU KIỆN (A)
            </SvgText>
            <SvgText x={71} y={48} fontSize={10} fill={tokens.textPrimary} textAnchor="middle">
              Giả định / Nếu
            </SvgText>
            <Line x1={134} y1={36} x2={176} y2={36} stroke={strokeMain} strokeWidth={3} />
            <Polygon points="172,30 184,36 172,42" fill={strokeMain} />
            <Rect x={188} y={16} width={120} height={40} rx={12} fill={strokeMain} />
            <SvgText x={248} y={34} fontSize={10} fontWeight="bold" fill="#FFE8B8" textAnchor="middle">
              KẾT QUẢ (B)
            </SvgText>
            <SvgText x={248} y={48} fontSize={10} fill="#FFFFFF" textAnchor="middle">
              Kết quả / Hành động
            </SvgText>
          </>
        )}

        {kind === 'comparison' && (
          <>
            <Rect x={24} y={34} width={76} height={24} rx={6} fill={cardFill} stroke={tokens.border} strokeWidth={1.4} />
            <SvgText x={62} y={50} fontSize={10} fontWeight="bold" fill={tokens.textSecondary} textAnchor="middle">
              Mức A
            </SvgText>
            <Rect x={122} y={16} width={76} height={42} rx={8} fill={strokeGold} />
            <SvgText x={160} y={40} fontSize={11} fontWeight="bold" fill="#FFFFFF" textAnchor="middle">
              Hơn (より)
            </SvgText>
            <Rect x={220} y={6} width={76} height={52} rx={8} fill={strokeAccent} />
            <SvgText x={258} y={36} fontSize={11} fontWeight="bold" fill="#FFFFFF" textAnchor="middle">
              一番 (Top)
            </SvgText>
          </>
        )}

        {kind === 'contrast' && (
          <>
            <Rect x={14} y={16} width={122} height={40} rx={12} fill={cardFill} stroke={strokeMain} strokeWidth={1.8} />
            <SvgText x={75} y={40} fontSize={11} fontWeight="bold" fill={strokeMain} textAnchor="middle">
              Vế 1 (Ngữ cảnh)
            </SvgText>
            <Circle cx={160} cy={36} r={14} fill={strokeAccent} />
            <SvgText x={160} y={40} fontSize={11} fontWeight="bold" fill="#FFFFFF" textAnchor="middle">
              ⇄
            </SvgText>
            <Rect x={184} y={16} width={122} height={40} rx={12} fill={cardFill} stroke={strokeAccent} strokeWidth={1.8} />
            <SvgText x={245} y={40} fontSize={11} fontWeight="bold" fill={strokeAccent} textAnchor="middle">
              Vế 2 (Trọng tâm)
            </SvgText>
          </>
        )}

        {kind === 'formula' &&
          chips.map((c, idx) => {
            const count = Math.max(1, chips.length);
            const gap = 10;
            const totalW = 304;
            const boxW = Math.floor((totalW - gap * (count - 1)) / count);
            const x = 8 + idx * (boxW + gap);
            const isKey = idx === 1 || count === 1;
            return (
              <React.Fragment key={idx}>
                <Rect
                  x={x}
                  y={16}
                  width={boxW}
                  height={40}
                  rx={11}
                  fill={isKey ? strokeMain : cardFill}
                  stroke={isKey ? strokeMain : tokens.border}
                  strokeWidth={1.4}
                />
                <SvgText
                  x={x + boxW / 2}
                  y={40}
                  fontSize={10.5}
                  fontWeight="bold"
                  fill={isKey ? '#FFFFFF' : tokens.textPrimary}
                  textAnchor="middle"
                >
                  {c.length > 10 ? `${c.slice(0, 9)}…` : c}
                </SvgText>
                {idx < count - 1 && (
                  <SvgText
                    x={x + boxW + gap / 2}
                    y={40}
                    fontSize={12}
                    fontWeight="bold"
                    fill={strokeAccent}
                    textAnchor="middle"
                  >
                    +
                  </SvgText>
                )}
              </React.Fragment>
            );
          })}
      </Svg>
    </View>
  );
}

