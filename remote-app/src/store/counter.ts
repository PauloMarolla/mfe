import { create } from "zustand";

type State = {
  count: number;
  increment: () => void;
};

export const useCounterStore = create<State>((set) => ({
  count: 0,
  increment: () => set((s) => ({ count: s.count + 1 })),
}));
