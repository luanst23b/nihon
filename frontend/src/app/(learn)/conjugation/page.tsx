import { buildPublicMetadata } from "@/lib/site-config";
import { ConjugationStudioClient } from "./ConjugationStudioClient";

export const metadata = buildPublicMetadata({
  title: "Chia thể Động từ, Tính từ & Trợ từ Tiếng Nhật",
  description:
    "Phòng thực hành chia 14 thể Động từ (Nhóm I, II, III), 9 dạng Tính từ い / な, Danh từ, phòng luyện chia thể chống bẫy JLPT và cẩm nang Trợ từ, Số đếm, Kính ngữ.",
  path: "/conjugation",
});

export default function ConjugationPage() {
  return <ConjugationStudioClient />;
}

