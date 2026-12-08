import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, CartStoreInfo, Menu } from '@/types';

// 장바구니 상태는 여러 페이지(헤더, 가게 상세, 장바구니)에서 함께 쓰므로 전역 상태로 둡니다.
// persist 미들웨어가 상태를 localStorage에 저장해, 새로고침해도 장바구니가 유지됩니다.

type AddResult = 'added' | 'different-store';

interface CartState {
  store: CartStoreInfo | null; // 장바구니에 담긴 가게 (한 번에 한 가게만)
  items: CartItem[];
  addItem: (store: CartStoreInfo, menu: Menu) => AddResult;
  replaceCart: (store: CartStoreInfo, menu: Menu) => void;
  increase: (menuId: string) => void;
  decrease: (menuId: string) => void;
  remove: (menuId: string) => void;
  clear: () => void;
}

const toCartItem = (menu: Menu): CartItem => ({
  menuId: menu.id,
  name: menu.name,
  price: menu.price,
  quantity: 1,
});

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      store: null,
      items: [],

      addItem: (store, menu) => {
        const { store: currentStore, items } = get();

        // 다른 가게의 메뉴가 이미 담겨 있으면 담지 않고, 화면에서 사용자에게 물어보게 합니다.
        if (currentStore && currentStore.id !== store.id) return 'different-store';

        const exists = items.some((item) => item.menuId === menu.id);
        set({
          store,
          items: exists
            ? items.map((item) => (item.menuId === menu.id ? { ...item, quantity: item.quantity + 1 } : item))
            : [...items, toCartItem(menu)],
        });
        return 'added';
      },

      replaceCart: (store, menu) => set({ store, items: [toCartItem(menu)] }),

      increase: (menuId) =>
        set((state) => ({
          items: state.items.map((item) => (item.menuId === menuId ? { ...item, quantity: item.quantity + 1 } : item)),
        })),

      decrease: (menuId) =>
        set((state) => {
          const items = state.items
            .map((item) => (item.menuId === menuId ? { ...item, quantity: item.quantity - 1 } : item))
            .filter((item) => item.quantity > 0);
          return { items, store: items.length > 0 ? state.store : null };
        }),

      remove: (menuId) =>
        set((state) => {
          const items = state.items.filter((item) => item.menuId !== menuId);
          return { items, store: items.length > 0 ? state.store : null };
        }),

      clear: () => set({ store: null, items: [] }),
    }),
    { name: 'cart-storage' },
  ),
);
