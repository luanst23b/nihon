/// <reference types="jest" />
import { render, screen } from '@testing-library/react-native';
import React from 'react';
import {
  Character3DArtwork,
  Scene3DDioramaArtwork,
} from '@/src/components/study/Haru3DCharacters';
import { Haru3DShowcase } from '@/src/components/study/Haru3DShowcase';
import {
  HARU_AVATAR_PRESETS,
  HaruAvatar,
  resolveSpeakerAvatarUri,
} from '@/src/components/study/HaruAvatar';
import {
  detectSceneDescriptor,
  VocabSceneIllustration,
} from '@/src/components/study/VocabSceneIllustration';

describe('VocabSceneIllustration semantic visuals', () => {
  it.each([
    ['ごはん Ăn cơm', 'vocab', 'food', 'Ẩm thực & Bàn ăn'],
    ['えき Nhà ga tàu', 'vocab', 'travel', 'Di chuyển & Điểm đến'],
    ['べんきょう Học tiếng Nhật', 'vocab', 'study', 'Học tập & Sách vở'],
    ['まいにち Mỗi ngày', 'vocab', 'time', 'Thời gian & Nhịp sống'],
    ['やま Ngọn núi', 'vocab', 'nature', 'Thiên nhiên & Bốn mùa'],
    ['ともだち Bạn bè', 'vocab', 'people', 'Con người & Giao tiếp'],
    ['へや Căn phòng', 'vocab', 'home', 'Nhà cửa & Sinh hoạt'],
    ['かいもの Mua sắm', 'vocab', 'shop', 'Mua sắm & Tài chính'],
    ['かいしゃ Công ty', 'vocab', 'work', 'Công việc & Sự nghiệp'],
    ['びょういん Bệnh viện', 'vocab', 'health', 'Sức khỏe & Cơ thể'],
    ['うれしい Vui vẻ', 'vocab', 'emotion', 'Cảm xúc & Suy nghĩ'],
    ['N1 は N2 です', 'grammar', 'grammar', 'Cấu trúc Ngữ pháp'],
  ] as const)(
    'detects scene %p (%p) -> %p',
    (hint, kind, expectedId, expectedLabel) => {
      const desc = detectSceneDescriptor(hint, kind);
      expect(desc.id).toBe(expectedId);
      expect(desc.labelVi).toBe(expectedLabel);
    },
  );

  it('renders both card and compact variants without error', async () => {
    const { rerender } = await render(
      <VocabSceneIllustration
        hintText="ラーメン Ẩm thực"
        kind="vocab"
        variant="card"
      />,
    );
    expect(screen.getByText('Hình ảnh gợi nhớ')).toBeTruthy();
    expect(screen.getByText('Ẩm thực & Bàn ăn')).toBeTruthy();

    await rerender(
      <VocabSceneIllustration
        hintText="ラーメン Ẩm thực"
        kind="vocab"
        variant="compact"
      />,
    );
    expect(screen.queryByText('Hình ảnh gợi nhớ')).toBeNull();
  });

  it('provides human & diorama 3D presets and speaker avatar mapping without error', async () => {
    expect(HARU_AVATAR_PRESETS.length).toBeGreaterThanOrEqual(12);
    expect(resolveSpeakerAvatarUri('Nhân viên quán')).toBe('haru-preset://chef');
    expect(resolveSpeakerAvatarUri('Sakura')).toBe('haru-preset://student-f');
    expect(resolveSpeakerAvatarUri('Minh')).toBe('haru-preset://student-m');
    expect(resolveSpeakerAvatarUri('Haru Sensei')).toBe('haru-preset://chibi');

    const { unmount } = await render(
      <>
        <HaruAvatar avatarUrl="haru-preset://student-m" size={44} />
        <HaruAvatar avatarUrl="haru-preset://student-f" size={44} />
        <HaruAvatar avatarUrl="haru-preset://samurai" size={44} />
        <Character3DArtwork kind="friends" size={64} />
        <Haru3DShowcase title="Sân khấu 3D" height={120}>
          <Scene3DDioramaArtwork scene="grammar-tower" width={300} height={120} />
        </Haru3DShowcase>
      </>,
    );
    expect(screen.getByText('Sân khấu 3D')).toBeTruthy();
    unmount();
  });
});
