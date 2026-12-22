import React, { useMemo } from 'react';
import { View } from 'react-native';
import Svg, {
  Circle,
  Ellipse,
  Line,
  Path,
  Polygon,
  Rect,
} from 'react-native-svg';
import { Text } from '@/src/components/ui';
import { useHaruTheme } from '@/src/theme/tokens';

export type SceneThemeId =
  | 'nature'
  | 'food'
  | 'travel'
  | 'study'
  | 'time'
  | 'people'
  | 'home'
  | 'shop'
  | 'work'
  | 'emotion'
  | 'health'
  | 'grammar';

interface SceneDescriptor {
  id: SceneThemeId;
  labelVi: string;
  bgLight: string;
  bgDark: string;
  accent: string;
  secondary: string;
  keywords: RegExp;
}

function buildTopicRegex(viWords: string[], jaKanji: string): RegExp {
  const escaped = viWords.map((w) =>
    w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
  );
  const viPart = `(?:^|[^a-zA-ZÀ-ỹ])(?:${escaped.join('|')})(?=[^a-zA-ZÀ-ỹ]|$)`;
  const jaPart = jaKanji ? `[${jaKanji}]` : '';
  return new RegExp(jaPart ? `${viPart}|${jaPart}` : viPart, 'i');
}

const SCENE_DESCRIPTORS: SceneDescriptor[] = [
  {
    id: 'food',
    labelVi: 'Ẩm thực & Bàn ăn',
    bgLight: '#FFF3E8',
    bgDark: '#2E2118',
    accent: '#C83E37',
    secondary: '#1F5E4B',
    keywords: buildTopicRegex(
      [
        'ăn', 'uống', 'cơm', 'món', 'trà', 'cà phê', 'bánh', 'thịt', 'cá',
        'rau', 'quả', 'táo', 'trái cây', 'nước', 'bia', 'rượu', 'sữa', 'bữa',
        'nấu', 'ngon', 'cay', 'ngọt', 'nhà hàng', 'quán', 'bát', 'đũa',
        'tách', 'lẩu', 'ramen', 'sushi', 'bento', 'ẩm thực',
      ],
      '食飲飯茶魚肉水酒',
    ),
  },
  {
    id: 'travel',
    labelVi: 'Di chuyển & Điểm đến',
    bgLight: '#EAF3F8',
    bgDark: '#172630',
    accent: '#1E5F6E',
    secondary: '#C83E37',
    keywords: buildTopicRegex(
      [
        'đi', 'đến', 'về', 'tàu', 'ga', 'xe', 'máy bay', 'đường', 'phố',
        'sân bay', 'du lịch', 'chuyến', 'bản đồ', 'vé', 'trạm', 'cảng',
        'khách sạn', 'bên phải', 'bên trái', 'thẳng', 'gần', 'xa', 'tàu điện',
      ],
      '行来帰駅電車道旅東京右左',
    ),
  },
  {
    id: 'study',
    labelVi: 'Học tập & Sách vở',
    bgLight: '#E8F2EE',
    bgDark: '#162921',
    accent: '#1F5E4B',
    secondary: '#A67532',
    keywords: buildTopicRegex(
      [
        'học', 'đọc', 'viết', 'sách', 'vở', 'bút', 'từ điển', 'bài', 'trường',
        'lớp', 'thi', 'kiểm tra', 'chữ', 'tiếng', 'ngôn ngữ', 'hiểu', 'nhớ',
        'quên', 'hỏi', 'trả lời', 'dạy', 'tốt nghiệp', 'nghiên cứu',
      ],
      '学読書本語文字教校試',
    ),
  },
  {
    id: 'time',
    labelVi: 'Thời gian & Nhịp sống',
    bgLight: '#FDF6E4',
    bgDark: '#2C2414',
    accent: '#A67532',
    secondary: '#1F5E4B',
    keywords: buildTopicRegex(
      [
        'giờ', 'phút', 'giây', 'ngày', 'tuần', 'tháng', 'năm', 'hôm nay',
        'ngày mai', 'hôm qua', 'sáng', 'trưa', 'chiều', 'tối', 'đêm', 'thứ',
        'lịch', 'hẹn', 'sớm', 'muộn', 'nhanh', 'chậm', 'mỗi ngày',
      ],
      '時分日週月年今朝昼夜早',
    ),
  },
  {
    id: 'nature',
    labelVi: 'Thiên nhiên & Bốn mùa',
    bgLight: '#FDEFF0',
    bgDark: '#2B1B1D',
    accent: '#D05A6E',
    secondary: '#1F5E4B',
    keywords: buildTopicRegex(
      [
        'núi', 'sông', 'biển', 'hồ', 'rừng', 'cây', 'hoa', 'anh đào', 'lá',
        'trời', 'mây', 'nắng', 'mưa', 'gió', 'tuyết', 'nóng', 'lạnh', 'ấm',
        'mát', 'mùa xuân', 'mùa hạ', 'mùa thu', 'mùa đông', 'trăng', 'sao',
      ],
      '山川海花木天気雨雪春夏秋冬',
    ),
  },
  {
    id: 'people',
    labelVi: 'Con người & Giao tiếp',
    bgLight: '#F4EFE6',
    bgDark: '#26211B',
    accent: '#745333',
    secondary: '#C83E37',
    keywords: buildTopicRegex(
      [
        'tôi', 'bạn', 'anh', 'chị', 'em', 'bố', 'mẹ', 'gia đình', 'con',
        'bạn bè', 'giáo viên', 'học sinh', 'sinh viên', 'bác sĩ', 'nhân viên',
        'người', 'tên', 'tuổi', 'chào', 'tạm biệt', 'cảm ơn', 'xin lỗi',
        'gặp', 'nói', 'nghe',
      ],
      '人私友先生父母家族名話聞',
    ),
  },
  {
    id: 'home',
    labelVi: 'Nhà cửa & Sinh hoạt',
    bgLight: '#EEF3EA',
    bgDark: '#1C2519',
    accent: '#3F6A4A',
    secondary: '#A67532',
    keywords: buildTopicRegex(
      [
        'nhà', 'phòng', 'căn phòng', 'cửa', 'bàn', 'ghế', 'giường', 'tủ',
        'bếp', 'tắm', 'ngủ', 'thức', 'dậy', 'mặc', 'quần áo', 'giày', 'mũ',
        'kính', 'chìa khóa', 'túi', 'đèn', 'sạch', 'bẩn', 'rộng', 'hẹp',
      ],
      '家部屋寝起着',
    ),
  },
  {
    id: 'shop',
    labelVi: 'Mua sắm & Tài chính',
    bgLight: '#FFF6E8',
    bgDark: '#2C2317',
    accent: '#B36B1B',
    secondary: '#1F5E4B',
    keywords: buildTopicRegex(
      [
        'mua', 'mua sắm', 'bán', 'tiền', 'yên', 'đồng', 'giá', 'đắt', 'rẻ',
        'miễn phí', 'cửa hàng', 'siêu thị', 'chợ', 'thẻ', 'thanh toán',
        'tặng', 'nhận', 'cho', 'mượn', 'trả', 'mới', 'cũ',
      ],
      '売買円高安店新古',
    ),
  },
  {
    id: 'work',
    labelVi: 'Công việc & Sự nghiệp',
    bgLight: '#EAEFF6',
    bgDark: '#19222E',
    accent: '#2B5B84',
    secondary: '#1F5E4B',
    keywords: buildTopicRegex(
      [
        'công ty', 'việc', 'công việc', 'làm', 'họp', 'dự án', 'báo cáo',
        'tài liệu', 'máy tính', 'điện thoại', 'email', 'gửi', 'giám đốc',
        'đồng nghiệp', 'khách hàng', 'bận', 'rảnh', 'nghỉ', 'kinh tế', 'xã hội',
      ],
      '会社仕事',
    ),
  },
  {
    id: 'health',
    labelVi: 'Sức khỏe & Cơ thể',
    bgLight: '#EAF6F2',
    bgDark: '#152A24',
    accent: '#1E7A5F',
    secondary: '#C83E37',
    keywords: buildTopicRegex(
      [
        'khỏe', 'bệnh', 'bệnh viện', 'ốm', 'đau', 'thuốc', 'đầu', 'mắt',
        'tai', 'miệng', 'tay', 'chân', 'bụng', 'lưng', 'mệt', 'tập thể dục',
        'chạy', 'bơi', 'chơi',
      ],
      '体病院薬目手足元',
    ),
  },
  {
    id: 'emotion',
    labelVi: 'Cảm xúc & Suy nghĩ',
    bgLight: '#FCEEF1',
    bgDark: '#2D1A21',
    accent: '#C83E37',
    secondary: '#A67532',
    keywords: buildTopicRegex(
      [
        'thích', 'yêu', 'ghét', 'vui', 'vui vẻ', 'buồn', 'cười', 'khóc',
        'giận', 'lo', 'sợ', 'ngạc nhiên', 'hy vọng', 'ước', 'cố', 'quyết tâm',
        'suy nghĩ', 'cảm thấy', 'tuyệt', 'giỏi', 'kém', 'khó', 'dễ',
      ],
      '好嫌楽思考心',
    ),
  },
];

export function detectSceneDescriptor(
  hintText: string,
  kind: 'vocab' | 'grammar' = 'vocab',
): SceneDescriptor {
  const clean = hintText.trim();
  for (const desc of SCENE_DESCRIPTORS) {
    if (desc.keywords.test(clean)) {
      return desc;
    }
  }
  return kind === 'grammar'
    ? {
        id: 'grammar',
        labelVi: 'Cấu trúc Ngữ pháp',
        bgLight: '#EFF6F3',
        bgDark: '#162922',
        accent: '#1F5E4B',
        secondary: '#C83E37',
        keywords: /.*/,
      }
    : {
        id: 'nature',
        labelVi: 'Từ vựng Washi',
        bgLight: '#F4EFE6',
        bgDark: '#25211B',
        accent: '#C83E37',
        secondary: '#1F5E4B',
        keywords: /.*/,
      };
}

function SceneArtwork({
  scene,
  size,
}: {
  scene: SceneDescriptor;
  size: number;
}) {
  const a = scene.accent;
  const s = scene.secondary;

  switch (scene.id) {
    case 'food':
      // Japanese Ramen Bowl + Rising Steam + Chopsticks
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Path
            d="M22 16 C20 12 24 10 22 6 M32 15 C30 11 34 9 32 5 M42 16 C40 12 44 10 42 6"
            stroke={a}
            strokeWidth={2.2}
            strokeLinecap="round"
            fill="none"
            opacity={0.75}
          />
          <Line
            x1={16}
            y1={24}
            x2={50}
            y2={20}
            stroke={s}
            strokeWidth={2.6}
            strokeLinecap="round"
          />
          <Line
            x1={18}
            y1={28}
            x2={51}
            y2={25}
            stroke={s}
            strokeWidth={2.2}
            strokeLinecap="round"
            opacity={0.85}
          />
          <Path
            d="M12 31 H52 C52 44 43 52 32 52 C21 52 12 44 12 31 Z"
            fill={a}
          />
          <Rect x={22} y={51} width={20} height={5} rx={2.5} fill={s} />
          <Circle cx={25} cy={38} r={4} fill="#FFFFFF" opacity={0.9} />
          <Circle cx={25} cy={38} r={1.8} fill="#F2AE30" />
        </Svg>
      );

    case 'travel':
      // Torii Gate + Horizon Sun
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Circle cx={44} cy={20} r={9} fill="#F3C15A" opacity={0.7} />
          <Path
            d="M10 17 Q32 22 54 17"
            stroke={a}
            strokeWidth={4.2}
            strokeLinecap="round"
            fill="none"
          />
          <Line
            x1={15}
            y1={26}
            x2={49}
            y2={26}
            stroke={a}
            strokeWidth={3}
            strokeLinecap="round"
          />
          <Line
            x1={21}
            y1={20}
            x2={19}
            y2={53}
            stroke={a}
            strokeWidth={3.8}
            strokeLinecap="round"
          />
          <Line
            x1={43}
            y1={20}
            x2={45}
            y2={53}
            stroke={a}
            strokeWidth={3.8}
            strokeLinecap="round"
          />
          <Line
            x1={32}
            y1={19}
            x2={32}
            y2={26}
            stroke={a}
            strokeWidth={3}
          />
          <Path
            d="M8 53 Q32 48 56 53"
            stroke={s}
            strokeWidth={2.5}
            strokeLinecap="round"
            fill="none"
          />
        </Svg>
      );

    case 'study':
      // Open Book + Fountain/Calligraphy Nib
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Path
            d="M12 18 C12 15 24 14 32 20 C40 14 52 15 52 18 V46 C52 44 40 43 32 49 C24 43 12 44 12 46 Z"
            fill="#FFFFFF"
            stroke={a}
            strokeWidth={2.6}
            strokeLinejoin="round"
          />
          <Line x1={32} y1={20} x2={32} y2={49} stroke={a} strokeWidth={2.2} />
          <Line
            x1={17}
            y1={26}
            x2={27}
            y2={26}
            stroke={s}
            strokeWidth={2.2}
            strokeLinecap="round"
          />
          <Line
            x1={17}
            y1={32}
            x2={26}
            y2={32}
            stroke={s}
            strokeWidth={2.2}
            strokeLinecap="round"
            opacity={0.75}
          />
          <Line
            x1={37}
            y1={26}
            x2={47}
            y2={26}
            stroke={s}
            strokeWidth={2.2}
            strokeLinecap="round"
          />
          <Line
            x1={37}
            y1={32}
            x2={46}
            y2={32}
            stroke={s}
            strokeWidth={2.2}
            strokeLinecap="round"
            opacity={0.75}
          />
          <Circle cx={48} cy={14} r={5} fill="#C83E37" opacity={0.85} />
        </Svg>
      );

    case 'time':
      // Japanese Minimalist Clock + Moon Accent
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Circle
            cx={32}
            cy={32}
            r={20}
            fill="#FFFFFF"
            stroke={a}
            strokeWidth={3}
          />
          <Circle cx={32} cy={32} r={2.8} fill={s} />
          <Line
            x1={32}
            y1={32}
            x2={32}
            y2={20}
            stroke={s}
            strokeWidth={3}
            strokeLinecap="round"
          />
          <Line
            x1={32}
            y1={32}
            x2={42}
            y2={36}
            stroke={a}
            strokeWidth={2.6}
            strokeLinecap="round"
          />
          <Circle cx={32} cy={16} r={1.6} fill={a} />
          <Circle cx={32} cy={48} r={1.6} fill={a} />
          <Circle cx={16} cy={32} r={1.6} fill={a} />
          <Circle cx={48} cy={32} r={1.6} fill={a} />
        </Svg>
      );

    case 'people':
      // Two Dialogue Figures + Speech Dot
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Circle cx={24} cy={24} r={7.5} fill={a} />
          <Path
            d="M12 49 C12 39 36 39 36 49 Z"
            fill={a}
            opacity={0.9}
          />
          <Circle cx={43} cy={27} r={6} fill={s} />
          <Path
            d="M34 49 C34 41 52 41 52 49 Z"
            fill={s}
            opacity={0.9}
          />
          <Rect x={26} y={10} width={22} height={11} rx={5.5} fill="#FFFFFF" stroke={s} strokeWidth={1.8} />
          <Circle cx={33} cy={15.5} r={1.4} fill={s} />
          <Circle cx={37} cy={15.5} r={1.4} fill={s} />
          <Circle cx={41} cy={15.5} r={1.4} fill={s} />
        </Svg>
      );

    case 'home':
      // Japanese Roof House + Warm Steaming Window
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Path
            d="M10 31 L32 13 L54 31"
            stroke={a}
            strokeWidth={4}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <Rect
            x={17}
            y={30}
            width={30}
            height={22}
            rx={3}
            fill="#FFFFFF"
            stroke={a}
            strokeWidth={2.5}
          />
          <Rect x={27} y={37} width={10} height={15} rx={2} fill={s} />
          <Circle cx={49} cy={17} r={4.5} fill="#F2B94B" opacity={0.85} />
        </Svg>
      );

    case 'shop':
      // Furoshiki / Shopping Bag + Yen Coin
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Path
            d="M23 23 V18 C23 13 41 13 41 18 V23"
            stroke={a}
            strokeWidth={3}
            strokeLinecap="round"
            fill="none"
          />
          <Rect x={14} y={22} width={36} height={30} rx={6} fill={a} />
          <Circle cx={32} cy={37} r={8.5} fill="#FFF7E2" />
          <Path
            d="M28 33 L32 37.5 L36 33 M32 37.5 V42.5 M28.5 39 H35.5"
            stroke={s}
            strokeWidth={2}
            strokeLinecap="round"
            fill="none"
          />
        </Svg>
      );

    case 'work':
      // Briefcase + Rising Spark Bar
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Path
            d="M24 22 V17 C24 15 40 15 40 17 V22"
            stroke={a}
            strokeWidth={2.8}
            fill="none"
          />
          <Rect x={12} y={22} width={40} height={28} rx={5} fill={a} />
          <Line x1={12} y1={33} x2={52} y2={33} stroke="#FFFFFF" strokeWidth={2} opacity={0.75} />
          <Rect x={29} y={30} width={6} height={6} rx={1.5} fill="#F5C469" />
        </Svg>
      );

    case 'health':
      // Botanical Shield + Heartbeat
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Path
            d="M32 12 L49 18 V32 C49 43 41 50 32 53 C23 50 15 43 15 32 V18 Z"
            fill="#FFFFFF"
            stroke={a}
            strokeWidth={2.8}
          />
          <Path
            d="M20 33 H26 L29 25 L34 40 L37 33 H44"
            stroke={s}
            strokeWidth={2.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </Svg>
      );

    case 'emotion':
      // Origami Heart + Warm Glow
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Path
            d="M32 50 C18 40 12 31 12 23 C12 16.5 17 12 23 12 C27 12 30.2 14.2 32 17.5 C33.8 14.2 37 12 41 12 C47 12 52 16.5 52 23 C52 31 46 40 32 50 Z"
            fill={a}
          />
          <Circle cx={23} cy={22} r={3.5} fill="#FFFFFF" opacity={0.45} />
          <Circle cx={49} cy={14} r={3} fill={s} opacity={0.7} />
        </Svg>
      );

    case 'grammar':
      // Kyoto Lantern + Connected Clause Dots
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Line x1={32} y1={8} x2={32} y2={15} stroke={s} strokeWidth={2.5} />
          <Rect x={24} y={14} width={16} height={4} rx={2} fill={s} />
          <Ellipse cx={32} cy={33} rx={14} ry={16} fill={s} opacity={0.92} />
          <Line x1={19} y1={27} x2={45} y2={27} stroke="#FFFFFF" strokeWidth={1.6} opacity={0.5} />
          <Line x1={18} y1={33} x2={46} y2={33} stroke="#FFFFFF" strokeWidth={1.6} opacity={0.5} />
          <Line x1={19} y1={39} x2={45} y2={39} stroke="#FFFFFF" strokeWidth={1.6} opacity={0.5} />
          <Rect x={25} y={48} width={14} height={4} rx={2} fill={s} />
          <Circle cx={32} cy={33} r={5} fill="#FFFFFF" opacity={0.9} />
          <Circle cx={32} cy={33} r={2.2} fill={a} />
        </Svg>
      );

    case 'nature':
    default:
      // Mount Fuji + Snow Cap + Red Rising Sun + Sakura Petal
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Circle cx={46} cy={18} r={7.5} fill="#E05A4F" opacity={0.88} />
          <Polygon points="8,50 26,20 38,20 56,50" fill={s} />
          <Polygon
            points="21,28 26,20 38,20 43,28 36,25 32,29 28,25"
            fill="#FFFFFF"
          />
          <Ellipse
            cx={16}
            cy={18}
            rx={3.2}
            ry={5.5}
            fill="#F4B6BE"
            transform="rotate(28 16 18)"
          />
          <Ellipse
            cx={51}
            cy={34}
            rx={2.8}
            ry={5}
            fill="#F4B6BE"
            transform="rotate(-24 51 34)"
          />
        </Svg>
      );
  }
}

/**
 * Illustrated Japanese Washi visual scene component matched automatically to vocabulary/grammar semantics.
 * Supports `compact` (for vocabulary cards) and `card` (for flashcards & SRS review).
 */
export function VocabSceneIllustration({
  hintText,
  kind = 'vocab',
  variant = 'card',
}: {
  hintText: string;
  kind?: 'vocab' | 'grammar';
  variant?: 'compact' | 'card';
}) {
  const { isDark } = useHaruTheme();
  const scene = useMemo(
    () => detectSceneDescriptor(hintText, kind),
    [hintText, kind],
  );
  const bg = isDark ? scene.bgDark : scene.bgLight;

  if (variant === 'compact') {
    return (
      <View
        style={{
          width: 52,
          height: 52,
          borderRadius: 15,
          backgroundColor: bg,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: 1,
          borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)',
        }}
      >
        <SceneArtwork scene={scene} size={38} />
      </View>
    );
  }

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        borderRadius: 16,
        backgroundColor: bg,
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderWidth: 1,
        borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)',
      }}
    >
      <View
        style={{
          width: 52,
          height: 52,
          borderRadius: 26,
          backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : '#FFFFFF',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <SceneArtwork scene={scene} size={42} />
      </View>
      <View className="flex-1 gap-0.5">
        <Text
          className="font-sans-bold text-[11px] uppercase tracking-wider"
          style={{ color: scene.accent }}
        >
          Hình ảnh gợi nhớ
        </Text>
        <Text
          numberOfLines={1}
          className="font-sans-bold text-sm"
          style={{ color: isDark ? '#F3EFE6' : '#1C1917' }}
        >
          {scene.labelVi}
        </Text>
      </View>
    </View>
  );
}

