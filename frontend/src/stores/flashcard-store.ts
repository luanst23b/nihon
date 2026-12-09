import { create } from "zustand";

interface FlashcardSessionState {
  showFurigana: boolean;
  isFlipped: boolean;
  reviewedToday: number;
  correctToday: number;
  toggleFurigana: () => void;
  setFlipped: (flipped: boolean) => void;
  recordReview: (remembered: boolean) => void;
  resetSession: () => void;
}

export const useFlashcardStore = create<FlashcardSessionState>((set) => ({
  showFurigana: true,
  isFlipped: false,
  reviewedToday: 0,
  correctToday: 0,
  toggleFurigana: () => set((s) => ({ showFurigana: !s.showFurigana })),
  setFlipped: (isFlipped) => set({ isFlipped }),
  recordReview: (remembered) =>
    set((s) => ({
      reviewedToday: s.reviewedToday + 1,
      correctToday: s.correctToday + (remembered ? 1 : 0),
      isFlipped: false,
    })),
  resetSession: () =>
    set({
      isFlipped: false,
      reviewedToday: 0,
      correctToday: 0,
    }),
}));

