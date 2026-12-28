import { router } from 'expo-router';
import { Check, Crown, Sparkles, X } from 'lucide-react-native';
import React from 'react';
import { Modal, Pressable, View } from 'react-native';
import { Badge, Button, Text } from '@/src/components/ui';
import { hapticLight, hapticSelection } from '@/src/lib/haptics';
import { useProPromptStore } from '@/src/stores/pro-prompt-store';
import { HARU_CARD_SHADOW, useHaruTheme } from '@/src/theme/tokens';

const PRO_HIGHLIGHTS = [
  'Kho 1.000+ câu Mini-game (20 câu/lượt) kèm AI lặp lại câu hay sai',
  'Mở khóa trọn bộ 80 bài học N5 → N1, Đọc hiểu & Luyện dịch chuyên sâu',
  '300 lượt Chat AI & 60 lượt Nói 1-1 cùng Gia sư Haru Sensei mỗi ngày',
  'Đồng bộ lộ trình, FSRS-5 ưu tiên thẻ yếu & Thi thích ứng JLPT không giới hạn',
];

export function ProUpgradeModal() {
  const { tokens, isDark } = useHaruTheme();
  const visible = useProPromptStore((s) => s.visible);
  const title = useProPromptStore((s) => s.title);
  const description = useProPromptStore((s) => s.description);
  const featureTag = useProPromptStore((s) => s.featureTag);
  const closeProPrompt = useProPromptStore((s) => s.closeProPrompt);

  if (!visible) return null;

  const handleGoToPricing = () => {
    hapticLight();
    closeProPrompt();
    router.push('/pricing');
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={closeProPrompt}
    >
      <Pressable
        onPress={closeProPrompt}
        style={{
          flex: 1,
          backgroundColor: 'rgba(20, 18, 16, 0.58)',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 20,
        }}
      >
        <Pressable
          onPress={(e) => e.stopPropagation()}
          style={[
            {
              width: '100%',
              maxWidth: 400,
              borderRadius: 26,
              borderWidth: 1.5,
              borderColor: tokens.gold,
              backgroundColor: tokens.card,
              overflow: 'hidden',
            },
            isDark ? {} : HARU_CARD_SHADOW,
          ]}
        >
          {/* Warm Gold Top Banner */}
          <View
            style={{
              backgroundColor: tokens.goldTint,
              paddingHorizontal: 20,
              paddingTop: 18,
              paddingBottom: 14,
              borderBottomWidth: 1,
              borderBottomColor: tokens.border,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <View className="flex-row items-center gap-2.5">
              <View
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 12,
                  backgroundColor: '#C98A1F',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Crown size={20} color="#FFFFFF" fill="#FFE599" />
              </View>
              <Badge variant="gold">
                <Text>{featureTag || 'HARU PRO'}</Text>
              </Badge>
            </View>

            <Pressable
              testID="pro-modal-close"
              hitSlop={10}
              onPress={() => {
                hapticSelection();
                closeProPrompt();
              }}
              style={{
                width: 32,
                height: 32,
                borderRadius: 16,
                backgroundColor: tokens.card,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={16} color={tokens.textPrimary} />
            </Pressable>
          </View>

          <View className="gap-3.5 p-5">
            <View className="gap-1.5">
              <Text
                variant="h2"
                className="leading-snug"
                style={{ color: tokens.textPrimary }}
              >
                {title}
              </Text>
              <Text
                className="text-xs leading-relaxed"
                style={{ color: tokens.textSecondary }}
              >
                {description}
              </Text>
            </View>

            <View
              style={{
                borderRadius: 16,
                backgroundColor: tokens.exampleBg,
                padding: 12,
                gap: 8,
              }}
            >
              <View className="flex-row items-center gap-1.5 pb-0.5">
                <Sparkles size={13} color={tokens.gold} />
                <Text
                  className="font-sans-bold text-[11px] uppercase tracking-wider"
                  style={{ color: tokens.gold }}
                >
                  Đặc quyền thành viên Haru Pro
                </Text>
              </View>
              {PRO_HIGHLIGHTS.map((item) => (
                <View key={item} className="flex-row items-start gap-2">
                  <View
                    style={{
                      width: 16,
                      height: 16,
                      borderRadius: 8,
                      backgroundColor: tokens.primaryTint,
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginTop: 1,
                    }}
                  >
                    <Check size={10} color={tokens.primary} strokeWidth={3} />
                  </View>
                  <Text
                    className="flex-1 text-xs leading-snug"
                    style={{ color: tokens.textPrimary }}
                  >
                    {item}
                  </Text>
                </View>
              ))}
            </View>

            <View className="gap-2 pt-1">
              <Button
                testID="pro-modal-upgrade-cta"
                variant="hanko"
                className="rounded-full"
                onPress={handleGoToPricing}
              >
                <Crown size={16} color="#FFFFFF" />
                <Text>Nâng cấp Haru Pro ngay</Text>
              </Button>
              <Button
                variant="outline"
                className="rounded-full"
                onPress={() => {
                  hapticSelection();
                  closeProPrompt();
                }}
              >
                <Text>Để sau · Dùng bản Miễn phí</Text>
              </Button>
            </View>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

