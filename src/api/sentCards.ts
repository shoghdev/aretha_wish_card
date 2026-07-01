import { api } from '@/api';
import { sentCardsStore } from '@/store/sentCardsStore';
import type { SentCard } from '@/types/sentCard';
import type { WishCard } from '@/types/wishCard';

const isSentCard = (value: unknown): value is SentCard =>
  typeof value === 'object' &&
  value !== null &&
  'id' in value &&
  'recipient' in value &&
  'sentAt' in value;

const isSentCards = (value: unknown): value is ReadonlyArray<SentCard> =>
  Array.isArray(value) && value.every(isSentCard);

export const getSentCards = async (): Promise<ReadonlyArray<SentCard>> => {
  try {
    const response = await api.get<ReadonlyArray<SentCard>>('/sent-cards');
    if (isSentCards(response.data)) {
      return response.data;
    }
  } catch {
    // API unavailable — fall back to local store.
  }

  return sentCardsStore.getAll();
};

export const sendWishCard = async (wish: WishCard): Promise<SentCard> => {
  try {
    const response = await api.post<SentCard>('/sent-cards', wish);
    if (isSentCard(response.data)) {
      return response.data;
    }
  } catch {
    // API unavailable — fall back to local store.
  }

  return sentCardsStore.addFromWish(wish);
};
