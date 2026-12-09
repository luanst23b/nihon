import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ProPaywallCard({
  title = "Bạn đã sẵn sàng mở khóa toàn bộ lộ trình N5 → N1?",
  description = "Nâng cấp Haru Pro 1 lần duy nhất qua VietQR — không tự động gia hạn — mở khóa toàn bộ 80 bài N5 → N1, luyện nghe, đối thoại AI 3D và 89 bộ đề thi JLPT.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-[26px] border border-[#dfcfad] bg-gradient-to-br from-[#faf6eb] via-[#f6f0e1] to-[#edf3eb] p-6 shadow-[0_14px_34px_-18px_rgba(120,96,50,0.22)] sm:p-8">
      <div className="inline-flex items-center gap-1.5 rounded-full border border-[#e5d5b0] bg-white px-3 py-1 text-[10px] font-bold tracking-wider text-[#966a1d] uppercase shadow-2xs">
        HARU PRO · MINH BẠCH THEO PHÁP LUẬT VN
      </div>
      <h3 className="mt-3 text-xl font-bold text-[#1a231c]">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-[#525b54]">{description}</p>
      <ul className="mt-4 space-y-2 text-sm text-[#313b33]">
        <li className="flex items-center gap-2">
          <Check className="h-4 w-4 text-[#26563e]" />
          Trọn bộ 80 bài JLPT N5 → N1 kèm audio luyện nghe &amp; 1.116 Kanji
        </li>
        <li className="flex items-center gap-2">
          <Check className="h-4 w-4 text-[#26563e]" />
          1.595 bài tập ngữ pháp giải thích chi tiết &amp; 89 đề thi JLPT
        </li>
        <li className="flex items-center gap-2">
          <Check className="h-4 w-4 text-[#26563e]" />
          Đối thoại giọng nói trực tiếp 1–1 cùng Haru Sensei AI
        </li>
      </ul>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Link href="/pricing">
          <Button size="lg">
            <Sparkles className="h-4 w-4" />
            Xem bảng giá &amp; nâng cấp →
          </Button>
        </Link>
        <Link
          href="/terms"
          className="text-xs font-medium text-[#626b63] underline-offset-2 hover:text-[#26563e] hover:underline"
        >
          Từ 99.000đ · Điều khoản &amp; Hoàn tiền
        </Link>
      </div>
    </div>
  );
}
