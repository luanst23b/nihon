import type { JlptLevel } from '@/src/types';

export interface VideoWordToken {
  text: string;
  reading?: string;
  role: "N" | "V" | "Adj" | "Part" | "Aux" | "Expr";
  meaningVi: string;
  conjugatableWord?: string;
}

export interface VideoSentenceLine {
  id: string;
  timeLabel: string;
  timeSec: number;
  speaker: string;
  gender: "female" | "male";
  jpRuby: string;
  romaji: string;
  vi: string;
  tokens: VideoWordToken[];
  grammarPoint: {
    pattern: string;
    formulaVi: string;
    explanationVi: string;
    tipVi: string;
  };
}

export interface VideoQuizQuestion {
  id: string;
  questionVi: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
}

export interface VideoEpisode {
  id: string;
  slug: string;
  level: JlptLevel;
  episodeNo: number;
  titleVi: string;
  titleJp: string;
  sceneLabel: string;
  backdropImage: string;
  durationLabel: string;
  summaryVi: string;
  sampleYoutubeNote: string;
  lines: VideoSentenceLine[];
  comprehensionQuiz: VideoQuizQuestion[];
}

export const ROLE_META: Record<
  VideoWordToken["role"],
  { label: string; cls: string }
> = {
  N: { label: "Danh từ", cls: "border-[#c4d5e8] bg-[#eef4fa] text-[#1f3a5f]" },
  V: { label: "Động từ", cls: "border-[#b5d8c9] bg-[#e9f5ef] text-[#1e6b52]" },
  Adj: { label: "Tính từ", cls: "border-[#ecd49c] bg-[#fff8e6] text-[#9f6a16]" },
  Part: { label: "Trợ từ", cls: "border-[#f2c4be] bg-[#fff2f0] text-[#c9372c]" },
  Aux: { label: "Trợ động từ", cls: "border-[#f2c6d7] bg-[#fff3f7] text-[#b83260]" },
  Expr: { label: "Cụm cố định", cls: "border-[#e5dac5] bg-[#faf5ea] text-[#5c636a]" },
};

export const VIDEO_LEVEL_META: Record<
  JlptLevel,
  {
    kanji: string;
    titleVi: string;
    badgeCls: string;
    descriptionVi: string;
  }
> = {
  N5: {
    kanji: "初",
    titleVi: "Sơ cấp N5 · Giao tiếp Sinh tồn",
    badgeCls: "border-[#b5d8c9] bg-[#e9f5ef] text-[#1e6b52]",
    descriptionVi: "Đặt món, hỏi đường, mua sắm, giờ giấc và thói quen hằng ngày.",
  },
  N4: {
    kanji: "基",
    titleVi: "Sơ trung cấp N4 · Đời sống & Làm thêm",
    badgeCls: "border-[#ecd49c] bg-[#fff8e6] text-[#9f6a16]",
    descriptionVi: "Làm thêm Konbini, khám bệnh, thuê trọ, từ chối khéo và kể trải nghiệm.",
  },
  N3: {
    kanji: "中",
    titleVi: "Trung cấp N3 · Công sở & Văn hóa Nhật",
    badgeCls: "border-[#c4d5e8] bg-[#eef4fa] text-[#1f3a5f]",
    descriptionVi: "Họp sáng, Honne–Tatemae, xử lý khiếu nại, chia sẻ quan điểm tự nhiên.",
  },
  N2: {
    kanji: "上",
    titleVi: "Trung cao cấp N2 · Kinh doanh & Xã hội",
    badgeCls: "border-[#f2c4be] bg-[#fff2f0] text-[#c9372c]",
    descriptionVi: "Phỏng vấn, đàm phán hợp đồng, đánh giá KPI, nghị luận vấn đề xã hội.",
  },
  N1: {
    kanji: "極",
    titleVi: "Cao cấp N1 · Diễn thuyết & Học thuật",
    badgeCls: "border-[#dec5f0] bg-[#f6effd] text-[#6d28d9]",
    descriptionVi: "Thẩm mỹ Wabi-Sabi, kinh tế vĩ mô, đạo đức AI, pháp lý & văn học cận đại.",
  },
};

