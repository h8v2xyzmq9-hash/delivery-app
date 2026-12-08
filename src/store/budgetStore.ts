import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// 사용자가 정한 1회 주문 예산. 설정하지 않으면 null입니다.
interface BudgetState {
  budget: number | null;
  setBudget: (budget: number) => void;
  clearBudget: () => void;
}

export const useBudgetStore = create<BudgetState>()(
  persist(
    (set) => ({
      budget: null,
      setBudget: (budget) => set({ budget }),
      clearBudget: () => set({ budget: null }),
    }),
    { name: 'budget-storage' },
  ),
);
