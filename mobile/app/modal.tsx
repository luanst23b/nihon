import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Platform, View } from 'react-native';
import { Badge, Button, Text } from '@/src/components/ui';
import { useHaruTheme } from '@/src/theme/tokens';

export default function ModalScreen() {
  const { isDark } = useHaruTheme();

  return (
    <View className="flex-1 items-center justify-center gap-4 bg-background p-6">
      <Badge variant="hanko">
        <Text>Haru Japanese</Text>
      </Badge>
      <Text variant="h2" className="text-center">
        Sổ tay học tiếng Nhật Haru
      </Text>
      <Text variant="muted" className="text-center text-sm">
        Không gian luyện tập N5 → N1 chuẩn Washi &amp; Matcha.
      </Text>
      <Button variant="outline" onPress={() => router.back()}>
        <Text>Đóng</Text>
      </Button>
      <StatusBar style={Platform.OS === 'ios' ? 'light' : isDark ? 'light' : 'dark'} />
    </View>
  );
}
