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
        <span className="rounded-full border border-[#cfe0cb] bg-[#e9f0e7] px-3 py-1 text-[11px] font-bold text-[#26563e]">
          Phiên bản hiệu lực: VN-2026 · Cập nhật 2026
        </span>
      </div>

      {/* Legal Header */}
      <div className="relative overflow-hidden rounded-[26px] border border-[#25553d]/30 bg-gradient-to-br from-[#183a29] via-[#24533c] to-[#2e6649] p-6 text-white shadow-[0_18px_40px_-20px_rgba(24,58,41,0.5)] sm:p-8">
        <div className="haru-washi-dots pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold tracking-wider text-emerald-100 uppercase">
            <Scale className="h-3.5 w-3.5 text-[#f4cf88]" />
            Chính sách người dùng &amp; Pháp lý Việt Nam
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Điều khoản sử dụng, Quyền riêng tư &amp; Chính sách lưu trữ dữ liệu
          </h1>
          <p className="max-w-2xl text-xs leading-relaxed text-white/85 sm:text-sm">
            Văn bản này công bố đầy đủ Điều khoản sử dụng, Chính sách quyền riêng
            tư, Cơ chế xin phép thu thập dữ liệu, Quyền xóa tài khoản, Nguồn bản
            quyền học liệu và Thông tin hỗ trợ theo Luật Giao dịch điện tử 2023,
            Luật Bảo vệ quyền lợi người tiêu dùng 2023, Nghị định 52/2013/NĐ-CP
            (NĐ 85/2021/NĐ-CP) và Nghị định 13/2023/NĐ-CP.
          </p>
        </div>
      </div>

      {/* Section 1: Hỗ trợ & Vận hành */}
      <Card id="support">
        <CardHeader className="border-b border-[#efeae0] pb-3">
          <CardTitle className="flex items-center gap-2 text-base text-[#1a231c]">
            <Mail className="h-4.5 w-4.5 text-[#26563e]" />
            1. Thông tin vận hành &amp; Liên hệ hỗ trợ
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5 pt-4 text-xs leading-relaxed text-[#454d46] sm:text-sm">
          <p>
            • <strong>Nền tảng học tập:</strong> <strong>Haru Japanese</strong>{" "}
            — hệ thống tự học tiếng Nhật JLPT N5 → N1, luyện Kanji 3D theo bộ thủ,
            Flashcard SRS và trợ lý học tập AI.
          </p>
          <p>
            • <strong>Kênh tiếp nhận hỗ trợ &amp; khiếu nại chính thức:</strong>{" "}
            Email hỗ trợ{" "}
            <a
              href="mailto:support@harujapanese.vn"
              className="font-semibold text-[#26563e] underline"
            >
              support@harujapanese.vn
            </a>{" "}
            (thời gian phản hồi tối đa trong vòng 24 giờ làm việc) hoặc gửi yêu
            cầu trực tiếp trong trang{" "}
            <Link
              href="/settings"
              className="font-semibold text-[#26563e] underline"
            >
              Cài đặt tài khoản
            </Link>
            .
          </p>
          <p>
            • <strong>Trạng thái cung cấp dịch vụ hiện tại:</strong> Mở đăng ký
            tài khoản miễn phí cho tất cả người học truy cập lộ trình N5 → N1, làm
            bài tập và luyện Kanji. Cổng thu phí <strong>Haru Pro</strong> chỉ
            mở lại khi hoàn tất rà soát đầy đủ nghĩa vụ kinh doanh, thuế và thông
            báo TMĐT theo pháp luật Việt Nam.
          </p>
        </CardContent>
      </Card>

      {/* Section 2: Điều khoản sử dụng */}
      <Card id="terms">
        <CardHeader className="border-b border-[#efeae0] pb-3">
          <CardTitle className="flex items-center gap-2 text-base text-[#1a231c]">
            <FileText className="h-4.5 w-4.5 text-[#26563e]" />
            2. Điều khoản sử dụng
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5 pt-4 text-xs leading-relaxed text-[#454d46] sm:text-sm">
          <p>
            • Người học đăng ký tài khoản miễn phí có trách nhiệm bảo mật mật
            khẩu và thông tin đăng nhập cá nhân; không sử dụng công cụ tự động tấn
            công, cào dữ liệu hàng loạt hoặc spam API hệ thống.
          </p>
          <p>
            • Hệ thống có quyền áp dụng giới hạn tần suất (rate limit) hợp lý đối
            với API AI và phát âm nhằm bảo vệ ổn định máy chủ cho toàn bộ người
            học.
          </p>
          <p>
            • Mọi nội dung bình luận bài học và tương tác AI cần tuân thủ chuẩn
            mực văn minh, không phát tán nội dung trái pháp luật Việt Nam.
          </p>
        </CardContent>
      </Card>

      {/* Section 3: Quyền riêng tư & Cơ chế xin phép */}
      <Card id="privacy">
        <CardHeader className="border-b border-[#efeae0] pb-3">
          <CardTitle className="flex items-center gap-2 text-base text-[#1a231c]">
            <Database className="h-4.5 w-4.5 text-[#26563e]" />
            3. Chính sách quyền riêng tư &amp; Cơ chế xin phép (NĐ 13/2023/NĐ-CP)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5 pt-4 text-xs leading-relaxed text-[#454d46] sm:text-sm">
          <p>
            • <strong>Cơ chế xin phép rõ ràng (Opt-in):</strong> Tại màn hình{" "}
            <Link
              href="/register"
              className="font-semibold text-[#26563e] underline"
            >
              Đăng ký tài khoản
            </Link>{" "}
            và trong mục <em>Hồ sơ nhớ</em> của hộp thoại Haru AI, hệ thống chỉ
            thu thập dữ liệu sau khi bạn chủ động đánh dấu đồng ý hoặc trực tiếp
            cung cấp thông tin.
          </p>
          <p>
            • <strong>Dữ liệu thu thập &amp; Mục đích:</strong> (i) Email &amp;
            tên hiển thị để xác thực đăng nhập; (ii) Lịch sử bài học, SRS và bài
            kiểm tra để lưu tiến độ; (iii) Tên gọi, tuổi, nơi ở, quê quán (hoàn
            toàn tùy chọn) chỉ dùng để cá nhân hóa hội thoại và ví dụ tiếng Nhật
            với Haru AI.
          </p>
          <p>
            • <strong>Cam kết không chia sẻ trái phép:</strong> Haru{" "}
            <strong>không bán, cho thuê hoặc chia sẻ</strong> dữ liệu cá nhân
            của người học cho bên thứ ba phục vụ quảng cáo. Mật khẩu được băm một
            chiều bằng thuật toán <code className="font-mono">bcrypt</code>.
          </p>
        </CardContent>
      </Card>

      {/* Section 4: Chính sách lưu trữ & Xóa tài khoản */}
      <Card id="account-deletion">
        <CardHeader className="border-b border-[#efeae0] pb-3">
          <CardTitle className="flex items-center gap-2 text-base text-[#1a231c]">
            <Trash2 className="h-4.5 w-4.5 text-[#26563e]" />
            4. Chính sách lưu trữ &amp; Xóa tài khoản vĩnh viễn
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5 pt-4 text-xs leading-relaxed text-[#454d46] sm:text-sm">
          <p>
            • Dữ liệu học tập được lưu trữ trong suốt thời gian tài khoản hoạt
            động để bảo toàn tiến độ ôn tập SRS và chuỗi học tập của bạn.
          </p>
          <p>
            • <strong>Quyền xóa hồ sơ AI:</strong> Bạn có thể xóa ngay Tên,
            Tuổi, Nơi ở, Quê quán và Ghi chú AI bất kỳ lúc nào trong hộp thoại
            Haru AI (nút <em>Xóa bộ nhớ</em>) hoặc ở trang{" "}
            <Link
              href="/settings"
              className="font-semibold text-[#26563e] underline"
            >
              Cài đặt
            </Link>
            .
          </p>
          <p>
            • <strong>Quyền xóa tài khoản vĩnh viễn:</strong> Bất kỳ lúc nào,
            người học có thể vào{" "}
            <Link
              href="/settings"
              className="font-semibold text-[#26563e] underline"
            >
              Cài đặt tài khoản → Xóa tài khoản vĩnh viễn
            </Link>{" "}
            để xóa sạch tài khoản cùng toàn bộ lịch sử học tập, thẻ SRS, bài
            làm kiểm tra, bình luận và hồ sơ cá nhân khỏi cơ sở dữ liệu ngay lập
            tức.
          </p>
        </CardContent>
      </Card>

      {/* Section 5: Bản quyền học liệu, KanjiVG CC BY-SA 3.0 & TTS */}
      <Card id="copyright">
        <CardHeader className="border-b border-[#efeae0] pb-3">
          <CardTitle className="flex items-center gap-2 text-base text-[#1a231c]">
            <BadgeCheck className="h-4.5 w-4.5 text-[#26563e]" />
            5. Bản quyền học liệu, Ghi nguồn KanjiVG &amp; Giọng đọc TTS
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5 pt-4 text-xs leading-relaxed text-[#454d46] sm:text-sm">
          <p>
            • <strong>Ghi nguồn dữ liệu nét Kanji (CC BY-SA 3.0):</strong> Dữ
            liệu tọa độ nét vẽ chữ Hán trên trang{" "}
            <Link
              href="/kanji"
              className="font-semibold text-[#26563e] underline"
            >
              Kanji 3D
            </Link>{" "}
            sử dụng dữ liệu nguồn mở{" "}
            <a
              href="https://kanjivg.tagaini.net/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#26563e] underline"
            >
              KanjiVG
            </a>{" "}
            (© Ulrich Apel) phát hành theo giấy phép{" "}
            <a
              href="https://creativecommons.org/licenses/by-sa/3.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#26563e] underline"
            >
              CC BY-SA 3.0
            </a>
            . Phần dữ liệu dẫn xuất tương ứng tuân thủ điều kiện ghi nguồn và
            chia sẻ tương tự.
          </p>
          <p>
            • <strong>Học liệu &amp; Câu hỏi tự biên soạn:</strong> Toàn bộ 80
            bài học JLPT N5 → N1, 2.190 từ vựng thông dụng, 400 cấu trúc ngữ pháp
            chuẩn JLPT, 1.116 chữ Kanji (58 bộ thủ Khang Hy), 1.595 bài tập và
            89 bộ đề kiểm tra trên nền tảng được Haru xây dựng, giải thích và
            tổng hợp phục vụ tự học —{" "}
            <strong>không sao chép nội dung hay audio độc quyền</strong> từ bất
            kỳ bộ sách bản quyền thương mại nào.
          </p>
          <p>
            • <strong>Giọng đọc TTS:</strong> Phát âm dùng bộ tổng hợp giọng nói
            trình duyệt (<code className="font-mono">Web Speech API</code>) kết
            hợp máy chủ TTS có bộ nhớ đệm và kiểm soát lưu lượng; trước khi
            thương mại hóa mở rộng sẽ chuyển đổi sang gói TTS API thương mại
            chính thức được cấp phép đầy đủ.
          </p>
        </CardContent>
      </Card>

      {/* Section 6: Quy định Thanh toán Pro & Hoàn tiền */}
      <Card id="payment">
        <CardHeader className="border-b border-[#efeae0] pb-3">
          <CardTitle className="flex items-center gap-2 text-base text-[#1a231c]">
            <RefreshCw className="h-4.5 w-4.5 text-[#26563e]" />
            6. Chính sách Thanh toán Haru Pro &amp; Hoàn tiền (khi kích hoạt)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5 pt-4 text-xs leading-relaxed text-[#454d46] sm:text-sm">
          <p>
            • <strong>Chỉ mở thu phí sau khi rà soát đầy đủ pháp lý:</strong>{" "}
            Thanh toán gói Pro chỉ được mở sau khi đơn vị vận hành hoàn tất đăng
            ký kinh doanh, nghĩa vụ thuế và thông báo TMĐT theo NĐ 52/2013 &amp;
            NĐ 85/2021.
          </p>
          <p>
            • Khi mở thanh toán: mọi giá gói niêm yết bằng VNĐ (không tự động gia
            hạn ngầm), người mua có quyền hủy đơn <code className="font-mono">PENDING</code>{" "}
            bất kỳ lúc nào và được hoàn tiền 100% trong 3–5 ngày làm việc nếu
            chuyển nhầm/trùng hoặc lỗi hệ thống vượt quá 72 giờ.
          </p>
        </CardContent>
      </Card>

      <div className="flex items-center gap-2 rounded-2xl border border-[#e4dfd1] bg-[#faf8f2] p-4 text-xs text-[#526053]">
        <ShieldCheck className="h-4 w-4 shrink-0 text-[#26563e]" />
        <span>
          Bằng việc đăng ký hoặc tiếp tục sử dụng nền tảng Haru Japanese, bạn xác
          nhận đã đọc và đồng ý với các chính sách nêu trên.
        </span>
      </div>
    </div>
  );
}
