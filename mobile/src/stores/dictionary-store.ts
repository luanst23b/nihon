import { create } from 'zustand';

interface DictionaryStoreState {
  isOpen: boolean;
  pendingQuery: string;
  requestTick: number;
  open: (initialQuery?: string) => void;
  close: () => void;
}

export const useDictionaryStore = create<DictionaryStoreState>((set) => ({
  isOpen: false,
  pendingQuery: '',
  requestTick: 0,
  open: (initialQuery) =>
    set((s) => ({
      isOpen: true,
      pendingQuery: initialQuery?.trim() ?? s.pendingQuery,
      requestTick: s.requestTick + 1,
    })),
  close: () => set({ isOpen: false }),
}));

