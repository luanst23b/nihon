import { Platform } from 'react-native';

export interface MobileIapPackage {
  planCode: 'PRO_MONTHLY' | 'PRO_YEARLY';
  productId: string;
  label: string;
}

export async function purchaseProViaIap(pkg: MobileIapPackage): Promise<{
  status: 'needs-dev-build' | 'cancelled' | 'error';
  messageVi: string;
}> {
  if (Platform.OS === 'web') {
    return {
      status: 'needs-dev-build',
      messageVi:
        'Tính năng nâng cấp Haru Pro chỉ hỗ trợ trực tiếp trên ứng dụng iOS và Android.',
    };
  }

  return {
    status: 'needs-dev-build',
    messageVi: `Bạn đã chọn gói ${pkg.label}. Tính năng thanh toán qua App Store / Google Play sẽ khả dụng trên phiên bản phát hành chính thức.`,
  };
}
