import { create } from 'zustand';

import { ToastMessage, toastManager } from '../utils/toast';

type Overlay = 'cart' | 'search' | 'login' | 'checkout' | null;

type UIState = {
  isLoading: boolean;
  overlay: Overlay;
  toasts: ToastMessage[];
  addToast: (toast: ToastMessage) => void;
  removeToast: (toastId: string) => void;
  setOverlay: (overlay: Overlay) => void;
  setLoading: (loading: boolean) => void;
};

export const useUIStore = create<UIState>((set) => ({
  isLoading: false,
  overlay: null,
  toasts: [],
  addToast: (toast) =>
    set((state) => ({
      toasts: [...state.toasts, toast],
    })),
  removeToast: (toastId) =>
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== toastId),
    })),
  setOverlay: (overlay) => set({ overlay }),
  setLoading: (isLoading) => set({ isLoading }),
}));

toastManager.subscribe((toast) => {
  useUIStore.getState().addToast(toast);

  if (toast.duration && toast.duration > 0) {
    setTimeout(() => {
      useUIStore.getState().removeToast(toast.id);
    }, toast.duration);
  }
});
