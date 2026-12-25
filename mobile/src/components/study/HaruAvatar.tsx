import React from 'react';
import { Image, View } from 'react-native';
import Svg, {
  Circle,
  Ellipse,
  Path,
  Polygon,
  Rect,
} from 'react-native-svg';
import {
  Character3DArtwork,
  type Character3DKind,
} from '@/src/components/study/Haru3DCharacters';
import { Text } from '@/src/components/ui';
import { useHaruTheme } from '@/src/theme/tokens';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const HARU_CHIBI_ART = require('../../../assets/images/haru-sensei-chibi.jpg') as number;
// eslint-disable-next-line @typescript-eslint/no-require-imports
const HARU_STUDENT_BOY_ART = require('../../../assets/images/3d/char-student-boy.jpg') as number;

export interface AvatarPreset {
  id: string;
  uri: string;
  label: string;
  bgLight: string;
}

export const HARU_AVATAR_PRESETS: AvatarPreset[] = [
  { id: 'chibi', uri: 'haru-preset://chibi', label: 'Haru Sensei 3D', bgLight: '#FCEAE7' },
  { id: 'student-m', uri: 'haru-preset://student-m', label: 'Nam Sinh 3D', bgLight: '#E8F2EE' },
  { id: 'student-f', uri: 'haru-preset://student-f', label: 'Nữ Sinh Sakura', bgLight: '#FCECF1' },
  { id: 'samurai', uri: 'haru-preset://samurai', label: 'Samurai Học Giả', bgLight: '#E5F2EB' },
  { id: 'chef', uri: 'haru-preset://chef', label: 'Đầu Bếp Ramen', bgLight: '#FFF2E4' },
  { id: 'kimono', uri: 'haru-preset://kimono', label: 'Yukata Anh Đào', bgLight: '#FDECF2' },
  { id: 'traveler', uri: 'haru-preset://traveler', label: 'Du Khách 3D', bgLight: '#EAF4FC' },
  { id: 'office', uri: 'haru-preset://office', label: 'Công Sở Tokyo', bgLight: '#EBF1F8' },
  { id: 'shiba', uri: 'haru-preset://shiba', label: 'Shiba Sensei', bgLight: '#FDF1DD' },
  { id: 'kitsune', uri: 'haru-preset://kitsune', label: 'Kitsune', bgLight: '#FFF0EC' },
  { id: 'daruma', uri: 'haru-preset://daruma', label: 'Daruma May Mắn', bgLight: '#FCE8E6' },
  { id: 'maneki', uri: 'haru-preset://maneki', label: 'Mèo Chiêu Tài', bgLight: '#FDF5DE' },
  { id: 'fuji', uri: 'haru-preset://fuji', label: 'Phú Sĩ', bgLight: '#EAF3FA' },
  { id: 'torii', uri: 'haru-preset://torii', label: 'Cổng Torii', bgLight: '#E8F2EE' },
];

const CHAR_3D_PRESET_MAP: Record<string, Character3DKind> = {
  'student-f': 'student-girl',
  samurai: 'samurai',
  chef: 'chef',
  kimono: 'kimono',
  traveler: 'traveler',
  office: 'office',
  doctor: 'doctor',
  friends: 'friends',
};

/**
 * Automatically maps dialogue speaker names to appropriate 3D Japanese character avatars.
 */
export function resolveSpeakerAvatarUri(
  speaker: string,
  sideIndex = 0,
): string {
  const s = speaker.toLowerCase();
  if (/sensei|giáo viên|thầy|cô giáo|haru|先生/.test(s)) {
    return 'haru-preset://chibi';
  }
  if (/nhân viên|đầu bếp|chủ quán|bán hàng|店員|店長/.test(s)) {
    return 'haru-preset://chef';
  }
  if (/bác sĩ|y tá|医者/.test(s)) {
    return 'haru-preset://doctor';
  }
  if (/giám đốc|trưởng phòng|công ty|nhân viên vp|bạn đồng nghiệp|社員|部長/.test(s)) {
    return 'haru-preset://office';
  }
  if (/sakura|linh|mai|lan|hoa|yumi|karina|maria|sato|yamada|kimura|mẹ|chị|em gái|さくら|佐藤|山田/.test(s)) {
    return 'haru-preset://student-f';
  }
  if (/minh|nam|miller|tanaka|suzuki|yamamoto|anh|bố|ông|ミラー|田中|鈴木/.test(s)) {
    return 'haru-preset://student-m';
  }
  if (/khách|du lịch|hành khách|客/.test(s)) {
    return 'haru-preset://traveler';
  }
  return sideIndex % 2 === 1
    ? 'haru-preset://student-f'
    : 'haru-preset://student-m';
}

function PresetSvg({ presetId, size }: { presetId: string; size: number }) {
  const charKind = CHAR_3D_PRESET_MAP[presetId];
  if (charKind) {
    return <Character3DArtwork kind={charKind} size={size} />;
  }
  switch (presetId) {
    case 'shiba':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Circle cx={32} cy={32} r={32} fill="#FDF1DD" />
          <Polygon points="14,24 19,9 28,19" fill="#D87D32" />
          <Polygon points="50,24 45,9 36,19" fill="#D87D32" />
          <Circle cx={32} cy={35} r={19} fill="#E69244" />
          <Ellipse cx={32} cy={41} rx={14} ry={12} fill="#FFF7EA" />
          <Path d="M 22 30 Q 25 27 28 30" stroke="#1C1917" strokeWidth={2.4} fill="none" strokeLinecap="round" />
          <Path d="M 36 30 Q 39 27 42 30" stroke="#1C1917" strokeWidth={2.4} fill="none" strokeLinecap="round" />
          <Circle cx={20} cy={36} r={3} fill="#F29B9B" opacity={0.8} />
          <Circle cx={44} cy={36} r={3} fill="#F29B9B" opacity={0.8} />
          <Ellipse cx={32} cy={37} rx={2.8} ry={2} fill="#1C1917" />
          <Path d="M 27 42 Q 32 47 37 42" stroke="#1C1917" strokeWidth={2} fill="none" strokeLinecap="round" />
        </Svg>
      );
    case 'kitsune':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Circle cx={32} cy={32} r={32} fill="#FFF0EC" />
          <Polygon points="13,26 17,9 28,20" fill="#D64933" />
          <Polygon points="51,26 47,9 36,20" fill="#D64933" />
          <Ellipse cx={32} cy={37} rx={19} ry={16} fill="#FFFFFF" stroke="#E5C8C0" strokeWidth={1.5} />
          <Path d="M 19 31 L 26 33" stroke="#C83E37" strokeWidth={2.8} strokeLinecap="round" />
          <Path d="M 45 31 L 38 33" stroke="#C83E37" strokeWidth={2.8} strokeLinecap="round" />
          <Circle cx={25} cy={37} r={2.2} fill="#1C1917" />
          <Circle cx={39} cy={37} r={2.2} fill="#1C1917" />
          <Circle cx={32} cy={41} r={2} fill="#C83E37" />
          <Path d="M 28 45 Q 32 48 36 45" stroke="#1C1917" strokeWidth={1.8} fill="none" strokeLinecap="round" />
        </Svg>
      );
    case 'daruma':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Circle cx={32} cy={32} r={32} fill="#FCE8E6" />
          <Circle cx={32} cy={34} r={20} fill="#C83E37" />
          <Ellipse cx={32} cy={31} rx={13} ry={9.5} fill="#FFF8EE" />
          <Circle cx={27} cy={31} r={2.4} fill="#1C1917" />
          <Circle cx={37} cy={31} r={2.4} fill="#1C1917" />
          <Path d="M 23 26 L 29 27 M 35 27 L 41 26" stroke="#1C1917" strokeWidth={2} strokeLinecap="round" />
          <Path d="M 25 45 L 39 45" stroke="#D99B26" strokeWidth={3} strokeLinecap="round" />
        </Svg>
      );
    case 'maneki':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Circle cx={32} cy={32} r={32} fill="#FDF5DE" />
          <Polygon points="15,24 19,10 28,20" fill="#F29B9B" />
          <Polygon points="49,24 45,10 36,20" fill="#F29B9B" />
          <Circle cx={32} cy={36} r={18} fill="#FFFFFF" stroke="#E6D7BE" strokeWidth={1.5} />
          <Rect x={20} y={48} width={24} height={5} rx={2.5} fill="#C83E37" />
          <Circle cx={32} cy={52} r={4.5} fill="#D99B26" />
          <Path d="M 22 33 Q 25 30 28 33" stroke="#1C1917" strokeWidth={2.2} fill="none" strokeLinecap="round" />
          <Path d="M 36 33 Q 39 30 42 33" stroke="#1C1917" strokeWidth={2.2} fill="none" strokeLinecap="round" />
          <Circle cx={32} cy={37} r={2} fill="#E06377" />
        </Svg>
      );
    case 'sakura':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Circle cx={32} cy={32} r={32} fill="#FCECF1" />
          {[0, 72, 144, 216, 288].map((deg) => (
            <Path
              key={deg}
              d="M 32 32 C 25 22 25 13 32 10 C 39 13 39 22 32 32 Z"
              fill="#EE96AE"
              transform={`rotate(${deg} 32 32)`}
            />
          ))}
          <Circle cx={32} cy={32} r={5.5} fill="#FFF2B2" />
        </Svg>
      );
    case 'fuji':
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Circle cx={32} cy={32} r={32} fill="#EAF3FA" />
          <Circle cx={48} cy={17} r={6} fill="#D94B43" />
          <Polygon points="8,50 27,22 37,22 56,50" fill="#1E4B6E" />
          <Polygon points="24,27 27,22 37,22 40,27 35,29 32,26 28,29" fill="#FFFFFF" />
        </Svg>
      );
    case 'torii':
    default:
      return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
          <Circle cx={32} cy={32} r={32} fill="#E8F2EE" />
          <Path d="M 10 21 Q 32 25 54 21 L 52 26 Q 32 29 12 26 Z" fill="#C83E37" />
          <Rect x={15} y={31} width={34} height={4} rx={2} fill="#C83E37" />
          <Rect x={20} y={25} width={5} height={26} rx={2} fill="#A9302A" />
          <Rect x={39} y={25} width={5} height={26} rx={2} fill="#A9302A" />
          <Rect x={29} y={25} width={6} height={7} fill="#1C1917" />
        </Svg>
      );
  }
}

export function HaruAvatar({
  avatarUrl,
  name,
  size = 48,
  borderColor,
}: {
  avatarUrl?: string | null;
  name?: string | null;
  size?: number;
  borderColor?: string;
}) {
  const { tokens } = useHaruTheme();
  const radius = size / 2;
  const ringStyle = {
    width: size,
    height: size,
    borderRadius: radius,
    overflow: 'hidden' as const,
    borderWidth: borderColor ? 2 : 1,
    borderColor: borderColor ?? tokens.border,
    backgroundColor: tokens.primaryTint,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  };

  if (avatarUrl === 'haru-preset://chibi') {
    return (
      <View style={ringStyle}>
        <Image
          source={HARU_CHIBI_ART}
          style={{ width: size, height: size }}
          resizeMode="cover"
        />
      </View>
    );
  }

  if (avatarUrl === 'haru-preset://student-m') {
    return (
      <View style={ringStyle}>
        <Image
          source={HARU_STUDENT_BOY_ART}
          style={{ width: size, height: size }}
          resizeMode="cover"
        />
      </View>
    );
  }

  if (avatarUrl && avatarUrl.startsWith('haru-preset://')) {
    const presetId = avatarUrl.replace('haru-preset://', '');
    return (
      <View style={ringStyle}>
        <PresetSvg presetId={presetId} size={size} />
      </View>
    );
  }

  if (
    avatarUrl &&
    (avatarUrl.startsWith('data:image/') || avatarUrl.startsWith('https://'))
  ) {
    return (
      <View style={ringStyle}>
        <Image
          source={{ uri: avatarUrl }}
          style={{ width: size, height: size }}
          resizeMode="cover"
        />
      </View>
    );
  }

  const initial = name?.trim()?.charAt(0)?.toUpperCase() || '春';
  return (
    <View style={[ringStyle, { backgroundColor: tokens.accent }]}>
      <Text
        className="font-sans-bold text-white"
        style={{ fontSize: Math.max(14, Math.round(size * 0.42)) }}
      >
        {initial}
      </Text>
    </View>
  );
}

