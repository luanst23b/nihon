/// <reference types="jest" />
import { fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { StudyFlashcardDeck } from '@/src/components/study/StudyFlashcardDeck';
import type { Grammar, Vocabulary } from '@/src/types';

const SAMPLE_VOCAB: Vocabulary[] = [
  {
    id: 'v-1',
    word: '水',
    reading: 'みず',
    romaji: 'mizu',
    sinoVi: 'THỦY',
    meaningVi: 'Nước uống',
    exampleJp: 'つめたい水をのみます。',
    exampleVi: 'Tôi uống nước lạnh.',
    audioUrl: null,
    pitchPattern: '0',
    level: 'N5',
    lessonId: 'l-1',
    kanji: [
      {
        id: 'k-water',
        char: '水',
        onyomi: 'スイ',
        kunyomi: 'みず',
        sinoVi: 'THỦY',
        meaningVi: 'Nước',
        strokeCount: 4,
        strokesSvg: null,
        level: 'N5',
      },
    ],
  },
  {
    id: 'v-2',
    word: '電車',
    reading: 'でんしゃ',
    romaji: 'densha',
    sinoVi: 'ĐIỆN XA',
    meaningVi: 'Tàu điện',
    exampleJp: '電車で学校へ行きます。',
    exampleVi: 'Tôi đi đến trường bằng tàu điện.',
    audioUrl: null,
    pitchPattern: '0',
    level: 'N5',
    lessonId: 'l-1',
  },
];

const SAMPLE_GRAMMAR: Grammar[] = [
  {
    id: 'g-1',
    pattern: 'N1 は N2 です',
    meaningVi: 'N1 là N2',
    structure: 'N1 + は + N2 + です',
    explanation: '【Bản chất】\nĐây là câu khẳng định cơ bản.',
    examples: [
      { jp: 'わたしは学生です。', vi: 'Tôi là sinh viên.' },
      { jp: '田中さんは先生です。', vi: 'Anh Tanaka là giáo viên.' },
    ],
    level: 'N5',
    isPro: false,
    lessonId: 'l-1',
  },
];

describe('StudyFlashcardDeck UI/UX & Accessibility', () => {
  it('renders vocabulary front illustration, hint toggle, flip reveal with spoken example and kanji pills', async () => {
    await render(<StudyFlashcardDeck mode="vocab" vocabItems={SAMPLE_VOCAB} />);

    expect(screen.getByText('Đã nhớ 0 / 2 · Còn 2 thẻ')).toBeTruthy();
    expect(screen.getByText('Hình ảnh gợi nhớ')).toBeTruthy();
    expect(screen.getByText('Ẩm thực & Bàn ăn')).toBeTruthy();
    expect(screen.getByText('水')).toBeTruthy();
    expect(screen.getByLabelText('Nghe phát âm 水')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('flashcard-hint-button'));
    expect(screen.getByText('つめたい水をのみます。')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('flashcard-pressable'));
    expect(screen.getByText('Nước uống')).toBeTruthy();
    expect(screen.getByText('Ví dụ minh họa')).toBeTruthy();
    expect(screen.getByText('Tôi uống nước lạnh.')).toBeTruthy();
    expect(
      screen.getByLabelText('Nghe phát âm つめたい水をのみます。'),
    ).toBeTruthy();

    await fireEvent.press(screen.getByTestId('flashcard-known-button'));
    expect(screen.getByText('Đã nhớ 1 / 2 · Còn 1 thẻ')).toBeTruthy();
    expect(screen.getByText('電車')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('flashcard-known-button'));
    expect(screen.getByText('Đã thuộc trọn 2 thẻ từ vựng!')).toBeTruthy();
  });

  it('re-queues card when user taps "Ôn lại sau"', async () => {
    await render(<StudyFlashcardDeck mode="vocab" vocabItems={SAMPLE_VOCAB} />);
    await fireEvent.press(screen.getByTestId('flashcard-retry-button'));
    expect(screen.getByText('Đã nhớ 0 / 2 · Còn 2 thẻ')).toBeTruthy();
    expect(screen.getByText('電車')).toBeTruthy();
  });

  it('renders grammar flashcards with formula chips and multiple spoken examples', async () => {
    await render(
      <StudyFlashcardDeck mode="grammar" grammarItems={SAMPLE_GRAMMAR} />,
    );
    expect(screen.getByText('N1 は N2 です')).toBeTruthy();

    await fireEvent.press(screen.getByTestId('flashcard-pressable'));
    expect(screen.getByText('N1 là N2')).toBeTruthy();
    expect(screen.getByText('「わたしは学生です。」')).toBeTruthy();
    expect(screen.getByText('「田中さんは先生です。」')).toBeTruthy();
  });

  it('renders empty state gracefully when no items are passed', async () => {
    await render(<StudyFlashcardDeck mode="vocab" vocabItems={[]} />);
    expect(screen.getByText('Chưa có thẻ từ vựng')).toBeTruthy();
  });
});
