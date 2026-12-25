import { router, useLocalSearchParams } from 'expo-router';
import {
  ArrowUpRight,
  BookOpen,
  Clock,
  Hash,
  Layers,
  Languages,
  Search,
  Volume2,
} from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HaruBackButton } from '@/src/components/study/HaruBackButton';
import { SpeakButton } from '@/src/components/study/SpeakButton';
import { Badge, Card, Input, Text } from '@/src/components/ui';
import {
  BASIC_NUMBERS,
  COUNTER_TABLES,
  DURATION_GROUPS,
  HIRAGANA_DAKUTEN_ROWS,
  HIRAGANA_SEION_ROWS,
  HIRAGANA_YOON_ROWS,
  HOURS_LIST,
  HUNDRED_THOUSAND_NUMBERS,
  KANA_RULES,
  KATAKANA_DAKUTEN_ROWS,
  KATAKANA_SEION_ROWS,
  KATAKANA_YOON_ROWS,
  MINUTES_LIST,
  MONTH_DAYS_LIST,
  MONTHS_OF_YEAR,
  ORDINAL_ITEMS,
  TIME_CATEGORIES,
  WEEKDAYS_LIST,
  type KanaRow,
} from '@/src/data/japanese-handbook';
import {
  MINNA_VERB_FORMS,
  type MinnaVerbGroup,
} from '@/src/data/minna-verb-forms';
import { speakJapaneseText } from '@/src/lib/audio';
import { ALL_JLPT_LEVELS, type JlptLevel } from '@/src/lib/curriculum-meta';
import { hapticLight, hapticSelection } from '@/src/lib/haptics';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';

type HandbookTab = 'kana' | 'numbers' | 'time' | 'counters' | 'verbs';

const HANDBOOK_TABS: {
  id: HandbookTab;
  label: string;
  icon: typeof BookOpen;
}[] = [
  { id: 'kana', label: 'Chữ cái', icon: Languages },
  { id: 'numbers', label: 'Số đếm', icon: Hash },
  { id: 'time', label: 'Thời gian', icon: Clock },
  { id: 'counters', label: 'Từ đếm', icon: Layers },
  { id: 'verbs', label: 'Chia thể', icon: BookOpen },
];

export default function HandbookScreen() {
  const { tokens, isDark } = useHaruTheme();
  const { tab } = useLocalSearchParams<{ tab?: string }>();
  const initialTab: HandbookTab =
    tab === 'numbers' ||
    tab === 'time' ||
    tab === 'counters' ||
    tab === 'verbs'
      ? tab
      : 'kana';

  const [activeTab, setActiveTab] = useState<HandbookTab>(initialTab);
  const [kanaScript, setKanaScript] = useState<'hiragana' | 'katakana'>(
    'hiragana',
  );
  const [counterQuery, setCounterQuery] = useState('');
  const [selectedCounterId, setSelectedCounterId] = useState<string>('ALL');
  const [verbQuery, setVerbQuery] = useState('');
  const [verbLevelFilter, setVerbLevelFilter] = useState<'ALL' | JlptLevel>(
    'ALL',
  );
  const [verbGroupFilter, setVerbGroupFilter] = useState<
    'ALL' | MinnaVerbGroup
  >('ALL');
  const [activeSpokenKey, setActiveSpokenKey] = useState<string | null>(null);

  const cardShadow = isDark ? {} : HARU_CARD_SHADOW;

  const playCell = (key: string, jpText: string) => {
    hapticLight();
    setActiveSpokenKey(key);
    void speakJapaneseText(jpText);
    setTimeout(() => {
      setActiveSpokenKey((curr) => (curr === key ? null : curr));
    }, 850);
  };

  const filteredCounters = useMemo(() => {
    const q = counterQuery.trim().toLowerCase();
    return COUNTER_TABLES.filter((c) => {
      if (selectedCounterId !== 'ALL' && c.id !== selectedCounterId) {
        return false;
      }
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.usedForVi.toLowerCase().includes(q) ||
        c.suffixKanji.toLowerCase().includes(q) ||
        c.suffixReading.toLowerCase().includes(q)
      );
    });
  }, [counterQuery, selectedCounterId]);

  const filteredVerbs = useMemo(() => {
    const q = verbQuery.trim().toLowerCase();
    return MINNA_VERB_FORMS.filter((v) => {
      if (verbLevelFilter !== 'ALL' && v.level !== verbLevelFilter) {
        return false;
      }
      if (verbGroupFilter !== 'ALL' && v.group !== verbGroupFilter) {
        return false;
      }
      if (!q) return true;
      return (
        v.level.toLowerCase().includes(q) ||
        v.kanjiMasu.toLowerCase().includes(q) ||
        v.masu.toLowerCase().includes(q) ||
        v.te.toLowerCase().includes(q) ||
        v.dict.toLowerCase().includes(q) ||
        v.nai.toLowerCase().includes(q) ||
        v.ta.toLowerCase().includes(q) ||
        v.meaningVi.toLowerCase().includes(q) ||
        `bài ${v.lesson}`.includes(q)
      );
    });
  }, [verbGroupFilter, verbLevelFilter, verbQuery]);

  const seionRows =
    kanaScript === 'hiragana' ? HIRAGANA_SEION_ROWS : KATAKANA_SEION_ROWS;
  const dakutenRows =
    kanaScript === 'hiragana' ? HIRAGANA_DAKUTEN_ROWS : KATAKANA_DAKUTEN_ROWS;
  const yoonRows =
    kanaScript === 'hiragana' ? HIRAGANA_YOON_ROWS : KATAKANA_YOON_ROWS;

  const renderKanaMatrix = (rows: KanaRow[], cols: number, prefix: string) => (
    <View className="gap-1.5">
      {rows.map((row, rIdx) => (
        <View
          key={`${prefix}-${row.rowLabel}-${rIdx}`}
          className="flex-row gap-1.5"
        >
          {row.cells.slice(0, cols).map((cell, cIdx) => {
            if (!cell) {
              return <View key={`empty-${rIdx}-${cIdx}`} className="flex-1" />;
            }
            const speakId = `${prefix}-${cell.kana}`;
            const active = activeSpokenKey === speakId;
            return (
              <Pressable
                key={`cell-${rIdx}-${cIdx}-${cell.kana}`}
                onPress={() => playCell(speakId, cell.kana)}
                style={{
                  flex: 1,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 12,
                  borderWidth: 1,
                  borderColor: active ? tokens.primary : tokens.border,
                  backgroundColor: active ? tokens.primaryTint : tokens.card,
                  paddingVertical: 9,
                  gap: 1,
                }}
              >
                <Text
                  className="font-jp-bold text-[19px]"
                  style={{ color: active ? tokens.primary : tokens.textPrimary }}
                >
                  {cell.kana}
                </Text>
                <Text
                  className="font-sans-medium text-[10px]"
                  style={{ color: tokens.textSecondary }}
                >
                  {cell.romaji}
                </Text>
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );

  return (
    <SafeAreaView
      edges={['top']}
      className="flex-1"
      style={{ backgroundColor: tokens.background }}
    >
      {/* Top Bar + 5 Section Tabs */}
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
              Sổ tay Nền tảng Tiếng Nhật
            </Text>
            <Text className="text-xs" style={{ color: tokens.textSecondary }}>
              Chữ cái · Số đếm · Thời gian · 17 Bộ đếm · Bảng Chia thể
            </Text>
          </View>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 7, paddingTop: 11 }}
        >
          {HANDBOOK_TABS.map((t) => {
            const active = t.id === activeTab;
            const Icon = t.icon;
            return (
              <Pressable
                key={t.id}
                onPress={() => {
                  hapticSelection();
                  setActiveTab(t.id);
                }}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 6,
                  borderRadius: 9999,
                  borderWidth: active ? 0 : 1,
                  borderColor: tokens.border,
                  backgroundColor: active ? tokens.primary : tokens.card,
                  paddingHorizontal: 13,
                  paddingVertical: 7.5,
                }}
              >
                <Icon
                  size={14}
                  color={active ? '#FFFFFF' : tokens.textSecondary}
                />
                <Text
                  className="font-sans-bold text-xs"
                  style={{ color: active ? '#FFFFFF' : tokens.textPrimary }}
                >
                  {t.label}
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
        {/* TAB 1: BẢNG CHỮ CÁI (HIRAGANA & KATAKANA) */}
        {activeTab === 'kana' && (
          <>
            <View
              style={{
                flexDirection: 'row',
                borderRadius: 14,
                backgroundColor: tokens.warmSand,
                padding: 4,
                gap: 4,
              }}
            >
              {(
                [
                  { id: 'hiragana', label: 'Hiragana (ひらがな)' },
                  { id: 'katakana', label: 'Katakana (カタカナ)' },
                ] as const
              ).map((s) => {
                const active = kanaScript === s.id;
                return (
                  <Pressable
                    key={s.id}
                    onPress={() => {
                      hapticSelection();
                      setKanaScript(s.id);
                    }}
                    style={[
                      {
                        flex: 1,
                        alignItems: 'center',
                        borderRadius: 11,
                        paddingVertical: 9,
                        backgroundColor: active ? tokens.card : 'transparent',
                      },
                      active ? cardShadow : undefined,
                    ]}
                  >
                    <Text
                      className="font-sans-bold text-xs"
                      style={{
                        color: active ? tokens.primary : tokens.textSecondary,
                      }}
                    >
                      {s.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Card className="gap-3 p-4">
              <View className="flex-row items-center justify-between">
                <Text variant="h3">46 Chữ cái cơ bản (Thanh âm)</Text>
                <Badge variant="matcha">
                  <Text>Chạm để nghe</Text>
                </Badge>
              </View>
              {renderKanaMatrix(seionRows, 5, `${kanaScript}-seion`)}
            </Card>

            <Card className="gap-3 p-4">
              <Text variant="h3">25 Âm đục (゛) &amp; Âm bán đục (゜)</Text>
              {renderKanaMatrix(dakutenRows, 5, `${kanaScript}-dakuten`)}
            </Card>

            <Card className="gap-3 p-4">
              <Text variant="h3">33 Âm ghép (Yoon 拗音)</Text>
              {renderKanaMatrix(yoonRows, 3, `${kanaScript}-yoon`)}
            </Card>

            <Card className="gap-3 p-4">
              <Text variant="h3">Quy tắc Âm ngắt &amp; Trường âm</Text>
              {KANA_RULES.map((rule) => (
                <View
                  key={rule.title}
                  className="gap-2 rounded-2xl p-3"
                  style={{ backgroundColor: tokens.exampleBg }}
                >
                  <Text
                    className="font-sans-bold text-xs"
                    style={{ color: tokens.primary }}
                  >
                    {rule.title}
                  </Text>
                  <Text
                    className="text-xs leading-relaxed"
                    style={{ color: tokens.textSecondary }}
                  >
                    {rule.desc}
                  </Text>
                  <View className="flex-row flex-wrap gap-2">
                    {rule.examples.map((ex) => (
                      <Pressable
                        key={ex.jp}
                        onPress={() => playCell(`rule-${ex.jp}`, ex.jp)}
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          gap: 5,
                          borderRadius: 10,
                          borderWidth: 1,
                          borderColor: tokens.border,
                          backgroundColor: tokens.card,
                          paddingHorizontal: 9,
                          paddingVertical: 5,
                        }}
                      >
                        <Volume2 size={12} color={tokens.primary} />
                        <Text className="font-jp-bold text-xs">
                          {ex.jp} ({ex.vi})
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                </View>
              ))}
            </Card>
          </>
        )}

        {/* TAB 2: SỐ ĐẾM & SỐ THỨ TỰ */}
        {activeTab === 'numbers' && (
          <>
            <Card className="gap-3 p-4">
              <View className="flex-row items-center justify-between">
                <Text variant="h3">Số đếm cơ bản (0 → 99)</Text>
                <Badge variant="matcha">
                  <Text>Chạm nghe</Text>
                </Badge>
              </View>
              <View className="flex-row flex-wrap justify-between gap-y-2">
                {BASIC_NUMBERS.map((n) => (
                  <Pressable
                    key={n.value}
                    onPress={() => playCell(`num-${n.value}`, n.reading.split('/')[0])}
                    style={{
                      width: '48.5%',
                      borderRadius: 13,
                      borderWidth: 1,
                      borderColor: n.irregular ? tokens.accent : tokens.border,
                      backgroundColor: n.irregular
                        ? tokens.accentTint
                        : tokens.exampleBg,
                      paddingHorizontal: 11,
                      paddingVertical: 9,
                      gap: 2,
                    }}
                  >
                    <View className="flex-row items-center justify-between">
                      <Text
                        className="font-sans-bold text-sm"
                        style={{ color: tokens.primary }}
                      >
                        {n.value} · {n.kanji}
                      </Text>
                      <Volume2 size={13} color={tokens.primary} />
                    </View>
                    <Text
                      className="font-jp-bold text-xs"
                      style={{
                        color: n.irregular ? tokens.accent : tokens.textPrimary,
                      }}
                    >
                      {n.reading}
                    </Text>
                    <Text
                      className="text-[10px]"
                      style={{ color: tokens.textSecondary }}
                    >
                      {n.romaji}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </Card>

            <Card className="gap-3 p-4">
              <View className="flex-row items-center justify-between">
                <Text variant="h3">Hàng Trăm · Nghìn · Vạn · Ức</Text>
                <Badge variant="hanko">
                  <Text>Đỏ = Biến âm</Text>
                </Badge>
              </View>
              <View className="flex-row flex-wrap justify-between gap-y-2">
                {HUNDRED_THOUSAND_NUMBERS.map((n) => (
                  <Pressable
                    key={n.value}
                    onPress={() => playCell(`num2-${n.value}`, n.reading)}
                    style={{
                      width: '48.5%',
                      borderRadius: 13,
                      borderWidth: 1,
                      borderColor: n.irregular ? tokens.accent : tokens.border,
                      backgroundColor: n.irregular
                        ? tokens.accentTint
                        : tokens.card,
                      paddingHorizontal: 11,
                      paddingVertical: 9,
                      gap: 2,
                    }}
                  >
                    <View className="flex-row items-center justify-between">
                      <Text
                        className="font-sans-bold text-xs"
                        style={{ color: tokens.primary }}
                      >
                        {n.value} · {n.kanji}
                      </Text>
                      <Volume2 size={12} color={tokens.primary} />
                    </View>
                    <Text
                      className="font-jp-bold text-xs"
                      style={{
                        color: n.irregular ? tokens.accent : tokens.textPrimary,
                      }}
                    >
                      {n.reading}
                    </Text>
                    {n.noteVi ? (
                      <Text
                        className="text-[10px]"
                        style={{ color: tokens.accent }}
                      >
                        {n.noteVi}
                      </Text>
                    ) : (
                      <Text
                        className="text-[10px]"
                        style={{ color: tokens.textSecondary }}
                      >
                        {n.romaji}
                      </Text>
                    )}
                  </Pressable>
                ))}
              </View>
            </Card>

            <Card className="gap-3 p-4">
              <Text variant="h3">Số thứ tự (第〜 · 〜番 · 〜番目)</Text>
              <View className="gap-2">
                {ORDINAL_ITEMS.map((item) => (
                  <Pressable
                    key={item.jp}
                    onPress={() => playCell(`ord-${item.jp}`, item.reading)}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      borderRadius: 12,
                      backgroundColor: tokens.exampleBg,
                      paddingHorizontal: 12,
                      paddingVertical: 9,
                    }}
                  >
                    <View className="flex-1 pr-2">
                      <Text className="font-jp-bold text-sm">
                        {item.jp} ·{' '}
                        <Text style={{ color: tokens.primary }}>
                          {item.reading}
                        </Text>
                      </Text>
                      <Text
                        className="text-xs"
                        style={{ color: tokens.textSecondary }}
                      >
                        {item.vi}
                      </Text>
                    </View>
                    <SpeakButton text={item.reading} compact size="sm" />
                  </Pressable>
                ))}
              </View>
            </Card>
          </>
        )}

        {/* TAB 3: THỜI GIAN · GIỜ PHÚT · THỨ NGÀY · KHOẢNG THỜI GIAN */}
        {activeTab === 'time' && (
          <>
            {TIME_CATEGORIES.map((cat) => (
              <Card key={cat.title} className="gap-3 p-4">
                <Text variant="h3">{cat.title}</Text>
                <View className="flex-row flex-wrap justify-between gap-y-2">
                  {cat.items.map((item, itemIdx) => (
                    <Pressable
                      key={`${cat.title}-${item.jp}-${itemIdx}`}
                      onPress={() =>
                        playCell(`t-${item.jp}`, item.reading.split('/')[0])
                      }
                      style={{
                        width: '48.5%',
                        borderRadius: 13,
                        borderWidth: 1,
                        borderColor: tokens.border,
                        backgroundColor: tokens.exampleBg,
                        paddingHorizontal: 11,
                        paddingVertical: 9,
                        gap: 2,
                      }}
                    >
                      <View className="flex-row items-center justify-between gap-1">
                        <Text
                          numberOfLines={1}
                          className="flex-1 font-jp-bold text-sm"
                          style={{ color: tokens.textPrimary }}
                        >
                          {item.jp}
                        </Text>
                        <Volume2 size={12} color={tokens.primary} />
                      </View>
                      <Text
                        className="font-jp-bold text-xs"
                        style={{ color: tokens.primary }}
                      >
                        {item.reading}
                      </Text>
                      <Text
                        className="text-[11px]"
                        style={{ color: tokens.textSecondary }}
                      >
                        {item.vi}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </Card>
            ))}

            {/* 12 Tháng */}
            <Card className="gap-3 p-4">
              <View className="flex-row items-center justify-between">
                <Text variant="h3">12 Tháng trong năm (〜月 がつ)</Text>
                <Badge variant="hanko">
                  <Text>4 · 7 · 9 đặc biệt</Text>
                </Badge>
              </View>
              <View className="flex-row flex-wrap justify-between gap-y-2">
                {MONTHS_OF_YEAR.map((m, mIdx) => (
                  <Pressable
                    key={`${m.value}-${mIdx}`}
                    onPress={() => playCell(`mo-${m.value}`, m.reading)}
                    style={{
                      width: '31.8%',
                      borderRadius: 12,
                      borderWidth: 1,
                      borderColor: m.irregular ? tokens.accent : tokens.border,
                      backgroundColor: m.irregular
                        ? tokens.accentTint
                        : tokens.card,
                      padding: 9,
                      gap: 1,
                    }}
                  >
                    <Text
                      className="font-sans-bold text-[11px]"
                      style={{ color: tokens.primary }}
                    >
                      {m.value}
                    </Text>
                    <Text
                      className="font-jp-bold text-xs"
                      style={{
                        color: m.irregular ? tokens.accent : tokens.textPrimary,
                      }}
                    >
                      {m.reading}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </Card>

            {/* Nói Giờ */}
            <Card className="gap-3 p-4">
              <View className="flex-row items-center justify-between">
                <Text variant="h3">Cách nói Giờ (〜時 じ)</Text>
                <Badge variant="hanko">
                  <Text>4 · 7 · 9 đặc biệt</Text>
                </Badge>
              </View>
              <View className="flex-row flex-wrap justify-between gap-y-2">
                {HOURS_LIST.map((h, hIdx) => (
                  <Pressable
                    key={`${h.value}-${hIdx}`}
                    onPress={() =>
                      playCell(`hr-${h.value}`, h.reading.replace(/〜/g, ''))
                    }
                    style={{
                      width: '31.8%',
                      borderRadius: 12,
                      borderWidth: 1,
                      borderColor: h.irregular ? tokens.accent : tokens.border,
                      backgroundColor: h.irregular
                        ? tokens.accentTint
                        : tokens.exampleBg,
                      padding: 9,
                      gap: 2,
                    }}
                  >
                    <Text
                      className="font-sans-bold text-[11px]"
                      style={{ color: tokens.primary }}
                    >
                      {h.value}
                    </Text>
                    <Text
                      className="font-jp-bold text-xs"
                      style={{
                        color: h.irregular ? tokens.accent : tokens.textPrimary,
                      }}
                    >
                      {h.reading}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </Card>

            {/* Nói Phút */}
            <Card className="gap-3 p-4">
              <View className="flex-row items-center justify-between">
                <Text variant="h3">Cách nói Phút (〜分 ふん / ぷん)</Text>
                <Badge variant="hanko">
                  <Text>1·3·4·6·8·10 biến âm</Text>
                </Badge>
              </View>
              <View className="flex-row flex-wrap justify-between gap-y-2">
                {MINUTES_LIST.map((m, minIdx) => (
                  <Pressable
                    key={`${m.value}-${minIdx}`}
                    onPress={() =>
                      playCell(`min-${m.value}`, m.reading.split('/')[0])
                    }
                    style={{
                      width: '48.5%',
                      borderRadius: 12,
                      borderWidth: 1,
                      borderColor: m.irregular ? tokens.accent : tokens.border,
                      backgroundColor: m.irregular
                        ? tokens.accentTint
                        : tokens.card,
                      paddingHorizontal: 11,
                      paddingVertical: 9,
                    }}
                  >
                    <Text
                      className="font-sans-bold text-xs"
                      style={{ color: tokens.primary }}
                    >
                      {m.value} ({m.kanji})
                    </Text>
                    <Text
                      className="font-jp-bold text-xs"
                      style={{
                        color: m.irregular ? tokens.accent : tokens.textPrimary,
                      }}
                    >
                      {m.reading}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </Card>

            {/* Thứ trong tuần */}
            <Card className="gap-3 p-4">
              <Text variant="h3">Thứ trong tuần (〜曜日 ようび)</Text>
              <View className="flex-row flex-wrap justify-between gap-y-2">
                {WEEKDAYS_LIST.map((w, wIdx) => (
                  <Pressable
                    key={`${w.jp}-${wIdx}`}
                    onPress={() => playCell(`wd-${w.jp}`, w.reading)}
                    style={{
                      width: '48.5%',
                      borderRadius: 12,
                      borderWidth: 1,
                      borderColor: tokens.border,
                      backgroundColor: tokens.exampleBg,
                      paddingHorizontal: 11,
                      paddingVertical: 9,
                    }}
                  >
                    <Text
                      className="font-jp-bold text-sm"
                      style={{ color: tokens.textPrimary }}
                    >
                      {w.jp} · {w.vi}
                    </Text>
                    <Text
                      className="font-jp text-xs"
                      style={{ color: tokens.primary }}
                    >
                      {w.reading}
                      {w.hint ? ` (${w.hint})` : ''}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </Card>

            {/* Ngày trong tháng */}
            <Card className="gap-3 p-4">
              <View className="flex-row items-center justify-between">
                <Text variant="h3">Ngày trong tháng (1日 → 31日)</Text>
                <Badge variant="hanko">
                  <Text>Mùng 1–10, 14, 20, 24</Text>
                </Badge>
              </View>
              <View className="flex-row flex-wrap justify-between gap-y-2">
                {MONTH_DAYS_LIST.map((d, dIdx) => (
                  <Pressable
                    key={`${d.value}-${dIdx}`}
                    onPress={() => playCell(`md-${d.value}`, d.reading)}
                    style={{
                      width: '48.5%',
                      borderRadius: 12,
                      borderWidth: 1,
                      borderColor: d.irregular ? tokens.accent : tokens.border,
                      backgroundColor: d.irregular
                        ? tokens.accentTint
                        : tokens.card,
                      paddingHorizontal: 11,
                      paddingVertical: 8.5,
                    }}
                  >
                    <Text
                      className="font-sans-bold text-xs"
                      style={{ color: tokens.primary }}
                    >
                      {d.value} · {d.kanji}
                    </Text>
                    <Text
                      className="font-jp-bold text-xs"
                      style={{
                        color: d.irregular ? tokens.accent : tokens.textPrimary,
                      }}
                    >
                      {d.reading}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </Card>

            {/* Khoảng thời gian: Tiếng · Phút · Ngày · Tuần · Tháng · Năm */}
            {DURATION_GROUPS.map((grp) => (
              <Card key={grp.title} className="gap-2.5 p-4">
                <View>
                  <Text variant="h3">{grp.title}</Text>
                  <Text
                    className="text-xs"
                    style={{ color: tokens.textSecondary }}
                  >
                    Đuôi: {grp.suffix} · Hỏi: {grp.question}
                  </Text>
                </View>
                <View className="flex-row flex-wrap justify-between gap-y-2">
                  {grp.items.map((item) => (
                    <Pressable
                      key={`${grp.title}-${item.value}`}
                      onPress={() =>
                        playCell(
                          `dur-${grp.title}-${item.value}`,
                          item.reading.split('/')[0],
                        )
                      }
                      style={{
                        width: '48.5%',
                        borderRadius: 12,
                        borderWidth: 1,
                        borderColor: item.irregular
                          ? tokens.accent
                          : tokens.border,
                        backgroundColor: item.irregular
                          ? tokens.accentTint
                          : tokens.exampleBg,
                        paddingHorizontal: 10,
                        paddingVertical: 8,
                      }}
                    >
                      <Text
                        className="font-sans-bold text-xs"
                        style={{ color: tokens.primary }}
                      >
                        {item.value} ({item.kanji})
                      </Text>
                      <Text
                        className="font-jp-bold text-xs"
                        style={{
                          color: item.irregular
                            ? tokens.accent
                            : tokens.textPrimary,
                        }}
                      >
                        {item.reading}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </Card>
            ))}
          </>
        )}

        {/* TAB 4: 17 BỘ TỪ ĐẾM / LƯỢNG TỪ */}
        {activeTab === 'counters' && (
          <>
            <Card className="gap-3 p-4">
              <View className="flex-row items-center gap-2">
                <Search size={16} color={tokens.textSecondary} />
                <Input
                  value={counterQuery}
                  onChangeText={setCounterQuery}
                  placeholder="Tìm từ đếm (người, mỏng, máy móc, tuổi, tầng, côn trùng...)"
                  className="flex-1"
                />
              </View>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 6 }}
              >
                <Pressable
                  onPress={() => {
                    hapticSelection();
                    setSelectedCounterId('ALL');
                  }}
                  style={{
                    borderRadius: 9999,
                    backgroundColor:
                      selectedCounterId === 'ALL'
                        ? tokens.primary
                        : tokens.warmSand,
                    paddingHorizontal: 12,
                    paddingVertical: 6,
                  }}
                >
                  <Text
                    className="font-sans-bold text-xs"
                    style={{
                      color:
                        selectedCounterId === 'ALL'
                          ? '#FFFFFF'
                          : tokens.textPrimary,
                    }}
                  >
                    Tất cả ({COUNTER_TABLES.length})
                  </Text>
                </Pressable>
                {COUNTER_TABLES.map((c) => {
                  const active = selectedCounterId === c.id;
                  return (
                    <Pressable
                      key={c.id}
                      onPress={() => {
                        hapticSelection();
                        setSelectedCounterId(c.id);
                      }}
                      style={{
                        borderRadius: 9999,
                        backgroundColor: active
                          ? tokens.primary
                          : tokens.warmSand,
                        paddingHorizontal: 12,
                        paddingVertical: 6,
                      }}
                    >
                      <Text
                        className="font-sans-bold text-xs"
                        style={{
                          color: active ? '#FFFFFF' : tokens.textPrimary,
                        }}
                      >
                        {c.title} ({c.suffixKanji})
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </Card>

            {filteredCounters.map((cat) => (
              <Card key={cat.id} className="gap-3 p-4">
                <View className="flex-row items-start justify-between gap-2">
                  <View className="flex-1 gap-0.5">
                    <View className="flex-row items-center gap-2">
                      <Text variant="h3">{cat.title}</Text>
                      <Badge variant="matcha">
                        <Text>{cat.suffixKanji}</Text>
                      </Badge>
                    </View>
                    <Text
                      className="text-xs"
                      style={{ color: tokens.textSecondary }}
                    >
                      Dùng cho: {cat.usedForVi}
                    </Text>
                    <Text
                      className="font-sans-bold text-[11px]"
                      style={{ color: tokens.primary }}
                    >
                      Từ hỏi: {cat.questionWord}
                    </Text>
                  </View>
                  <SpeakButton text={cat.exampleJp} compact size="sm" />
                </View>

                <View className="flex-row flex-wrap justify-between gap-y-2">
                  {cat.items.map((item) => (
                    <Pressable
                      key={`${cat.id}-${item.num}`}
                      onPress={() =>
                        playCell(
                          `cnt-${cat.id}-${item.num}`,
                          item.reading.split('/')[0],
                        )
                      }
                      style={{
                        width: '31.8%',
                        borderRadius: 12,
                        borderWidth: 1,
                        borderColor: item.irregular
                          ? tokens.accent
                          : tokens.border,
                        backgroundColor: item.irregular
                          ? tokens.accentTint
                          : tokens.exampleBg,
                        paddingHorizontal: 8,
                        paddingVertical: 8,
                        gap: 1,
                      }}
                    >
                      <Text
                        className="font-sans-bold text-[10px]"
                        style={{ color: tokens.textSecondary }}
                      >
                        {item.num} · {item.jp}
                      </Text>
                      <Text
                        className="font-jp-bold text-xs"
                        style={{
                          color: item.irregular
                            ? tokens.accent
                            : tokens.primary,
                        }}
                      >
                        {item.reading}
                      </Text>
                    </Pressable>
                  ))}
                </View>

                <View
                  style={{
                    borderLeftWidth: 3,
                    borderLeftColor: tokens.primary,
                    backgroundColor: tokens.exampleBg,
                    borderRadius: 12,
                    paddingHorizontal: 11,
                    paddingVertical: 8,
                    gap: 2,
                  }}
                >
                  <Text className="font-jp-bold text-xs">{cat.exampleJp}</Text>
                  <Text
                    className="text-[11px]"
                    style={{ color: tokens.textSecondary }}
                  >
                    {cat.exampleVi}
                  </Text>
                </View>
              </Card>
            ))}
          </>
        )}

        {/* TAB 5: BẢNG CHIA THỂ ĐỘNG TỪ MINNA NO NIHONGO (CHUẨN SÁCH GIÁO KHOA) */}
        {activeTab === 'verbs' && (
          <>
            <Card className="gap-2.5 p-4">
              <View className="flex-row items-center justify-between gap-2">
                <Text variant="h3">Quy tắc &amp; Bảng Thể N5 → N1</Text>
                <Pressable
                  onPress={() => {
                    hapticLight();
                    router.push('/conjugation');
                  }}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 4,
                    borderRadius: 9999,
                    backgroundColor: tokens.primaryTint,
                    paddingHorizontal: 11,
                    paddingVertical: 5,
                  }}
                >
                  <Text
                    className="font-sans-bold text-xs"
                    style={{ color: tokens.primary }}
                  >
                    Máy chia 14 thể
                  </Text>
                  <ArrowUpRight size={13} color={tokens.primary} />
                </Pressable>
              </View>
              <Text
                className="text-xs leading-relaxed"
                style={{ color: tokens.textSecondary }}
              >
                Chuẩn 5 cột (<Text className="font-sans-bold">ます · て · Nguyên dạng · ない · た</Text>) mở rộng đủ động từ cốt lõi <Text className="font-sans-bold">N5 → N1</Text>. Chạm để nghe.
              </Text>

              <Input
                value={verbQuery}
                onChangeText={setVerbQuery}
                placeholder="Tìm động từ (VD: 聞きます, N3, Bài 51, 徹底...)"
                autoCorrect={false}
              />

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 6 }}
              >
                {(['ALL', ...ALL_JLPT_LEVELS] as const).map((lvl) => {
                  const active = verbLevelFilter === lvl;
                  const count =
                    lvl === 'ALL'
                      ? MINNA_VERB_FORMS.length
                      : MINNA_VERB_FORMS.filter((v) => v.level === lvl).length;
                  return (
                    <Pressable
                      key={`lvl-${lvl}`}
                      onPress={() => {
                        hapticSelection();
                        setVerbLevelFilter(lvl);
                      }}
                      style={{
                        borderRadius: 9999,
                        backgroundColor: active
                          ? tokens.primary
                          : tokens.primaryTint,
                        paddingHorizontal: 11,
                        paddingVertical: 6,
                      }}
                    >
                      <Text
                        className="font-sans-bold text-[11px]"
                        style={{
                          color: active ? '#FFFFFF' : tokens.primary,
                        }}
                      >
                        {lvl === 'ALL'
                          ? `Mọi cấp (${count})`
                          : `${lvl} (${count})`}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>

              <View className="flex-row gap-1.5">
                {(
                  [
                    { id: 'ALL', label: `Tất cả (${filteredVerbs.length})` },
                    { id: 1, label: 'Nhóm I' },
                    { id: 2, label: 'Nhóm II' },
                    { id: 3, label: 'Nhóm III' },
                  ] as const
                ).map((g) => {
                  const active = verbGroupFilter === g.id;
                  return (
                    <Pressable
                      key={String(g.id)}
                      onPress={() => {
                        hapticSelection();
                        setVerbGroupFilter(g.id);
                      }}
                      style={{
                        flex: 1,
                        alignItems: 'center',
                        borderRadius: 9999,
                        backgroundColor: active
                          ? tokens.primary
                          : tokens.warmSand,
                        paddingVertical: 7,
                      }}
                    >
                      <Text
                        numberOfLines={1}
                        className="font-sans-bold text-[11px]"
                        style={{
                          color: active ? '#FFFFFF' : tokens.textPrimary,
                        }}
                      >
                        {g.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </Card>

            {filteredVerbs.map((v) => (
              <Card key={v.id} className="gap-2.5 p-4">
                <View className="flex-row items-center justify-between gap-2">
                  <View className="flex-row items-center gap-2 flex-1">
                    <Badge
                      variant={
                        v.group === 1
                          ? 'matcha'
                          : v.group === 2
                            ? 'gold'
                            : 'hanko'
                      }
                    >
                      <Text>
                        {v.level} · Nhóm {v.group === 1 ? 'I' : v.group === 2 ? 'II' : 'III'} · Bài {v.lesson}
                      </Text>
                    </Badge>
                    <Text
                      numberOfLines={1}
                      className="flex-1 font-jp-bold text-base"
                      style={{ color: tokens.textPrimary }}
                    >
                      {v.kanjiMasu}
                    </Text>
                  </View>

                  <Pressable
                    onPress={() => {
                      hapticLight();
                      router.push({
                        pathname: '/conjugation',
                        params: { word: v.dict },
                      });
                    }}
                    style={{
                      borderRadius: 9999,
                      backgroundColor: tokens.warmSand,
                      paddingHorizontal: 9,
                      paddingVertical: 4,
                    }}
                  >
                    <Text
                      className="font-sans-bold text-[11px]"
                      style={{ color: tokens.primary }}
                    >
                      14 thể →
                    </Text>
                  </Pressable>
                </View>

                <Text
                  className="font-sans-semibold text-xs"
                  style={{ color: tokens.textSecondary }}
                >
                  Nghĩa: {v.meaningVi}
                </Text>

                {/* 5 Verb Form Pills matching the Minna Textbook Columns */}
                <View className="flex-row flex-wrap justify-between gap-y-2">
                  {(
                    [
                      { label: 'Thể ます', text: v.masu },
                      { label: 'Thể て', text: v.te },
                      { label: 'Nguyên dạng', text: v.dict },
                      { label: 'Thể ない', text: v.nai },
                      { label: 'Thể た', text: v.ta },
                    ] as const
                  ).map((form) => {
                    const keyId = `${v.id}-${form.label}`;
                    const lit = activeSpokenKey === keyId;
                    return (
                      <Pressable
                        key={form.label}
                        onPress={() => playCell(keyId, form.text)}
                        style={{
                          width: form.label === 'Nguyên dạng' ? '48.5%' : '48.5%',
                          borderRadius: 11,
                          borderWidth: 1,
                          borderColor: lit ? tokens.primary : tokens.border,
                          backgroundColor: lit
                            ? tokens.primaryTint
                            : tokens.exampleBg,
                          paddingHorizontal: 10,
                          paddingVertical: 7,
                        }}
                      >
                        <View className="flex-row items-center justify-between">
                          <Text
                            className="font-sans-bold text-[10px]"
                            style={{ color: tokens.textSecondary }}
                          >
                            {form.label}
                          </Text>
                          <Volume2 size={11} color={tokens.primary} />
                        </View>
                        <Text
                          className="font-jp-bold text-xs"
                          style={{ color: tokens.primary }}
                        >
                          {form.text}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </Card>
            ))}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

