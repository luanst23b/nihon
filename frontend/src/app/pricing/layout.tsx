import type { Metadata } from "next";
import { buildPublicMetadata } from "@/lib/site-config";

export const metadata: Metadata = buildPublicMetadata({
  title: "Gói học Haru Pro & Bảng quyền lợi học tập",
  description:
    "So sánh quyền lợi học miễn phí N5–N1 và các gói nâng cấp Haru Pro (1 Tháng, 1 Năm, Trọn Đời) với kích hoạt VietQR / SePay tự động.",
  path: "/pricing",
});

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

