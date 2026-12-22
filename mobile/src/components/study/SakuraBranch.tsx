import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Ellipse, Path } from 'react-native-svg';

/**
 * Delicate sakura branch SVG ornament in top-right corner of auth screens.
 */
export function SakuraBranch() {
  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: 190,
        height: 150,
        opacity: 0.9,
      }}
    >
      <Svg width={190} height={150} viewBox="0 0 190 150">
        {/* Branch */}
        <Path
          d="M 192 8 C 155 24, 128 38, 72 44 M 148 28 C 132 52, 114 68, 94 74"
          stroke="#A88777"
          strokeWidth={2.2}
          strokeLinecap="round"
          fill="none"
          opacity={0.55}
        />

        {/* Blossom 1 */}
        {[0, 72, 144, 216, 288].map((deg) => (
          <Ellipse
            key={`b1-${deg}`}
            cx={126}
            cy={34}
            rx={6}
            ry={11}
            fill="#F4B6BE"
            opacity={0.85}
            transform={`rotate(${deg} 126 34) translate(0 -9)`}
          />
        ))}
        <Circle cx={126} cy={34} r={3} fill="#D8697B" />

        {/* Blossom 2 */}
        {[18, 90, 162, 234, 306].map((deg) => (
          <Ellipse
            key={`b2-${deg}`}
            cx={162}
            cy={66}
            rx={5}
            ry={9.5}
            fill="#F7C7CE"
            opacity={0.85}
            transform={`rotate(${deg} 162 66) translate(0 -8)`}
          />
        ))}
        <Circle cx={162} cy={66} r={2.5} fill="#D8697B" />

        {/* Blossom 3 */}
        {[0, 72, 144, 216, 288].map((deg) => (
          <Ellipse
            key={`b3-${deg}`}
            cx={88}
            cy={48}
            rx={4}
            ry={7.5}
            fill="#F5BDC4"
            opacity={0.78}
            transform={`rotate(${deg} 88 48) translate(0 -6.5)`}
          />
        ))}
        <Circle cx={88} cy={48} r={2.2} fill="#D8697B" />

        {/* Falling Petals */}
        <Ellipse
          cx={112}
          cy={102}
          rx={3.5}
          ry={6}
          fill="#F4B6BE"
          opacity={0.65}
          transform="rotate(32 112 102)"
        />
        <Ellipse
          cx={146}
          cy={118}
          rx={3}
          ry={5}
          fill="#F4B6BE"
          opacity={0.55}
          transform="rotate(-24 146 118)"
        />
      </Svg>
    </View>
  );
}

