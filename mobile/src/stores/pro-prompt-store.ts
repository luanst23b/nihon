import { create } from 'zustand';

export interface ProPromptPayload {
  title: string;
  description: string;
  featureTag?: string;
}

interface ProPromptState extends ProPromptPayload {
  visible: boolean;
  openProPrompt: (payload: ProPromptPayload) => void;
  closeProPrompt: () => void;
}

const DEFAULT_PAYLOAD: ProPromptPayload = {
  title: 'Mở khóa toàn bộ Haru Pro',
  description:
    'Nâng cấp để mở khóa 80 bài học N5 → N1, kho 1.000+ câu Mini-game cho mỗi trò chơi, AI phân tích chuyên sâu và luyện nói không giới hạn.',
  featureTag: 'HARU PRO · N5 → N1',
};

export const useProPromptStore = create<ProPromptState>((set) => ({
  ...DEFAULT_PAYLOAD,
  visible: false,
  openProPrompt: (payload) =>
    set({
      visible: true,
      title: payload.title,
      description: payload.description,
      featureTag: payload.featureTag ?? DEFAULT_PAYLOAD.featureTag,
    }),
  closeProPrompt: () => set({ visible: false }),
}));

