import { Link, Stack } from 'expo-router';
import { View } from 'react-native';
import { Button, Text } from '@/src/components/ui';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Không tìm thấy trang' }} />
      <View className="flex-1 items-center justify-center bg-background p-6">
        <Text variant="h2" className="text-center">
          Màn hình không tồn tại
        </Text>
        <Text variant="muted" className="mt-2 text-center text-sm">
          Đường dẫn bạn truy cập không hợp lệ hoặc đã được chuyển vị trí.
        </Text>
        <Link href="/(tabs)" asChild>
          <Button className="mt-6">
            <Text>Quay về Trang chủ</Text>
          </Button>
        </Link>
      </View>
    </>
  );
}
