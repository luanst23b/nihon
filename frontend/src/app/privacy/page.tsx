import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  Cookie,
  Database,
  Lock,
  Mic,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buildPublicMetadata, CONTACT_EMAIL } from "@/lib/site-config";

export const metadata: Metadata = buildPublicMetadata({
  title: "Chính sách bảo mật",
  description:
    "Chính sách bảo mật dữ liệu người dùng trên Haru Japanese: xác thực Google OAuth, xử lý dữ liệu Haru AI Tutor/Voice, cookie phiên học tập và quyền xóa dữ liệu cá nhân.",
  path: "/privacy",
});

export default function PrivacyPage() {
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
            href="/contact"
            className="rounded-full border border-[#e2ddd0] bg-white px-3 py-1 text-[#26563e] hover:bg-[#f4f1ea]"
          >
            Liên hệ
          </Link>
          <Link
            href="/terms"
            className="rounded-full border border-[#e2ddd0] bg-white px-3 py-1 text-[#26563e] hover:bg-[#f4f1ea]"
          >
            Điều khoản
          </Link>
        </div>
      </div>

      {/* Privacy Header */}
      <div className="relative overflow-hidden rounded-[26px] border border-[#25553d]/30 bg-gradient-to-br from-[#183a29] via-[#24533c] to-[#2e6649] p-6 text-white shadow-[0_18px_40px_-20px_rgba(24,58,41,0.5)] sm:p-8">
        <div className="haru-washi-dots pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative space-y-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold tracking-wider text-emerald-100 uppercase">
            <ShieldCheck className="h-3.5 w-3.5 text-[#f4cf88]" />
            Chính sách bảo mật · NĐ 13/2023/NĐ-CP
          </span>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Chính sách bảo mật &amp; Quyền riêng tư
          </h1>
          <p className="max-w-2xl text-xs leading-relaxed text-white/85 sm:text-sm">
            Haru Japanese tôn trọng quyền riêng tư của người học. Văn bản này
            giải thích rõ dữ liệu nào được thu thập, cách dữ liệu được xử lý
            khi bạn học hoặc trò chuyện cùng Haru AI, cách dùng cookie và quyền
            kiểm soát/xóa tài khoản của bạn.
          </p>
        </div>
      </div>

      <Card>
        <CardHeader className="border-b border-[#efeae0] pb-3">
          <CardTitle className="flex items-center gap-2 text-base text-[#1a231c]">
            <Database className="h-4.5 w-4.5 text-[#26563e]" />
            1. Dữ liệu chúng tôi thu thập &amp; Mục đích sử dụng
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5 pt-4 text-xs leading-relaxed text-[#454d46] sm:text-sm">
          <p>
            • <strong>Thông tin tài khoản &amp; Google OAuth:</strong> Khi bạn
            đăng ký bằng email hoặc chọn &ldquo;Tiếp tục với Google&rdquo;,
            chúng tôi chỉ tiếp nhận địa chỉ email, tên hiển thị và ảnh đại diện
            công khai do Google cung cấp để tạo hồ sơ học tập và đồng bộ tiến
            độ. Mật khẩu đăng ký trực tiếp được băm một chiều bằng{" "}
            <code className="font-mono">bcrypt</code>.
          </p>
          <p>
            • <strong>Tiến độ học tập &amp; Thẻ FSRS:</strong> Danh sách bài đã
            hoàn thành, lịch sử ôn tập thẻ Flashcard SRS, kết quả luyện thi
            JLPT và nhật ký chuỗi ngày học được lưu trữ nhằm cá nhân hóa kế
            hoạch ôn tập mỗi ngày.
          </p>
          <p>
            • <strong>Thông tin giao dịch nâng cấp Pro:</strong> Khi bạn tạo
            đơn hàng Haru Pro, hệ thống lưu mã đơn ({" "}
            <code className="font-mono">NIHON-XXXXXX</code>), số tiền, thời
            gian và mã đối soát từ ngân hàng/SePay để kích hoạt quyền lợi gói
            học. Chúng tôi không thu thập hay lưu số thẻ ngân hàng của bạn.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="border-b border-[#efeae0] pb-3">
          <CardTitle className="flex items-center gap-2 text-base text-[#1a231c]">
            <Mic className="h-4.5 w-4.5 text-[#26563e]" />
            2. Xử lý dữ liệu khi sử dụng Haru AI Tutor &amp; Voice Roleplay
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5 pt-4 text-xs leading-relaxed text-[#454d46] sm:text-sm">
          <p>
            • Nội dung câu hỏi văn bản và đoạn ghi âm luyện nói (tối đa 2,5 MB)
            khi bạn kích hoạt micro chỉ được truyền qua kết nối mã hóa HTTPS tới
            nhà cung cấp mô hình AI để chấm phát âm và tạo câu trả lời gia sư
            ngay trong phiên học.
          </p>
          <p>
            • Thông tin tùy chọn trong phần &ldquo;Hồ sơ nhớ Haru AI&rdquo; (tên
            gọi thân mật, mục tiêu JLPT) hoàn toàn do bạn tự nguyện điền và có
            thể xóa bất cứ lúc nào. Haru không bán hoặc cho thuê dữ liệu học
            tập cho bên thứ ba phục vụ tiếp thị trái phép.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="border-b border-[#efeae0] pb-3">
          <CardTitle className="flex items-center gap-2 text-base text-[#1a231c]">
            <Cookie className="h-4.5 w-4.5 text-[#26563e]" />
            3. Cookie phiên đăng nhập &amp; Bộ nhớ trình duyệt
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5 pt-4 text-xs leading-relaxed text-[#454d46] sm:text-sm">
          <p>
            • <strong>Cookie thiết yếu (NextAuth Session):</strong> Dùng để duy
            trì trạng thái đăng nhập an toàn, chống giả mạo yêu cầu (CSRF) và
            phân quyền gói tài khoản.
          </p>
          <p>
            • <strong>Bộ nhớ cục bộ (LocalStorage / SessionStorage):</strong>{" "}
            Lưu tùy chọn giao diện (hiện/ẩn Furigana, tốc độ đọc âm thanh) và
            hàng đợi thẻ ôn tập khi mất mạng tạm thời.
          </p>
          <p>
            • Nếu sau này nền tảng hiển thị quảng cáo hoặc đo lường lưu lượng,
            các đối tác như Google có thể sử dụng cookie theo chính sách riêng
            của họ; bạn luôn có thể kiểm soát hoặc tắt cookie từ cài đặt trình
            duyệt.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="border-b border-[#efeae0] pb-3">
          <CardTitle className="flex items-center gap-2 text-base text-[#1a231c]">
            <Lock className="h-4.5 w-4.5 text-[#26563e]" />
            4. Lưu trữ an toàn &amp; Giới hạn bảo vệ hệ thống
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5 pt-4 text-xs leading-relaxed text-[#454d46] sm:text-sm">
          <p>
            • Toàn bộ lưu lượng giữa trình duyệt, máy chủ ứng dụng và cơ sở dữ
            liệu được mã hóa qua HTTPS/TLS. Hệ thống áp dụng kiểm soát tần suất
            truy cập (Rate Limiting) và xác thực chữ ký HMAC/API key cho các
            tích hợp nội bộ.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="border-b border-[#efeae0] pb-3">
          <CardTitle className="flex items-center gap-2 text-base text-[#1a231c]">
            <Trash2 className="h-4.5 w-4.5 text-[#26563e]" />
            5. Thời gian lưu trữ &amp; Quyền yêu cầu xóa tài khoản
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5 pt-4 text-xs leading-relaxed text-[#454d46] sm:text-sm">
          <p>
            • Dữ liệu học tập được lưu trữ trong suốt thời gian bạn duy trì tài
            khoản nhằm bảo vệ chuỗi ôn tập SRS và lịch sử thi thử.
          </p>
          <p>
            • Bạn có quyền xóa vĩnh viễn tài khoản ngay lập tức tại trang{" "}
            <Link
              href="/settings"
              className="font-semibold text-[#26563e] underline"
            >
              Cài đặt tài khoản → Xóa tài khoản vĩnh viễn
            </Link>{" "}
            hoặc gửi yêu cầu xóa dữ liệu qua email{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-[#26563e] underline"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            để được xử lý chậm nhất trong 48 giờ.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

