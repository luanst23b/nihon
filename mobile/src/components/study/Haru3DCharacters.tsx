import React, { useId } from 'react';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  Line,
  LinearGradient,
  Path,
  Polygon,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

export type Character3DKind =
  | 'student-girl'
  | 'samurai'
  | 'chef'
  | 'kimono'
  | 'office'
  | 'doctor'
  | 'traveler'
  | 'friends';

export type Diorama3DKind =
  | 'study-desk'
  | 'shop-counter'
  | 'cozy-home'
  | 'emotion-joy'
  | 'time-clock'
  | 'grammar-tower'
  | 'gate-runner';

/**
 * High-detail 3D-shaded stylized Japanese human & mascot illustrations rendered cleanly via SVG gradients.
 */
export function Character3DArtwork({
  kind,
  size = 64,
}: {
  kind: Character3DKind;
  size?: number;
}) {
  const rawUid = useId();
  const uid = rawUid.replace(/[^a-zA-Z0-9_-]/g, '');

  const skinGrad = `skin-${uid}`;
  const hairGrad = `hair-${uid}`;
  const clothGrad = `cloth-${uid}`;
  const bgGrad = `bg-${uid}`;
  const goldGrad = `gold-${uid}`;

  switch (kind) {
    case 'student-girl':
      return (
        <Svg width={size} height={size} viewBox="0 0 80 80">
          <Defs>
            <RadialGradient id={bgGrad} cx="45%" cy="35%" r="65%">
              <Stop offset="0%" stopColor="#FFF7F3" />
              <Stop offset="100%" stopColor="#F9E3DD" />
            </RadialGradient>
            <RadialGradient id={skinGrad} cx="40%" cy="35%" r="65%">
              <Stop offset="0%" stopColor="#FFE8D6" />
              <Stop offset="75%" stopColor="#F7CBB2" />
              <Stop offset="100%" stopColor="#E6B296" />
            </RadialGradient>
            <LinearGradient id={hairGrad} x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0%" stopColor="#5D4236" />
              <Stop offset="50%" stopColor="#3B2720" />
              <Stop offset="100%" stopColor="#261712" />
            </LinearGradient>
            <LinearGradient id={clothGrad} x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor="#FFFFFF" />
              <Stop offset="100%" stopColor="#EDE4D5" />
            </LinearGradient>
          </Defs>
          <Circle cx={40} cy={40} r={40} fill={`url(#${bgGrad})`} />
          <Ellipse cx={40} cy={72} rx={22} ry={5} fill="#C9A89C" opacity={0.35} />
          {/* Cardigan Shoulders */}
          <Path
            d="M 16 74 C 16 57 27 52 40 52 C 53 52 64 57 64 74 Z"
            fill={`url(#${clothGrad})`}
            stroke="#D6CAB8"
            strokeWidth={1.2}
          />
          <Path d="M 32 52 L 40 61 L 48 52 Z" fill="#1F5E4B" />
          {/* Back Hair */}
          <Path
            d="M 18 39 C 18 18 62 18 62 39 L 61 54 C 55 56 48 54 40 54 C 32 54 25 56 19 54 Z"
            fill={`url(#${hairGrad})`}
          />
          {/* Face */}
          <Circle cx={40} cy={37} r={17} fill={`url(#${skinGrad})`} />
          {/* Cheeks */}
          <Ellipse cx={29} cy={41} rx={3.5} ry={2.2} fill="#F28D97" opacity={0.65} />
          <Ellipse cx={51} cy={41} rx={3.5} ry={2.2} fill="#F28D97" opacity={0.65} />
          {/* Eyes with 3D Catchlights */}
          <Circle cx={33} cy={37} r={2.8} fill="#251A16" />
          <Circle cx={47} cy={37} r={2.8} fill="#251A16" />
          <Circle cx={32} cy={36} r={1.1} fill="#FFFFFF" />
          <Circle cx={46} cy={36} r={1.1} fill="#FFFFFF" />
          <Path d="M 36 44 Q 40 48 44 44" stroke="#B65B54" strokeWidth={2} fill="none" strokeLinecap="round" />
          {/* Front Bangs & Gloss */}
          <Path
            d="M 22 33 C 23 16 57 16 58 33 C 51 25 45 27 40 31 C 35 27 29 25 22 33 Z"
            fill={`url(#${hairGrad})`}
          />
          <Path
            d="M 28 23 Q 40 19 52 24"
            stroke="#8B6858"
            strokeWidth={2.2}
            fill="none"
            strokeLinecap="round"
            opacity={0.7}
          />
          {/* Sakura Hairpin */}
          <Circle cx={53} cy={27} r={4.2} fill="#F285A2" />
          <Circle cx={53} cy={27} r={1.6} fill="#FFF2B2" />
          {/* Held Flashcard */}
          <Rect x={46} y={56} width={16} height={14} rx={3} fill="#1F5E4B" transform="rotate(-8 54 63)" />
          <Rect x={48} y={58} width={12} height={10} rx={2} fill="#FAF8F4" transform="rotate(-8 54 63)" />
        </Svg>
      );

    case 'samurai':
      return (
        <Svg width={size} height={size} viewBox="0 0 80 80">
          <Defs>
            <RadialGradient id={bgGrad} cx="45%" cy="35%" r="65%">
              <Stop offset="0%" stopColor="#EFF7F3" />
              <Stop offset="100%" stopColor="#D7EAE1" />
            </RadialGradient>
            <RadialGradient id={skinGrad} cx="40%" cy="35%" r="65%">
              <Stop offset="0%" stopColor="#FFE7D4" />
              <Stop offset="100%" stopColor="#E6B294" />
            </RadialGradient>
            <LinearGradient id={clothGrad} x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0%" stopColor="#2A7A61" />
              <Stop offset="100%" stopColor="#144435" />
            </LinearGradient>
            <LinearGradient id={hairGrad} x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor="#3B3A42" />
              <Stop offset="100%" stopColor="#17171B" />
            </LinearGradient>
          </Defs>
          <Circle cx={40} cy={40} r={40} fill={`url(#${bgGrad})`} />
          {/* Hakama Kimono Body */}
          <Path d="M 15 74 C 15 56 26 51 40 51 C 54 51 65 56 65 74 Z" fill={`url(#${clothGrad})`} />
          <Path d="M 30 51 L 40 66 L 50 51" fill="none" stroke="#F4EFE6" strokeWidth={3} />
          {/* Topknot */}
          <Ellipse cx={40} cy={14} rx={7} ry={6} fill={`url(#${hairGrad})`} />
          {/* Head & Hair */}
          <Circle cx={40} cy={36} r={17} fill={`url(#${skinGrad})`} />
          <Path d="M 22 33 C 22 17 58 17 58 33 C 51 26 30 26 22 33 Z" fill={`url(#${hairGrad})`} />
          {/* Crimson Headband */}
          <Rect x={22} y={24} width={36} height={5} rx={2.5} fill="#C83E37" />
          <Circle cx={40} cy={26.5} r={2.2} fill="#F5C45A" />
          {/* Determined Bright Eyes */}
          <Path d="M 29 33 L 36 35" stroke="#1C1917" strokeWidth={2.2} strokeLinecap="round" />
          <Path d="M 51 33 L 44 35" stroke="#1C1917" strokeWidth={2.2} strokeLinecap="round" />
          <Circle cx={33} cy={38} r={2.6} fill="#1C1917" />
          <Circle cx={47} cy={38} r={2.6} fill="#1C1917" />
          <Circle cx={32.2} cy={37} r={1} fill="#FFFFFF" />
          <Circle cx={46.2} cy={37} r={1} fill="#FFFFFF" />
          <Path d="M 35 45 Q 40 48 45 45" stroke="#A6524C" strokeWidth={2} fill="none" strokeLinecap="round" />
          {/* Calligraphy Brush */}
          <Line x1={57} y1={72} x2={64} y2={48} stroke="#8D5A34" strokeWidth={3.5} strokeLinecap="round" />
          <Polygon points="62,49 67,41 67,50" fill="#1C1917" />
        </Svg>
      );

    case 'chef':
      return (
        <Svg width={size} height={size} viewBox="0 0 80 80">
          <Defs>
            <RadialGradient id={bgGrad} cx="45%" cy="35%" r="65%">
              <Stop offset="0%" stopColor="#FFF6EC" />
              <Stop offset="100%" stopColor="#FBE0C6" />
            </RadialGradient>
            <RadialGradient id={skinGrad} cx="40%" cy="35%" r="65%">
              <Stop offset="0%" stopColor="#FFE8D6" />
              <Stop offset="100%" stopColor="#E6B294" />
            </RadialGradient>
            <LinearGradient id={clothGrad} x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor="#FFFFFF" />
              <Stop offset="100%" stopColor="#E5EAEF" />
            </LinearGradient>
          </Defs>
          <Circle cx={40} cy={40} r={40} fill={`url(#${bgGrad})`} />
          <Path d="M 16 74 C 16 57 26 51 40 51 C 54 51 64 57 64 74 Z" fill={`url(#${clothGrad})`} />
          <Path d="M 30 51 L 40 64 L 50 51" fill="none" stroke="#1F5E4B" strokeWidth={3.2} />
          <Circle cx={40} cy={35} r={16.5} fill={`url(#${skinGrad})`} />
          <Path d="M 23 30 C 24 16 56 16 57 30 Z" fill="#2A211C" />
          {/* Hachimaki Chef Band */}
          <Rect x={23} y={24} width={34} height={5.5} rx={2.5} fill="#FFFFFF" stroke="#C83E37" strokeWidth={1.2} />
          <Circle cx={40} cy={26.7} r={2.2} fill="#C83E37" />
          {/* Happy Squint Smile Eyes */}
          <Path d="M 29 36 Q 33 32 37 36" stroke="#231B16" strokeWidth={2.4} fill="none" strokeLinecap="round" />
          <Path d="M 43 36 Q 47 32 51 36" stroke="#231B16" strokeWidth={2.4} fill="none" strokeLinecap="round" />
          <Ellipse cx={29} cy={40} rx={3.2} ry={2} fill="#F28D97" opacity={0.7} />
          <Ellipse cx={51} cy={40} rx={3.2} ry={2} fill="#F28D97" opacity={0.7} />
          <Path d="M 34 42 Q 40 48 46 42" stroke="#C83E37" strokeWidth={2.2} fill="#FFE6E2" strokeLinecap="round" />
          {/* Steaming Ramen Bowl Held */}
          <Path d="M 25 60 H 55 C 55 70 48 75 40 75 C 32 75 25 70 25 60 Z" fill="#C83E37" />
          <Rect x={32} y={59} width={16} height={3} rx={1.5} fill="#F7D57E" />
          <Line x1={38} y1={55} x2={56} y2={52} stroke="#6E4427" strokeWidth={2} strokeLinecap="round" />
        </Svg>
      );

    case 'kimono':
      return (
        <Svg width={size} height={size} viewBox="0 0 80 80">
          <Defs>
            <RadialGradient id={bgGrad} cx="45%" cy="35%" r="65%">
              <Stop offset="0%" stopColor="#FFF1F5" />
              <Stop offset="100%" stopColor="#FAD5E2" />
            </RadialGradient>
            <RadialGradient id={skinGrad} cx="40%" cy="35%" r="65%">
              <Stop offset="0%" stopColor="#FFF0E4" />
              <Stop offset="100%" stopColor="#F2C0AA" />
            </RadialGradient>
            <LinearGradient id={clothGrad} x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0%" stopColor="#F48AA8" />
              <Stop offset="100%" stopColor="#D65279" />
            </LinearGradient>
          </Defs>
          <Circle cx={40} cy={40} r={40} fill={`url(#${bgGrad})`} />
          {/* Wagasa Parasol behind */}
          <Path d="M 8 36 Q 28 16 48 36 Z" fill="#C83E37" opacity={0.9} />
          <Circle cx={40} cy={17} r={7.5} fill="#251C19" />
          <Path d="M 16 74 C 16 56 26 51 40 51 C 54 51 64 56 64 74 Z" fill={`url(#${clothGrad})`} />
          <Rect x={26} y={62} width={28} height={8} rx={3} fill="#E6AE35" />
          <Path d="M 30 51 L 40 62 L 50 51" fill="none" stroke="#FFFFFF" strokeWidth={3} />
          <Circle cx={40} cy={36} r={16.5} fill={`url(#${skinGrad})`} />
          <Path d="M 22 33 C 22 17 58 17 58 33 C 51 25 44 26 40 30 C 36 26 29 25 22 33 Z" fill="#251C19" />
          <Circle cx={48} cy={22} r={4.5} fill="#F8A8C0" />
          <Circle cx={48} cy={22} r={1.8} fill="#FFF2B2" />
          <Circle cx={33} cy={37} r={2.6} fill="#1C1917" />
          <Circle cx={47} cy={37} r={2.6} fill="#1C1917" />
          <Circle cx={32.2} cy={36} r={1} fill="#FFFFFF" />
          <Circle cx={46.2} cy={36} r={1} fill="#FFFFFF" />
          <Path d="M 36 44 Q 40 47 44 44" stroke="#D15674" strokeWidth={2} fill="none" strokeLinecap="round" />
        </Svg>
      );

    case 'office':
      return (
        <Svg width={size} height={size} viewBox="0 0 80 80">
          <Defs>
            <RadialGradient id={bgGrad} cx="45%" cy="35%" r="65%">
              <Stop offset="0%" stopColor="#EFF4FA" />
              <Stop offset="100%" stopColor="#D4E2F1" />
            </RadialGradient>
            <RadialGradient id={skinGrad} cx="40%" cy="35%" r="65%">
              <Stop offset="0%" stopColor="#FFE8D6" />
              <Stop offset="100%" stopColor="#E6B294" />
            </RadialGradient>
            <LinearGradient id={clothGrad} x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0%" stopColor="#325D88" />
              <Stop offset="100%" stopColor="#1B3654" />
            </LinearGradient>
          </Defs>
          <Circle cx={40} cy={40} r={40} fill={`url(#${bgGrad})`} />
          <Path d="M 16 74 C 16 56 26 51 40 51 C 54 51 64 56 64 74 Z" fill={`url(#${clothGrad})`} />
          <Polygon points="33,51 47,51 40,68" fill="#FFFFFF" />
          <Polygon points="38,53 42,53 43,66 40,69 37,66" fill="#C83E37" />
          <Circle cx={40} cy={35} r={16.5} fill={`url(#${skinGrad})`} />
          <Path d="M 23 32 C 23 16 57 16 57 32 C 50 24 38 22 23 32 Z" fill="#2A262D" />
          <Circle cx={33} cy={36} r={2.5} fill="#1C1917" />
          <Circle cx={47} cy={36} r={2.5} fill="#1C1917" />
          <Circle cx={32.2} cy={35} r={0.9} fill="#FFFFFF" />
          <Circle cx={46.2} cy={35} r={0.9} fill="#FFFFFF" />
          <Path d="M 35 43 Q 40 46 45 43" stroke="#9C564C" strokeWidth={2} fill="none" strokeLinecap="round" />
          {/* Briefcase */}
          <Rect x={48} y={59} width={18} height={13} rx={3} fill="#7B4C2A" />
          <Rect x={54} y={56} width={6} height={4} rx={1.5} fill="none" stroke="#5A341A" strokeWidth={2} />
        </Svg>
      );

    case 'doctor':
      return (
        <Svg width={size} height={size} viewBox="0 0 80 80">
          <Defs>
            <RadialGradient id={bgGrad} cx="45%" cy="35%" r="65%">
              <Stop offset="0%" stopColor="#ECFAF5" />
              <Stop offset="100%" stopColor="#CFECE3" />
            </RadialGradient>
            <RadialGradient id={skinGrad} cx="40%" cy="35%" r="65%">
              <Stop offset="0%" stopColor="#FFE8D6" />
              <Stop offset="100%" stopColor="#E6B294" />
            </RadialGradient>
          </Defs>
          <Circle cx={40} cy={40} r={40} fill={`url(#${bgGrad})`} />
          <Path d="M 16 74 C 16 56 26 51 40 51 C 54 51 64 56 64 74 Z" fill="#FFFFFF" stroke="#D2E0DC" strokeWidth={1.2} />
          <Polygon points="34,51 46,51 40,67" fill="#1E7A5F" />
          <Path d="M 28 53 C 28 65 52 65 52 53" fill="none" stroke="#5A6B78" strokeWidth={2.5} strokeLinecap="round" />
          <Circle cx={52} cy={63} r={4} fill="#D99B26" />
          <Circle cx={40} cy={35} r={16.5} fill={`url(#${skinGrad})`} />
          <Path d="M 23 32 C 23 16 57 16 57 32 C 50 25 32 25 23 32 Z" fill="#322825" />
          <Circle cx={33} cy={36} r={2.5} fill="#1C1917" />
          <Circle cx={47} cy={36} r={2.5} fill="#1C1917" />
          <Circle cx={32.2} cy={35} r={0.9} fill="#FFFFFF" />
          <Circle cx={46.2} cy={35} r={0.9} fill="#FFFFFF" />
          <Path d="M 35 43 Q 40 46 45 43" stroke="#B65B54" strokeWidth={2} fill="none" strokeLinecap="round" />
          <Circle cx={40} cy={17} r={5} fill="#FFFFFF" stroke="#C83E37" strokeWidth={1.2} />
          <Path d="M 38 17 H 42 M 40 15 V 19" stroke="#C83E37" strokeWidth={1.6} />
        </Svg>
      );

    case 'traveler':
      return (
        <Svg width={size} height={size} viewBox="0 0 80 80">
          <Defs>
            <RadialGradient id={bgGrad} cx="45%" cy="35%" r="65%">
              <Stop offset="0%" stopColor="#EEF7FC" />
              <Stop offset="100%" stopColor="#D3E8F6" />
            </RadialGradient>
            <RadialGradient id={skinGrad} cx="40%" cy="35%" r="65%">
              <Stop offset="0%" stopColor="#FFE8D6" />
              <Stop offset="100%" stopColor="#E6B294" />
            </RadialGradient>
            <LinearGradient id={goldGrad} x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0%" stopColor="#F6D585" />
              <Stop offset="100%" stopColor="#D49C3B" />
            </LinearGradient>
          </Defs>
          <Circle cx={40} cy={40} r={40} fill={`url(#${bgGrad})`} />
          <Path d="M 16 74 C 16 56 26 51 40 51 C 54 51 64 56 64 74 Z" fill="#1F5E4B" />
          <Path d="M 28 53 Q 40 60 52 53" stroke="#C83E37" strokeWidth={5} fill="none" strokeLinecap="round" />
          <Circle cx={40} cy={38} r={16} fill={`url(#${skinGrad})`} />
          {/* Straw Sun Hat */}
          <Ellipse cx={40} cy={25} rx={26} ry={6.5} fill={`url(#${goldGrad})`} />
          <Path d="M 24 24 C 26 11 54 11 56 24 Z" fill={`url(#${goldGrad})`} />
          <Rect x={24} y={20} width={32} height={3.5} rx={1.5} fill="#C83E37" />
          <Circle cx={33} cy={38} r={2.5} fill="#1C1917" />
          <Circle cx={47} cy={38} r={2.5} fill="#1C1917" />
          <Circle cx={32.2} cy={37} r={0.9} fill="#FFFFFF" />
          <Circle cx={46.2} cy={37} r={0.9} fill="#FFFFFF" />
          <Path d="M 35 44 Q 40 48 45 44" stroke="#B65B54" strokeWidth={2} fill="none" strokeLinecap="round" />
          {/* Camera on Chest */}
          <Rect x={33} y={60} width={14} height={10} rx={2.5} fill="#2A2D32" />
          <Circle cx={40} cy={65} r={3.2} fill="#89B9D9" />
        </Svg>
      );

    case 'friends':
    default:
      return (
        <Svg width={size} height={size} viewBox="0 0 80 80">
          <Defs>
            <RadialGradient id={bgGrad} cx="45%" cy="35%" r="65%">
              <Stop offset="0%" stopColor="#FAF3E8" />
              <Stop offset="100%" stopColor="#EFE0CA" />
            </RadialGradient>
            <RadialGradient id={skinGrad} cx="40%" cy="35%" r="65%">
              <Stop offset="0%" stopColor="#FFE8D6" />
              <Stop offset="100%" stopColor="#E6B294" />
            </RadialGradient>
          </Defs>
          <Circle cx={40} cy={40} r={40} fill={`url(#${bgGrad})`} />
          {/* Left Boy */}
          <Path d="M 9 74 C 9 59 17 55 27 55 C 36 55 42 59 42 74 Z" fill="#1F5E4B" />
          <Circle cx={26} cy={41} r={12.5} fill={`url(#${skinGrad})`} />
          <Path d="M 13 38 C 14 25 38 25 39 38 C 34 32 20 32 13 38 Z" fill="#3B2A23" />
          <Circle cx={22} cy={41} r={1.8} fill="#1C1917" />
          <Circle cx={30} cy={41} r={1.8} fill="#1C1917" />
          <Path d="M 23 46 Q 26 49 29 46" stroke="#B65B54" strokeWidth={1.6} fill="none" strokeLinecap="round" />
          {/* Right Girl */}
          <Path d="M 38 74 C 38 59 46 55 55 55 C 64 55 71 59 71 74 Z" fill="#E67E96" />
          <Circle cx={54} cy={42} r={12.5} fill={`url(#${skinGrad})`} />
          <Path d="M 41 39 C 42 26 67 26 68 39 C 62 32 48 32 41 39 Z" fill="#4A2E25" />
          <Circle cx={62} cy={31} r={3} fill="#F8A8C0" />
          <Circle cx={50} cy={42} r={1.8} fill="#1C1917" />
          <Circle cx={58} cy={42} r={1.8} fill="#1C1917" />
          <Path d="M 51 47 Q 54 50 57 47" stroke="#B65B54" strokeWidth={1.6} fill="none" strokeLinecap="round" />
          {/* Floating Chat Bubble */}
          <Rect x={29} y={11} width={22} height={13} rx={6.5} fill="#FFFFFF" stroke="#C83E37" strokeWidth={1.4} />
          <Circle cx={36} cy={17.5} r={1.6} fill="#C83E37" />
          <Circle cx={40} cy={17.5} r={1.6} fill="#D99B26" />
          <Circle cx={44} cy={17.5} r={1.6} fill="#1F5E4B" />
        </Svg>
      );
  }
}

/**
 * Full-scene 3D diorama cards with human characters & volumetric Japanese architecture.
 */
export function Scene3DDioramaArtwork({
  scene,
  width = 320,
  height = 148,
}: {
  scene: Diorama3DKind;
  width?: number;
  height?: number;
}) {
  const rawUid = useId();
  const uid = rawUid.replace(/[^a-zA-Z0-9_-]/g, '');

  switch (scene) {
    case 'grammar-tower':
      return (
        <Svg width={width} height={height} viewBox="0 0 320 148" preserveAspectRatio="xMidYMid slice">
          <Defs>
            <LinearGradient id={`sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor="#1C3144" />
              <Stop offset="60%" stopColor="#4A4568" />
              <Stop offset="100%" stopColor="#D67C5B" />
            </LinearGradient>
            <LinearGradient id={`roof-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0%" stopColor="#E65249" />
              <Stop offset="100%" stopColor="#9E2A25" />
            </LinearGradient>
          </Defs>
          <Rect width={320} height={148} fill={`url(#sky-${uid})`} />
          <Circle cx={255} cy={38} r={22} fill="#FFE29A" opacity={0.85} />
          {/* 3D Pagoda Tiers */}
          <Ellipse cx={160} cy={136} rx={82} ry={10} fill="#141821" opacity={0.45} />
          <Rect x={106} y={108} width={108} height={24} rx={5} fill="#1F5E4B" />
          <Polygon points="96,110 160,94 224,110" fill={`url(#roof-${uid})`} />
          <Rect x={120} y={80} width={80} height={20} rx={5} fill="#2A7A61" />
          <Polygon points="110,82 160,67 210,82" fill={`url(#roof-${uid})`} />
          <Rect x={132} y={54} width={56} height={18} rx={4} fill="#D99B26" />
          <Polygon points="122,56 160,34 198,56" fill={`url(#roof-${uid})`} />
          <Line x1={160} y1={16} x2={160} y2={36} stroke="#FFD770" strokeWidth={3.5} strokeLinecap="round" />
          <Circle cx={160} cy={15} r={4} fill="#FFE99A" />
          {/* Glowing Golden Windows */}
          <Rect x={151} y={115} width={18} height={14} rx={3} fill="#FFD572" />
          <Rect x={153} y={86} width={14} height={11} rx={2.5} fill="#FFD572" />
          {/* Tiny Student Character cheering on left */}
          <G transform="translate(42, 72) scale(0.75)">
            <Character3DArtwork kind="samurai" size={80} />
          </G>
        </Svg>
      );

    case 'gate-runner':
      return (
        <Svg width={width} height={height} viewBox="0 0 320 148" preserveAspectRatio="xMidYMid slice">
          <Defs>
            <LinearGradient id={`sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor="#9ED5F0" />
              <Stop offset="65%" stopColor="#FCE7D6" />
              <Stop offset="100%" stopColor="#E6D5BF" />
            </LinearGradient>
            <LinearGradient id={`road-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor="#D7C8B3" />
              <Stop offset="100%" stopColor="#B8A387" />
            </LinearGradient>
          </Defs>
          <Rect width={320} height={148} fill={`url(#sky-${uid})`} />
          {/* Mt Fuji Distant */}
          <Polygon points="80,104 160,36 240,104" fill="#3B6284" opacity={0.45} />
          <Polygon points="136,56 160,36 184,56 172,62 160,54 148,62" fill="#FFFFFF" opacity={0.85} />
          {/* 3D Perspective Pathway */}
          <Polygon points="120,98 200,98 290,148 30,148" fill={`url(#road-${uid})`} />
          {/* 3 Receding Vermilion Torii Gates */}
          {[
            { cx: 160, top: 68, w: 66, h: 38, sw: 4 },
            { cx: 108, top: 52, w: 72, h: 72, sw: 6 },
            { cx: 212, top: 52, w: 72, h: 72, sw: 6 },
          ].map((g, i) => (
            <G key={i}>
              <Path
                d={`M ${g.cx - g.w / 2} ${g.top} Q ${g.cx} ${g.top + 8} ${g.cx + g.w / 2} ${g.top}`}
                stroke="#C83E37"
                strokeWidth={g.sw + 2}
                strokeLinecap="round"
                fill="none"
              />
              <Line
                x1={g.cx - g.w * 0.36}
                y1={g.top + 13}
                x2={g.cx + g.w * 0.36}
                y2={g.top + 13}
                stroke="#C83E37"
                strokeWidth={g.sw * 0.7}
              />
              <Line
                x1={g.cx - g.w * 0.25}
                y1={g.top + 4}
                x2={g.cx - g.w * 0.25}
                y2={g.top + g.h}
                stroke="#9F2B25"
                strokeWidth={g.sw}
                strokeLinecap="round"
              />
              <Line
                x1={g.cx + g.w * 0.25}
                y1={g.top + 4}
                x2={g.cx + g.w * 0.25}
                y2={g.top + g.h}
                stroke="#9F2B25"
                strokeWidth={g.sw}
                strokeLinecap="round"
              />
            </G>
          ))}
          {/* Traveler Character Running */}
          <G transform="translate(128, 76) scale(0.82)">
            <Character3DArtwork kind="traveler" size={80} />
          </G>
        </Svg>
      );

    case 'study-desk':
      return (
        <Svg width={width} height={height} viewBox="0 0 320 148" preserveAspectRatio="xMidYMid slice">
          <Defs>
            <LinearGradient id={`wall-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0%" stopColor="#EFF6F2" />
              <Stop offset="100%" stopColor="#DDECE4" />
            </LinearGradient>
            <LinearGradient id={`desk-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor="#D7A773" />
              <Stop offset="100%" stopColor="#A67444" />
            </LinearGradient>
          </Defs>
          <Rect width={320} height={148} fill={`url(#wall-${uid})`} />
          {/* Sunlit Window */}
          <Rect x={24} y={14} width={96} height={74} rx={8} fill="#FFF6DC" stroke="#8C6B4B" strokeWidth={3} />
          <Circle cx={52} cy={38} r={12} fill="#F29CB4" opacity={0.45} />
          <Circle cx={92} cy={46} r={16} fill="#F29CB4" opacity={0.35} />
          {/* Wooden Study Desk */}
          <Rect x={14} y={102} width={292} height={46} rx={6} fill={`url(#desk-${uid})`} />
          {/* Stacked Books & Matcha Cup */}
          <Rect x={38} y={84} width={54} height={18} rx={3} fill="#1F5E4B" />
          <Rect x={42} y={70} width={46} height={14} rx={3} fill="#C83E37" />
          <Rect x={236} y={82} width={22} height={20} rx={5} fill="#FFFFFF" stroke="#1F5E4B" strokeWidth={2} />
          <Ellipse cx={247} cy={83} rx={9} ry={3} fill="#468C72" />
          {/* 3D Character Portrait */}
          <G transform="translate(120, 26)">
            <Character3DArtwork kind="student-girl" size={88} />
          </G>
        </Svg>
      );

    case 'shop-counter':
      return (
        <Svg width={width} height={height} viewBox="0 0 320 148" preserveAspectRatio="xMidYMid slice">
          <Defs>
            <LinearGradient id={`wall-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0%" stopColor="#FFF7E6" />
              <Stop offset="100%" stopColor="#FCE4BA" />
            </LinearGradient>
          </Defs>
          <Rect width={320} height={148} fill={`url(#wall-${uid})`} />
          <Circle cx={62} cy={42} r={22} fill="#FFE282" opacity={0.8} />
          <Polygon points="28,96 292,96 310,148 10,148" fill="#C79256" />
          {/* Gift bag & Yen badge */}
          <Rect x={42} y={56} width={38} height={44} rx={5} fill="#C83E37" />
          <Path d="M 52 56 C 52 45 70 45 70 56" fill="none" stroke="#F4EFE6" strokeWidth={3} />
          <Circle cx={256} cy={78} r={22} fill="#E6AE35" />
          <Circle cx={256} cy={78} r={17} fill="#FFD56B" />
          <G transform="translate(122, 24)">
            <Character3DArtwork kind="chef" size={88} />
          </G>
        </Svg>
      );

    case 'cozy-home':
      return (
        <Svg width={width} height={height} viewBox="0 0 320 148" preserveAspectRatio="xMidYMid slice">
          <Rect width={320} height={148} fill="#EAF1E5" />
          <Polygon points="0,104 320,104 320,148 0,148" fill="#D5D49B" />
          <Rect x={30} y={18} width={74} height={74} rx={4} fill="#FFF7DF" stroke="#856544" strokeWidth={3} />
          <Line x1={67} y1={18} x2={67} y2={92} stroke="#856544" strokeWidth={2} />
          <Line x1={30} y1={55} x2={104} y2={55} stroke="#856544" strokeWidth={2} />
          {/* Warm Floor Lantern */}
          <Circle cx={256} cy={88} r={18} fill="#FFE9B5" stroke="#D1983F" strokeWidth={2} />
          <G transform="translate(124, 26)">
            <Character3DArtwork kind="kimono" size={88} />
          </G>
        </Svg>
      );

    case 'time-clock':
      return (
        <Svg width={width} height={height} viewBox="0 0 320 148" preserveAspectRatio="xMidYMid slice">
          <Rect width={320} height={148} fill="#FDF4DE" />
          <Circle cx={246} cy={68} r={34} fill="#E6AE35" />
          <Circle cx={246} cy={68} r={28} fill="#FFFFFF" />
          <Line x1={246} y1={68} x2={246} y2={48} stroke="#1F5E4B" strokeWidth={3.5} strokeLinecap="round" />
          <Line x1={246} y1={68} x2={263} y2={74} stroke="#C83E37" strokeWidth={2.5} strokeLinecap="round" />
          <G transform="translate(46, 26)">
            <Character3DArtwork kind="office" size={92} />
          </G>
        </Svg>
      );

    case 'emotion-joy':
    default:
      return (
        <Svg width={width} height={height} viewBox="0 0 320 148" preserveAspectRatio="xMidYMid slice">
          <Rect width={320} height={148} fill="#FCECF1" />
          <Circle cx={58} cy={38} r={12} fill="#FFD56B" opacity={0.85} />
          <Circle cx={264} cy={46} r={16} fill="#F29CB4" opacity={0.75} />
          <Circle cx={232} cy={104} r={10} fill="#1F5E4B" opacity={0.25} />
          <G transform="translate(116, 24)">
            <Character3DArtwork kind="friends" size={92} />
          </G>
        </Svg>
      );
  }
}
