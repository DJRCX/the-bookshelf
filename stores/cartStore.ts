import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem } from '@/types';
import { STORAGE_KEYS, DELIVERY_FEE } from '@/lib/constants';

interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'>, quantity: number) => void;
  removeItem: (bookId: string) => void;
  updateQuantity: (bookId: string, quantity: number) => void;
  clearCart: () => void;
  subtotal: () => number;
  total: () => number;
  itemCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item, quantity) => {
        const currentItems = get().items;
        const existingItem = currentItems.find((i) => i.bookId === item.bookId);

        if (existingItem) {
          const newQty = Math.min(existingItem.quantity + quantity, item.stockQuantity);
          set({
            items: currentItems.map((i) =>
              i.bookId === item.bookId ? { ...i, quantity: newQty } : i
            ),
          });
        } else {
          set({ items: [...currentItems, { ...item, quantity }] });
        }
      },
      removeItem: (bookId) => {
        set({ items: get().items.filter((i) => i.bookId !== bookId) });
      },
      updateQuantity: (bookId, quantity) => {
        const currentItems = get().items;
        const item = currentItems.find((i) => i.bookId === bookId);
        if (item) {
          const newQty = Math.min(Math.max(1, quantity), item.stockQuantity);
          set({
            items: currentItems.map((i) =>
              i.bookId === bookId ? { ...i, quantity: newQty } : i
            ),
          });
        }
      },
      clearCart: () => set({ items: [] }),
      subtotal: () => get().items.reduce((acc, item) => acc + item.price * item.quantity, 0),
      total: () => {
        const sub = get().subtotal();
        return sub > 0 ? sub + DELIVERY_FEE : 0;
      },
      itemCount: () => get().items.reduce((acc, item) => acc + item.quantity, 0),
    }),
    {
      name: STORAGE_KEYS.CART,
    }
  )
);
