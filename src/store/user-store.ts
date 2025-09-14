"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

type UserState = {
  name: string | null;
  setName: (name: string) => void;
  clear: () => void;
};

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      name: null,
      setName: (name) => set({ name }),
      clear: () => set({ name: null }),
    }),
    {
      name: "user-store", // مفتاح التخزين في localStorage
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ name: state.name }), // نخزّن بس الاسم
    }
  )
);

// (اختياري) هوك بسيط لمعرفة هل حصل rehydration لتفادي مشكلات SSR
export const useHasHydrated = () => {
  const hasHydrated = (useUserStore as any).persist?.hasHydrated?.();
  return hasHydrated;
};
