import { useQuery } from '@tanstack/react-query';
import { router, usePathname } from 'expo-router';
import { BookMarked, History, Languages, Trash2, X } from 'lucide-react-native';
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  KeyboardAvoidingView,
  Modal,
  PanResponder,
  Platform,
  Pressable,
  ScrollView,
  useWindowDimensions,
  View,
} from 'react-native';
import { haruApi } from '@/src/api/haru-api';
import { SpeakButton } from '@/src/components/study/SpeakButton';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Text,
} from '@/src/components/ui';
import { hapticLight, hapticSelection } from '@/src/lib/haptics';
import {
  clearSearchHistory,
  loadSearchHistory,
  pushSearchHistory,
  type SearchHistoryItem,
} from '@/src/lib/search-history';
import { useAuthStore } from '@/src/stores/auth-store';
import { useDictionaryStore } from '@/src/stores/dictionary-store';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';

/**
 * Global Dictionary & Quick Translator rendered via native Modal so it floats reliably
 * above EVERY screen in the Expo Router stack (Home, Lessons, Video, Handbook, AI Tutor...).
 */
export function GlobalDictionaryOverlay() {
  const { tokens, isDark } = useHaruTheme();
  const pathname = usePathname();
  const { width, height } = useWindowDimensions();
  const user = useAuthStore((s) => s.user);
  const historyScope = user?.id ?? 'guest';

  const isOpen = useDictionaryStore((s) => s.isOpen);
  const pendingQuery = useDictionaryStore((s) => s.pendingQuery);
  const requestTick = useDictionaryStore((s) => s.requestTick);
  const openDict = useDictionaryStore((s) => s.open);
  const closeDict = useDictionaryStore((s) => s.close);

  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>([]);

  // Draggable floating pill offset from default bottom-right
  const pan = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const dragMovedRef = useRef(false);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponder: (_evt, g) =>
        Math.abs(g.dx) > 6 || Math.abs(g.dy) > 6,
      onPanResponderGrant: () => {
        dragMovedRef.current = false;
        pan.extractOffset();
      },
      onPanResponderMove: (_evt, g) => {
        if (Math.abs(g.dx) > 6 || Math.abs(g.dy) > 6) {
          dragMovedRef.current = true;
        }
        Animated.event([null, { dx: pan.x, dy: pan.y }], {
          useNativeDriver: false,
        })(_evt, g);
      },
      onPanResponderRelease: () => {
        pan.flattenOffset();
        const rawX =
          (pan.x as unknown as { _value?: number })._value ?? 0;
        const rawY =
          (pan.y as unknown as { _value?: number })._value ?? 0;
        const xVal = Math.max(-(width - 120), Math.min(6, rawX));
        const yVal = Math.max(-(height - 200), Math.min(36, rawY));
        Animated.spring(pan, {
          toValue: { x: xVal, y: yVal },
          useNativeDriver: false,
          friction: 7,
        }).start();
      },
    }),
  ).current;

  useEffect(() => {
    if (isOpen && pendingQuery) {
      setQuery(pendingQuery);
      setDebouncedQuery(pendingQuery);
    }
  }, [isOpen, pendingQuery, requestTick]);

  useEffect(() => {
    let active = true;
    void loadSearchHistory(historyScope).then((items) => {
      if (active) setSearchHistory(items);
    });
    return () => {
      active = false;
    };
  }, [historyScope]);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query.trim()), 260);
    return () => clearTimeout(t);
  }, [query]);

  const { data: lookupData, isFetching: isSearchingCurriculum } = useQuery({
    queryKey: ['universal-lookup', debouncedQuery],
    queryFn: () => haruApi.universalLookup(debouncedQuery, 'all'),
    enabled: isOpen && debouncedQuery.length >= 1,
  });

  const { data: universalEntry, isFetching: isSearchingAi } = useQuery({
    queryKey: ['universal-entry', debouncedQuery],
    queryFn: () => haruApi.lookupUniversalEntry(debouncedQuery, 'all'),
    enabled: isOpen && debouncedQuery.length >= 1,
  });

  const isSearching = isSearchingCurriculum || isSearchingAi;

  useEffect(() => {
    if (!debouncedQuery || isSearching) return;
    const headword =
      universalEntry?.found && universalEntry.headword
        ? universalEntry.headword
        : lookupData?.vocab?.[0]?.word ||
          lookupData?.grammar?.[0]?.pattern ||
          lookupData?.kanji?.[0]?.char ||
          '';
    const meaningVi =
      universalEntry?.found && universalEntry.meaningVi
        ? universalEntry.meaningVi
        : lookupData?.vocab?.[0]?.meaningVi ||
          lookupData?.grammar?.[0]?.meaningVi ||
          lookupData?.kanji?.[0]?.meaningVi ||
          '';
    if (!headword && !meaningVi) return;

    void pushSearchHistory(historyScope, {
      query: debouncedQuery,
      headword: headword || debouncedQuery,
      meaningVi,
      kind: universalEntry?.kind || 'VOCAB',
    }).then(setSearchHistory);
  }, [debouncedQuery, historyScope, isSearching, lookupData, universalEntry]);

  const hideFloatingBtn =
    isOpen ||
    pathname.includes('/login') ||
    pathname.includes('/register') ||
    pathname.includes('/placement-test') ||
    pathname.includes('/quiz');

  const cardShadow = isDark ? {} : HARU_CARD_SHADOW;

  return (
    <>
      {!hideFloatingBtn && (
        <Animated.View
          {...panResponder.panHandlers}
          style={[
            {
              position: 'absolute',
              right: 14,
              bottom: 92,
              zIndex: 50,
              transform: [{ translateX: pan.x }, { translateY: pan.y }],
            },
          ]}
        >
          <Pressable
            testID="floating-dict-button"
            accessibilityRole="button"
            accessibilityLabel="Mở Từ điển dịch nhanh Haru"
            onPress={() => {
              if (dragMovedRef.current) return;
              hapticLight();
              openDict();
            }}
            style={[
              {
                flexDirection: 'row',
                alignItems: 'center',
                gap: 6,
                borderRadius: 9999,
                borderWidth: 1.5,
                borderColor: tokens.primary,
                backgroundColor: tokens.card,
                paddingHorizontal: 13,
                paddingVertical: 10,
              },
              cardShadow,
            ]}
          >
            <BookMarked size={17} color={tokens.primary} />
            <Text
              className="font-sans-bold text-xs"
              style={{ color: tokens.primary }}
            >
              Từ điển
            </Text>
          </Pressable>
        </Animated.View>
      )}

      <Modal
        visible={isOpen}
        transparent
        animationType="slide"
        onRequestClose={closeDict}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1, justifyContent: 'flex-end' }}
        >
          {/* Dimmed backdrop tap to close */}
          <Pressable
            onPress={closeDict}
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(24, 21, 18, 0.52)',
            }}
          />

          {/* Sheet Surface */}
          <View
            style={{
              height: Math.min(height * 0.88, 720),
              backgroundColor: tokens.card,
              borderTopLeftRadius: 26,
              borderTopRightRadius: 26,
              borderTopWidth: 1,
              borderColor: tokens.border,
              paddingTop: 10,
            }}
          >
            {/* Drag Handle */}
            <View
              style={{
                alignSelf: 'center',
                width: 44,
                height: 5,
                borderRadius: 3,
                backgroundColor: tokens.border,
                marginBottom: 10,
              }}
            />

            {/* Sticky Header */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingHorizontal: 20,
                paddingBottom: 12,
                borderBottomWidth: 1,
                borderBottomColor: tokens.border,
              }}
            >
              <View className="flex-1 pr-3">
                <Text variant="h3">Từ điển &amp; Dịch nhanh Haru</Text>
                <Text
                  className="mt-0.5 text-xs"
                  style={{ color: tokens.textSecondary }}
                >
                  Mở tức thì trên mọi màn hình · Tra từ, chia thể &amp; ngữ pháp
                </Text>
              </View>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Đóng từ điển"
                hitSlop={8}
                onPress={() => {
                  hapticLight();
                  closeDict();
                }}
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 17,
                  backgroundColor: tokens.warmSand,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={17} color={tokens.textPrimary} />
              </Pressable>
            </View>

            {/* Body */}
            <ScrollView
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{
                padding: 18,
                paddingBottom: 38,
                gap: 14,
              }}
            >
              <View className="flex-row items-center gap-2">
                <Input
                  testID="universal-dict-input"
                  accessibilityLabel="Ô nhập từ khóa tra từ điển"
                  value={query}
                  onChangeText={setQuery}
                  placeholder="Nhập tiếng Nhật, đã chia thể (食べられない), romaji hoặc Việt..."
                  autoCorrect={false}
                  className="flex-1"
                />
                {query.length > 0 && (
                  <Pressable
                    onPress={() => {
                      hapticLight();
                      setQuery('');
                      setDebouncedQuery('');
                    }}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 18,
                      backgroundColor: tokens.warmSand,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <X size={16} color={tokens.textPrimary} />
                  </Pressable>
                )}
              </View>

              {isSearching && (
                <ActivityIndicator size="small" color={tokens.primary} />
              )}

              {debouncedQuery.length === 0 &&
                (searchHistory.length === 0 ? (
                  <Card className="gap-1.5 p-4">
                    <Text className="font-sans-bold text-sm">
                      Sẵn sàng tra cứu mọi từ vựng &amp; ngữ pháp
                    </Text>
                    <Text
                      className="text-xs leading-relaxed"
                      style={{ color: tokens.textSecondary }}
                    >
                      Chưa có lịch sử tra cứu trên tài khoản này. Bạn có thể gõ
                      từ nguyên mẫu, dạng đã chia thể, kanji hoặc mẫu ngữ pháp
                      bất kỳ.
                    </Text>
                  </Card>
                ) : (
                  <View className="gap-2.5">
                    <View className="flex-row items-center justify-between">
                      <View className="flex-row items-center gap-1.5">
                        <History size={14} color={tokens.primary} />
                        <Text
                          variant="small"
                          className="font-sans-bold uppercase"
                        >
                          Lịch sử tra cứu ({searchHistory.length})
                        </Text>
                      </View>
                      <Pressable
                        onPress={() => {
                          hapticLight();
                          void clearSearchHistory(historyScope).then(() =>
                            setSearchHistory([]),
                          );
                        }}
                        className="flex-row items-center gap-1"
                      >
                        <Trash2 size={13} color={tokens.accent} />
                        <Text
                          className="font-sans-semibold text-xs"
                          style={{ color: tokens.accent }}
                        >
                          Xóa
                        </Text>
                      </Pressable>
                    </View>

                    <View className="gap-2">
                      {searchHistory.map((item) => (
                        <Pressable
                          key={item.query}
                          onPress={() => {
                            hapticSelection();
                            setQuery(item.query);
                          }}
                        >
                          <Card className="flex-row items-center justify-between p-3">
                            <View className="flex-1 pr-2">
                              <Text className="font-jp-bold text-sm">
                                {item.headword}{' '}
                                {item.headword !== item.query && (
                                  <Text
                                    className="font-sans text-xs"
                                    style={{ color: tokens.textSecondary }}
                                  >
                                    ({item.query})
                                  </Text>
                                )}
                              </Text>
                              {item.meaningVi ? (
                                <Text
                                  numberOfLines={1}
                                  className="text-xs"
                                  style={{ color: tokens.textSecondary }}
                                >
                                  {item.meaningVi}
                                </Text>
                              ) : null}
                            </View>
                            <Badge variant="outline">
                              <Text>{item.kind}</Text>
                            </Badge>
                          </Card>
                        </Pressable>
                      ))}
                    </View>
                  </View>
                ))}

              {debouncedQuery.length > 0 && universalEntry?.found && (
                <Card
                  className="gap-2.5 p-4"
                  style={{
                    borderColor: tokens.primary,
                    borderWidth: 1.5,
                  }}
                >
                  <View className="flex-row items-start justify-between gap-2">
                    <View className="flex-1 gap-1">
                      <View className="flex-row flex-wrap items-center gap-1.5">
                        <Badge variant="matcha">
                          <Text>{universalEntry.jlptLevel || 'JLPT'}</Text>
                        </Badge>
                        {universalEntry.posOrCategory ? (
                          <Badge variant="outline">
                            <Text>{universalEntry.posOrCategory}</Text>
                          </Badge>
                        ) : null}
                      </View>
                      <Text
                        className="font-jp-bold text-[22px]"
                        style={{ color: tokens.textPrimary }}
                      >
                        {universalEntry.headword}
                      </Text>
                      <Text
                        className="font-jp text-xs"
                        style={{ color: tokens.primary }}
                      >
                        {[
                          universalEntry.reading,
                          universalEntry.romaji,
                          universalEntry.sinoVi
                            ? `[${universalEntry.sinoVi}]`
                            : '',
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                      </Text>
                    </View>

                    <SpeakButton
                      text={universalEntry.headword || universalEntry.reading}
                      compact
                    />
                  </View>

                  <Text
                    className="font-sans-bold text-sm"
                    style={{ color: tokens.textPrimary }}
                  >
                    {universalEntry.meaningVi}
                  </Text>

                  {universalEntry.structure ? (
                    <View
                      className="rounded-xl p-2.5"
                      style={{ backgroundColor: tokens.primaryTint }}
                    >
                      <Text
                        className="font-jp-bold text-xs"
                        style={{ color: tokens.primary }}
                      >
                        Công thức: {universalEntry.structure}
                      </Text>
                    </View>
                  ) : null}

                  {universalEntry.inflectionNote ? (
                    <Text className="text-xs" style={{ color: tokens.accent }}>
                      {universalEntry.inflectionNote}
                    </Text>
                  ) : null}

                  {universalEntry.explanationVi ? (
                    <Text
                      className="text-xs leading-relaxed"
                      style={{ color: tokens.textSecondary }}
                    >
                      {universalEntry.explanationVi}
                    </Text>
                  ) : null}

                  {universalEntry.conjugationSeed ? (
                    <Button
                      size="sm"
                      variant="outline"
                      className="self-start rounded-full"
                      onPress={() => {
                        closeDict();
                        router.push({
                          pathname: '/conjugation',
                          params: { word: universalEntry.conjugationSeed },
                        });
                      }}
                    >
                      <Languages size={14} color={tokens.primary} />
                      <Text>
                        Chia 14 thể “{universalEntry.conjugationSeed}”
                      </Text>
                    </Button>
                  ) : null}

                  {Array.isArray(universalEntry.examples) &&
                    universalEntry.examples.length > 0 && (
                      <View className="gap-1.5 pt-1">
                        {universalEntry.examples.slice(0, 2).map((ex, idx) => (
                          <View
                            key={idx}
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: 8,
                              borderLeftWidth: 3,
                              borderLeftColor: tokens.primary,
                              backgroundColor: tokens.exampleBg,
                              borderRadius: 10,
                              paddingHorizontal: 10,
                              paddingVertical: 8,
                            }}
                          >
                            <View className="flex-1 gap-0.5">
                              <Text className="font-jp-bold text-xs">
                                {ex.jp}
                              </Text>
                              <Text
                                className="text-[11px]"
                                style={{ color: tokens.textSecondary }}
                              >
                                {ex.vi}
                              </Text>
                            </View>
                            <SpeakButton text={ex.jp} compact size="sm" />
                          </View>
                        ))}
                      </View>
                    )}
                </Card>
              )}

              {lookupData?.vocab && lookupData.vocab.length > 0 && (
                <View className="gap-2">
                  <Text variant="small" className="font-sans-bold uppercase">
                    Từ vựng ({lookupData.vocab.length})
                  </Text>
                  {lookupData.vocab.slice(0, 6).map((v) => (
                    <Card
                      key={v.id}
                      className="flex-row items-center justify-between p-3.5"
                    >
                      <View className="flex-1 gap-0.5 pr-2">
                        <View className="flex-row items-center gap-2">
                          <Text className="font-jp-bold text-base">
                            {v.word}
                          </Text>
                          <Text variant="small" className="font-jp">
                            {v.reading}
                          </Text>
                          <Badge variant="matcha">
                            <Text>{v.level}</Text>
                          </Badge>
                        </View>
                        <Text variant="muted" className="text-xs">
                          {v.meaningVi}
                        </Text>
                      </View>
                      <SpeakButton text={v.word || v.reading} compact />
                    </Card>
                  ))}
                </View>
              )}

              {lookupData?.kanji && lookupData.kanji.length > 0 && (
                <View className="gap-2">
                  <Text variant="small" className="font-sans-bold uppercase">
                    Kanji ({lookupData.kanji.length})
                  </Text>
                  {lookupData.kanji.slice(0, 4).map((k) => (
                    <Card
                      key={k.id}
                      className="flex-row items-center gap-3 p-3.5"
                    >
                      <View
                        className="h-11 w-11 items-center justify-center rounded-xl"
                        style={{ backgroundColor: tokens.warmSand }}
                      >
                        <Text className="font-jp-bold text-2xl">{k.char}</Text>
                      </View>
                      <View className="flex-1">
                        <Text className="font-sans-bold text-sm">
                          {k.sinoVi} · {k.meaningVi}
                        </Text>
                        <Text variant="small" className="font-jp">
                          On: {k.onyomi || '—'} · Kun: {k.kunyomi || '—'}
                        </Text>
                      </View>
                    </Card>
                  ))}
                </View>
              )}

              {lookupData?.grammar && lookupData.grammar.length > 0 && (
                <View className="gap-2">
                  <Text variant="small" className="font-sans-bold uppercase">
                    Ngữ pháp ({lookupData.grammar.length})
                  </Text>
                  {lookupData.grammar.slice(0, 4).map((g) => (
                    <Card key={g.id} className="gap-1 p-3.5">
                      <Text
                        className="font-jp-bold text-sm"
                        style={{ color: tokens.primary }}
                      >
                        {g.pattern}
                      </Text>
                      <Text className="font-sans-medium text-xs">
                        {g.meaningVi}
                      </Text>
                    </Card>
                  ))}
                </View>
              )}

              {debouncedQuery.length > 0 &&
                !isSearching &&
                !universalEntry?.found &&
                lookupData &&
                (lookupData.vocab?.length ?? 0) === 0 &&
                (lookupData.kanji?.length ?? 0) === 0 &&
                (lookupData.grammar?.length ?? 0) === 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">
                        Không tìm thấy kết quả
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Text variant="muted" className="text-xs">
                        Thử tìm theo kana, romaji hoặc từ khóa tiếng Việt ngắn
                        hơn.
                      </Text>
                    </CardContent>
                  </Card>
                )}
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </>
  );
}
