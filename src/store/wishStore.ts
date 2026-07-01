import type { WishCard, WishCardFormValues } from '@/types/wishCard';

let currentWish: WishCard | null = null;

export const wishStore = {
  get: (): WishCard | null => currentWish,
  set: (values: WishCardFormValues): WishCard => {
    currentWish = {
      ...values,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    return currentWish;
  },
  clear: (): void => {
    currentWish = null;
  },
};
