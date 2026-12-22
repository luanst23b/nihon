/// <reference types="jest" />
import { render, screen } from '@testing-library/react-native';
import React from 'react';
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
});
