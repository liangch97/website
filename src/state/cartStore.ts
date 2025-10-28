import { create } from 'zustand';
import { persist, createJSONStorage, type StateStorage } from 'zustand/middleware';

import { Cart, CartItem } from '../types';

const createStorage = (): StateStorage => {
  if (typeof window === 'undefined') {
    const memoryStorage: Record<string, string> = {};
    return {
      getItem: (name: string) => memoryStorage[name] ?? null,
      setItem: (name: string, value: string) => {
        memoryStorage[name] = value;
      },
      removeItem: (name: string) => {
        delete memoryStorage[name];
      },
    };
  }

  return {
    getItem: (name: string) => window.localStorage.getItem(name),
    setItem: (name: string, value: string) => window.localStorage.setItem(name, value),
    removeItem: (name: string) => window.localStorage.removeItem(name),
  };
};

interface CartState {
  cart: Cart | null;
  isLoading: boolean;
  error?: string;
  setCart: (cart: Cart) => void;
  updateCart: (updates: Partial<Cart>) => void;
  clearCart: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error?: string) => void;
  addItem: (item: CartItem) => void;
  removeItem: (itemId: string) => void;
  updateItem: (itemId: string, quantity: number) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      cart: null,
      isLoading: false,
      setCart: (cart) => set({ cart, error: undefined }),
      updateCart: (updates) =>
        set((state) => ({
          cart: state.cart ? { ...state.cart, ...updates } : null,
        })),
      clearCart: () => set({ cart: null, error: undefined }),
      setLoading: (isLoading) => set({ isLoading }),
      setError: (error) => set({ error }),
      addItem: (item) =>
        set((state) => {
          if (!state.cart) return state;
          
          const existingItemIndex = state.cart.items.findIndex(
            (i) => i.productId === item.productId && i.variantId === item.variantId
          );

          const items = [...state.cart.items];
          if (existingItemIndex >= 0) {
            items[existingItemIndex] = {
              ...items[existingItemIndex],
              quantity: items[existingItemIndex].quantity + item.quantity,
            };
          } else {
            items.push(item);
          }

          const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
          return { cart: { ...state.cart, items, total } };
        }),
      removeItem: (itemId) =>
        set((state) => {
          if (!state.cart) return state;
          
          const items = state.cart.items.filter((i) => i.id !== itemId);
          const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
          return { cart: { ...state.cart, items, total } };
        }),
      updateItem: (itemId, quantity) =>
        set((state) => {
          if (!state.cart) return state;
          
          const items = state.cart.items.map((i) =>
            i.id === itemId ? { ...i, quantity } : i
          );
          const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
          return { cart: { ...state.cart, items, total } };
        }),
    }),
    {
      name: 'cart-storage',
      partialize: ({ cart }) => ({ cart }),
      storage: createJSONStorage(createStorage),
    }
  )
);
