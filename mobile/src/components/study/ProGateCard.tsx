import { router } from 'expo-router';
import { Crown, Lock } from 'lucide-react-native';
import React from 'react';
import { View } from 'react-native';
import { Badge, Button, Card, Text } from '@/src/components/ui';
import { useHaruTheme } from '@/src/theme/tokens';

export function ProGateCard({
  title = 'Nội dung dành cho thành viên Haru Pro',
  description = 'Mở khóa toàn bộ 80 bài học N5 → N1, 50 bài Đọc hiểu, 1.050+ câu Luyện dịch và Gia sư AI Voice không giới hạn.',
}: {
  title?: string;
  description?: string;
}) {
  const { tokens } = useHaruTheme();

  return (
    <Card
      className="items-center gap-3 p-6"
      style={{
        backgroundColor: tokens.goldTint,
        borderColor: tokens.border,
      }}
    >
      <View
        className="h-12 w-12 items-center justify-center rounded-2xl"
        style={{ backgroundColor: tokens.card }}
      >
        <Lock size={22} color={tokens.gold} strokeWidth={2.2} />
      </View>
      <Badge variant="gold">
        <Text>HARU PRO · N5 → N1</Text>
      </Badge>
      <Text variant="h3" className="text-center">
        {title}
      </Text>
      <Text variant="muted" className="text-center text-xs leading-relaxed">
        {description}
      </Text>
      <Button
        variant="hanko"
        className="mt-1 w-full"
        onPress={() => router.push('/pricing')}
      >
        <Crown size={17} color="#ffffff" />
        <Text>Mở khóa Haru Pro</Text>
      </Button>
    </Card>
  );
}
