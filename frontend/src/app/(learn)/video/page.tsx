import { buildPublicMetadata } from "@/lib/site-config";
import { VideoImmersionClient } from "./VideoImmersionClient";

export const metadata = buildPublicMetadata({
  title: "Học Tiếng Nhật Qua Video Song Ngữ & Phân Tích Ngữ Pháp Từng Câu",
  description:
    "Khung xem 50 video hội thoại song ngữ Nhật–Việt (10 tập mỗi cấp N5, N4, N3, N2, N1) kèm Furigana, tách từng từ vựng/trợ từ và giải thích chi tiết ngữ pháp từng câu.",
  path: "/video",
});

export default function VideoPage() {
  return <VideoImmersionClient />;
}
