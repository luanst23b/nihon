import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  Database,
  FileText,
  Mail,
  RefreshCw,
  Scale,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HARU_STATS } from "@/lib/curriculum-meta";
import { buildPublicMetadata, CONTACT_EMAIL } from "@/lib/site-config";

export const metadata: Metadata = buildPublicMetadata({
  title: "Điều khoản sử dụng",
  description:
    "Điều khoản sử dụng tài khoản, chính sách sử dụng hợp lý (Fair Use) cho Haru AI, quy định thanh toán tự động SePay/VietQR gói Haru Pro và bản quyền học liệu tiếng Nhật.",
  path: "/terms",
});

export default function TermsPage() {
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
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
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
            href="/privacy"
            className="rounded-full border border-[#e2ddd0] bg-white px-3 py-1 text-[#26563e] hover:bg-[#f4f1ea]"
          >
            Bảo mật
          </Link>
          <span className="rounded-full border border-[#cfe0cb] bg-[#e9f0e7] px-3 py-1 text-[11px] font-bold text-[#26563e]">
            Hiệu lực: VN-2026
          </span>
        </div>
      </div>

      {/* Legal Header */}
      <div className="relative overflow-hidden rounded-[26px] border border-[#25553d]/30 bg-gradient-to-br from-[#183a29] via-[#24533c] to-[#2e6649] p-6 text-white shadow-[0_18px_40px_-20px_rgba(24,58,41,0.5)] sm:p-8">
        <div className="haru-washi-dots pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold tracking-wider text-emerald-100 uppercase">
            <Scale className="h-3.5 w-3.5 text-[#f4cf88]" />
            Điều khoản sử dụng &amp; Chính sách dịch vụ
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Điều khoản sử dụng, Fair Use AI &amp; Quy định gói Haru Pro
          </h1>
          <p className="max-w-2xl text-xs leading-relaxed text-white/85 sm:text-sm">
            Văn bản quy định quyền và nghĩa vụ của người học khi sử dụng nền tảng
            Haru Japanese, nguyên tắc sử dụng hợp lý đối với tính năng AI, quy
            trình kích hoạt gói Pro qua SePay/VietQR và bản quyền kho học liệu.
          </p>
        </div>
      </div>

      {/* Section 1: Hỗ trợ & Vận hành */}
      <Card id="support">
        <CardHeader className="border-b border-[#efeae0] pb-3">
          <CardTitle className="flex items-center gap-2 text-base text-[#1a231c]">
            <Mail className="h-4.5 w-4.5 text-[#26563e]" />
            1. Thông tin nền tảng &amp; Kênh hỗ trợ chính thức
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5 pt-4 text-xs leading-relaxed text-[#454d46] sm:text-sm">
          <p>
            • <strong>Nền tảng học tập:</strong> <strong>Haru Japanese</strong>{" "}
            — hệ thống tự học tiếng Nhật JLPT N5 → N1, luyện viết Kanji theo
            chuẩn KanjiVG, thẻ nhớ FSRS và trợ lý học tập Haru AI.
          </p>
          <p>
            • <strong>Kênh hỗ trợ &amp; khiếu nại:</strong> Email{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-[#26563e] underline"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            (phản hồi tối đa trong 24 giờ làm việc) hoặc xem chi tiết tại trang{" "}
            <Link
              href="/contact"
              className="font-semibold text-[#26563e] underline"
            >
              Liên hệ hỗ trợ
            </Link>
            .
          </p>
        </CardContent>
      </Card>

      {/* Section 2: Tài khoản & Fair Use AI */}
      <Card id="terms">
        <CardHeader className="border-b border-[#efeae0] pb-3">
          <CardTitle className="flex items-center gap-2 text-base text-[#1a231c]">
            <FileText className="h-4.5 w-4.5 text-[#26563e]" />
            2. Quy định tài khoản &amp; Sử dụng hợp lý (Fair Use) với AI
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5 pt-4 text-xs leading-relaxed text-[#454d46] sm:text-sm">
          <p>
            • Người học chịu trách nhiệm bảo mật mật khẩu và phiên đăng nhập cá
            nhân; nghiêm cấm chia sẻ tài khoản thương mại, dùng bot cào dữ liệu
            hàng loạt hoặc khai thác lỗ hổng API trái phép.
          </p>
          <p>
            • <strong>Chính sách Fair Use cho Haru AI &amp; Voice AI:</strong>{" "}
            Nhằm duy trì tốc độ ổn định cho toàn cộng đồng, mỗi tài khoản có hạn
            mức lượt gọi AI theo ngày (múi giờ UTC+7) tùy theo gói Free hoặc Pro
            cùng giới hạn dung lượng tệp ghi âm (2,5 MB/lượt) và giới hạn tần
            suất chống lạm dụng.
          </p>
          <p>
            • Bình luận bài học và nội dung tương tác cần tuân thủ văn hóa học
            đường, không đăng tải nội dung vi phạm pháp luật hoặc spam.
          </p>
        </CardContent>
      </Card>

      {/* Section 3: Tóm tắt Bảo mật */}
      <Card id="privacy">
        <CardHeader className="border-b border-[#efeae0] pb-3">
          <CardTitle className="flex items-center gap-2 text-base text-[#1a231c]">
            <Database className="h-4.5 w-4.5 text-[#26563e]" />
            3. Quyền riêng tư &amp; Bảo vệ dữ liệu (NĐ 13/2023/NĐ-CP)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5 pt-4 text-xs leading-relaxed text-[#454d46] sm:text-sm">
          <p>
            • Hệ thống chỉ thu thập dữ liệu cần thiết cho việc đăng nhập (Email,
            tên hiển thị qua đăng ký hoặc Google OAuth) và đồng bộ tiến độ học
            tập. Toàn bộ chi tiết xử lý cookie, AI Tutor và lưu trữ được công bố
            tại{" "}
            <Link
              href="/privacy"
              className="font-semibold text-[#26563e] underline"
            >
              Chính sách bảo mật
            </Link>
            .
          </p>
        </CardContent>
      </Card>

      {/* Section 4: Xóa tài khoản */}
      <Card id="account-deletion">
        <CardHeader className="border-b border-[#efeae0] pb-3">
          <CardTitle className="flex items-center gap-2 text-base text-[#1a231c]">
            <Trash2 className="h-4.5 w-4.5 text-[#26563e]" />
            4. Quyền xóa dữ liệu &amp; Tài khoản vĩnh viễn
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5 pt-4 text-xs leading-relaxed text-[#454d46] sm:text-sm">
          <p>
            • Người học có thể tự xóa hồ sơ ghi nhớ AI hoặc thực hiện{" "}
            <Link
              href="/settings"
              className="font-semibold text-[#26563e] underline"
            >
              Xóa tài khoản vĩnh viễn
            </Link>{" "}
            bất kỳ lúc nào để xóa sạch lịch sử học tập, thẻ SRS và kết quả thi
            thử khỏi hệ thống.
          </p>
        </CardContent>
      </Card>

      {/* Section 5: Bản quyền học liệu */}
      <Card id="copyright">
        <CardHeader className="border-b border-[#efeae0] pb-3">
          <CardTitle className="flex items-center gap-2 text-base text-[#1a231c]">
            <BadgeCheck className="h-4.5 w-4.5 text-[#26563e]" />
            5. Bản quyền nội dung &amp; Dẫn nguồn KanjiVG (CC BY-SA 3.0)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5 pt-4 text-xs leading-relaxed text-[#454d46] sm:text-sm">
          <p>
            • Toàn bộ lộ trình {HARU_STATS.lessons} bài học N5 → N1,{" "}
            {HARU_STATS.vocabularyFormatted}+ từ vựng,{" "}
            {HARU_STATS.grammarFormatted} mẫu ngữ pháp,{" "}
            {HARU_STATS.exercisesFormatted}+ bài tập và {HARU_STATS.tests} bộ
            đề kiểm tra do Haru biên soạn, hệ thống hóa phục vụ học tập — không
            sao chép bản thu âm hay sách in độc quyền thương mại.
          </p>
          <p>
            • Tọa độ thứ tự nét chữ Hán trên{" "}
            <Link
              href="/kanji"
              className="font-semibold text-[#26563e] underline"
            >
              Kanji 3D ({HARU_STATS.kanjiFormatted} chữ)
            </Link>{" "}
            sử dụng nguồn mở{" "}
            <a
              href="https://kanjivg.tagaini.net/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#26563e] underline"
            >
              KanjiVG
            </a>{" "}
            (© Ulrich Apel, giấy phép{" "}
            <a
              href="https://creativecommons.org/licenses/by-sa/3.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#26563e] underline"
            >
              CC BY-SA 3.0
            </a>
            ). Nghiêm cấm sao chép lại kho câu hỏi và bài giảng giải thích của
            Haru cho mục đích thương mại khi chưa có sự đồng ý bằng văn bản.
          </p>
        </CardContent>
      </Card>

      {/* Section 6: Quy định gói Pro & Thanh toán SePay */}
      <Card id="payment">
        <CardHeader className="border-b border-[#efeae0] pb-3">
          <CardTitle className="flex items-center gap-2 text-base text-[#1a231c]">
            <RefreshCw className="h-4.5 w-4.5 text-[#26563e]" />
            6. Quy định gói Haru Pro &amp; Xử lý giao dịch SePay / VietQR
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5 pt-4 text-xs leading-relaxed text-[#454d46] sm:text-sm">
          <p>
            • <strong>Thời hạn gói &amp; Kích hoạt tự động:</strong> Khi cổng
            thanh toán mở (<Link href="/pricing" className="font-semibold text-[#26563e] underline">Bảng giá Pro</Link>),
            hệ thống niêm yết trọn gói bằng VNĐ (Pro 1 Tháng: 30 ngày; Pro 1
            Năm: 365 ngày; Pro Trọn Đời: sử dụng vĩnh viễn theo vòng đời sản
            phẩm) và không tự động gia hạn ngầm. Giao dịch chuyển khoản VietQR
            đúng mã nội dung <code className="font-mono">NIHON-XXXXXX</code> và
            đủ số tiền sẽ được Webhook SePay kích hoạt tự động trong vài giây.
          </p>
          <p>
            • <strong>Chuyển khoản nhầm nội dung hoặc thiếu tiền:</strong> Nếu
            người học ghi sai/thiếu mã đơn hoặc chuyển khoản thiếu so với giá
            trị đơn hàng, hệ thống sẽ giữ đơn ở trạng thái chờ để đảm bảo an
            toàn. Vui lòng liên hệ{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-[#26563e] underline"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            kèm ảnh biên lai để Admin đối soát nâng cấp bù hoặc hoàn phần tiền
            chênh lệch trong 1–3 ngày làm việc.
          </p>
          <p>
            • <strong>Quyền hủy đơn &amp; hoàn tiền:</strong> Người mua có thể
            hủy đơn đang <code className="font-mono">PENDING</code> bất kỳ lúc
            nào; trường hợp chuyển trùng 2 lần cho cùng kỳ hạn hoặc lỗi hệ thống
            không khắc phục được trong 72 giờ sẽ được hoàn 100%.
          </p>
        </CardContent>
      </Card>

      <div className="flex items-center gap-2 rounded-2xl border border-[#e4dfd1] bg-[#faf8f2] p-4 text-xs text-[#526053]">
        <ShieldCheck className="h-4 w-4 shrink-0 text-[#26563e]" />
        <span>
          Bằng việc đăng ký hoặc tiếp tục sử dụng nền tảng Haru Japanese, bạn xác
          nhận đã đọc và đồng ý với Điều khoản sử dụng này.
        </span>
      </div>
    </div>
  );
}
