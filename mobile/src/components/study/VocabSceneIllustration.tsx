import React, { useMemo } from 'react';
import { Image, View } from 'react-native';
import {
  Character3DArtwork,
  type Character3DKind,
  Scene3DDioramaArtwork,
} from '@/src/components/study/Haru3DCharacters';
import { Haru3DShowcase } from '@/src/components/study/Haru3DShowcase';
import { Text } from '@/src/components/ui';
import { useHaruTheme } from '@/src/theme/tokens';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const RAMEN_3D_ART = require('../../../assets/images/3d/scene-ramen-dining.jpg') as number;
// eslint-disable-next-line @typescript-eslint/no-require-imports
const KYOTO_MATSURI_3D_ART = require('../../../assets/images/3d/scene-kyoto-matsuri.jpg') as number;
// eslint-disable-next-line @typescript-eslint/no-require-imports
const STUDENT_BOY_3D_ART = require('../../../assets/images/3d/char-student-boy.jpg') as number;
// eslint-disable-next-line @typescript-eslint/no-require-imports
const HARU_CHIBI_3D_ART = require('../../../assets/images/haru-sensei-chibi.jpg') as number;
// eslint-disable-next-line @typescript-eslint/no-require-imports
const FUJI_3D_ART = require('../../../assets/images/japan-hero-fuji.webp') as number;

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

const COMPACT_CHARACTER_MAP: Record<SceneThemeId, Character3DKind> = {
  food: 'chef',
  travel: 'traveler',
  study: 'student-girl',
  time: 'office',
  nature: 'kimono',
  people: 'friends',
  home: 'kimono',
  shop: 'chef',
  work: 'office',
  health: 'doctor',
  emotion: 'friends',
  grammar: 'samurai',
};

function renderCompact3DVisual(sceneId: SceneThemeId) {
  if (sceneId === 'study') {
    return (
      <Image
        source={STUDENT_BOY_3D_ART}
        style={{ width: 52, height: 52, borderRadius: 14 }}
        resizeMode="cover"
      />
    );
  }
  if (sceneId === 'food') {
    return (
      <Image
        source={RAMEN_3D_ART}
        style={{ width: 52, height: 52, borderRadius: 14 }}
        resizeMode="cover"
      />
    );
  }
  if (sceneId === 'grammar') {
    return (
      <Image
        source={HARU_CHIBI_3D_ART}
        style={{ width: 52, height: 52, borderRadius: 14 }}
        resizeMode="cover"
      />
    );
  }
  return <Character3DArtwork kind={COMPACT_CHARACTER_MAP[sceneId]} size={44} />;
}

function renderCard3DVisual(sceneId: SceneThemeId) {
  switch (sceneId) {
    case 'food':
      return (
        <Image
          source={RAMEN_3D_ART}
          style={{ width: '100%', height: '100%' }}
          resizeMode="cover"
        />
      );
    case 'travel':
      return (
        <Image
          source={KYOTO_MATSURI_3D_ART}
          style={{ width: '100%', height: '100%' }}
          resizeMode="cover"
        />
      );
    case 'nature':
      return (
        <Image
          source={FUJI_3D_ART}
          style={{ width: '100%', height: '100%' }}
          resizeMode="cover"
        />
      );
    case 'study':
      return <Scene3DDioramaArtwork scene="study-desk" width={320} height={116} />;
    case 'shop':
      return <Scene3DDioramaArtwork scene="shop-counter" width={320} height={116} />;
    case 'home':
      return <Scene3DDioramaArtwork scene="cozy-home" width={320} height={116} />;
    case 'time':
      return <Scene3DDioramaArtwork scene="time-clock" width={320} height={116} />;
    case 'grammar':
      return <Scene3DDioramaArtwork scene="grammar-tower" width={320} height={116} />;
    case 'work':
      return (
        <View
          style={{
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-evenly',
            backgroundColor: '#EAF0F7',
            paddingHorizontal: 14,
          }}
        >
          <Character3DArtwork kind="office" size={90} />
          <Image
            source={STUDENT_BOY_3D_ART}
            style={{ width: 82, height: 82, borderRadius: 41 }}
            resizeMode="cover"
          />
        </View>
      );
    case 'health':
      return (
        <View
          style={{
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-evenly',
            backgroundColor: '#E7F6F0',
            paddingHorizontal: 14,
          }}
        >
          <Character3DArtwork kind="doctor" size={92} />
          <Character3DArtwork kind="traveler" size={82} />
        </View>
      );
    case 'people':
      return (
        <View
          style={{
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-evenly',
            backgroundColor: '#FAF2E6',
            paddingHorizontal: 14,
          }}
        >
          <Image
            source={STUDENT_BOY_3D_ART}
            style={{ width: 84, height: 84, borderRadius: 42 }}
            resizeMode="cover"
          />
          <Character3DArtwork kind="student-girl" size={86} />
          <Character3DArtwork kind="friends" size={76} />
        </View>
      );
    case 'emotion':
    default:
      return <Scene3DDioramaArtwork scene="emotion-joy" width={320} height={116} />;
  }
}

/**
 * Illustrated 3D Japanese Washi & Human Diorama component matched to vocabulary/grammar semantics.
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
          borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)',
          overflow: 'hidden',
        }}
      >
        {renderCompact3DVisual(scene.id)}
      </View>
    );
  }

  return (
    <View
      style={{
        borderRadius: 18,
        backgroundColor: bg,
        padding: 10,
        borderWidth: 1,
        borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)',
        gap: 9,
      }}
    >
      <Haru3DShowcase height={112} compact>
        {renderCard3DVisual(scene.id)}
      </Haru3DShowcase>

      <View className="flex-row items-center gap-2.5 px-1">
        <View
          style={{
            width: 34,
            height: 34,
            borderRadius: 17,
            backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : '#FFFFFF',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <Character3DArtwork
            kind={COMPACT_CHARACTER_MAP[scene.id]}
            size={32}
          />
        </View>
        <View className="flex-1 gap-0.5">
          <Text
            className="font-sans-bold text-[10px] uppercase tracking-wider"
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
    </View>
  );
}
