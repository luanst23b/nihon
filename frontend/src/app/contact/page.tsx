import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  BookMarked,
  Clock,
  CreditCard,
  Mail,
  MessageSquareHeart,
  ShieldAlert,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buildPublicMetadata, CONTACT_EMAIL } from "@/lib/site-config";

export const metadata: Metadata = buildPublicMetadata({
  title: "Liên hệ & Hỗ trợ người học",
  description:
    "Kênh liên hệ chính thức của Haru Japanese để giải đáp tài khoản, báo lỗi học liệu JLPT N5–N1, đối soát chuyển khoản VietQR/SePay và hỗ trợ quyền riêng tư.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#e2ddd0] bg-white px-3 py-1.5 text-xs font-semibold text-[#26563e] shadow-2xs transition hover:bg-[#f4f1ea]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Về trang chủ Haru
        </Link>
        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          <Link
            href="/about"
            className="rounded-full border border-[#e2ddd0] bg-white px-3 py-1 text-[#26563e] hover:bg-[#f4f1ea]"
          >
            Giới thiệu
          </Link>
          <Link
            href="/privacy"
            className="rounded-full border border-[#e2ddd0] bg-white px-3 py-1 text-[#26563e] hover:bg-[#f4f1ea]"
          >
            Bảo mật
          </Link>
          <Link
            href="/terms"
            className="rounded-full border border-[#e2ddd0] bg-white px-3 py-1 text-[#26563e] hover:bg-[#f4f1ea]"
          >
            Điều khoản
          </Link>
        </div>
      </div>

      {/* Contact Hero */}
      <div className="relative overflow-hidden rounded-[26px] border border-[#25553d]/30 bg-gradient-to-br from-[#183a29] via-[#24533c] to-[#2e6649] p-6 text-white shadow-[0_18px_40px_-20px_rgba(24,58,41,0.5)] sm:p-8">
        <div className="haru-washi-dots pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative space-y-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold tracking-wider text-emerald-100 uppercase">
            <Mail className="h-3.5 w-3.5 text-[#f4cf88]" />
            Trung tâm hỗ trợ · Haru Care
          </span>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Liên hệ với đội ngũ Haru Japanese
          </h1>
          <p className="max-w-2xl text-xs leading-relaxed text-white/85 sm:text-sm">
            Bạn gặp trục trặc đăng nhập Google, phát hiện lỗi dịch trong bài
            học hay cần đối soát giao dịch nâng cấp Haru Pro? Gửi thông tin cho
            chúng tôi qua kênh chính thức bên dưới để được hỗ trợ nhanh nhất.
          </p>
        </div>
      </div>

      {/* Primary Contact Box */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="border-[#d6e2d3] bg-[#f4f8f3]">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base text-[#1a231c]">
              <Mail className="h-4.5 w-4.5 text-[#26563e]" />
              Email hỗ trợ chính thức
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-xs leading-relaxed text-[#454d46] sm:text-sm">
            <p>
              Vui lòng gửi email trực tiếp tới địa chỉ bên dưới (đính kèm ảnh
              chụp màn hình hoặc mã đơn hàng nếu có):
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("[Haru Support] Yêu cầu hỗ trợ")}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#26563e] px-4 py-2.5 text-xs font-bold text-white shadow-2xs transition hover:bg-[#1d4431]"
            >
              <Mail className="h-3.5 w-3.5" />
              {CONTACT_EMAIL}
            </a>
          </CardContent>
        </Card>

        <Card className="border-[#e6e0d2] bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base text-[#1a231c]">
              <Clock className="h-4.5 w-4.5 text-[#26563e]" />
              Thời gian tiếp nhận &amp; phản hồi
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-xs leading-relaxed text-[#454d46] sm:text-sm">
            <p>
              • <strong>Khung giờ làm việc:</strong> Thứ 2 – Thứ 7 (08:30 –
              21:00 giờ Việt Nam, UTC+7).
            </p>
            <p>
              • <strong>Cam kết phản hồi:</strong> Tối đa trong{" "}
              <strong>24 giờ</strong> cho yêu cầu tài khoản, lỗi bài học và dưới{" "}
              <strong>4 giờ</strong> trong giờ làm việc đối với tra soát thanh
              toán.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Support Topics */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-[#e6e0d2] bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm text-[#1a231c]">
              <BookMarked className="h-4 w-4 text-[#26563e]" />
              Báo lỗi học liệu &amp; Audio
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-xs leading-relaxed text-[#454d46]">
            <p>
              Nếu thấy từ vựng sai Furigana, ngữ pháp khó hiểu hoặc câu thi thử
              có đáp án chưa chuẩn, hãy ghi rõ <strong>tên bài học / mã đề</strong>{" "}
              để ban biên soạn chỉnh sửa ngay.
            </p>
          </CardContent>
        </Card>

        <Card className="border-[#e6e0d2] bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm text-[#1a231c]">
              <CreditCard className="h-4 w-4 text-[#26563e]" />
              Đối soát thanh toán Haru Pro
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-xs leading-relaxed text-[#454d46]">
            <p>
              Trường hợp chuyển khoản VietQR nhưng quên ghi mã{" "}
              <code className="font-mono font-semibold text-[#26563e]">
                NIHON-XXXXXX
              </code>{" "}
              hoặc chuyển nhầm số tiền, gửi email kèm{" "}
              <strong>ảnh biên lai giao dịch</strong> và{" "}
              <strong>email tài khoản</strong> để kích hoạt hoặc hoàn tiền.
            </p>
          </CardContent>
        </Card>

        <Card className="border-[#e6e0d2] bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm text-[#1a231c]">
              <ShieldAlert className="h-4 w-4 text-[#26563e]" />
              Quyền riêng tư &amp; Dữ liệu
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-xs leading-relaxed text-[#454d46]">
            <p>
              Người học có thể tự xóa tài khoản trực tiếp tại{" "}
              <Link
                href="/settings"
                className="font-semibold text-[#26563e] underline"
              >
                Cài đặt tài khoản
              </Link>{" "}
              hoặc gửi yêu cầu qua email theo Nghị định 13/2023/NĐ-CP.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center gap-2.5 rounded-2xl border border-[#e4dfd1] bg-[#faf8f2] p-4 text-xs text-[#526053]">
        <MessageSquareHeart className="h-4.5 w-4.5 shrink-0 text-[#26563e]" />
        <span>
          Mọi đóng góp từ cộng đồng học tiếng Nhật đều giúp Haru hoàn thiện hơn
          mỗi ngày. Cảm ơn bạn đã đồng hành cùng Haru Japanese!
        </span>
      </div>
    </div>
  );
}

