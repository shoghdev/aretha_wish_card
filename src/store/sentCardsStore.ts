import { mockSentCards } from '@/api/mocks/sentCards';
import type { SentCard } from '@/types/sentCard';
import type { WishCard } from '@/types/wishCard';

const STORAGE_KEY = 'aratha-sent-cards';

const readStoredCards = (): ReadonlyArray<SentCard> => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return mockSentCards;
    }

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return mockSentCards;
    }

    return parsed.map((item) => normalizeStoredCard(item));
  } catch {
    return mockSentCards;
  }
};

const normalizeStoredCard = (item: unknown): SentCard => {
  if (!item || typeof item !== 'object') {
    throw new Error('Invalid stored card');
  }

  const card = item as Partial<SentCard> & {
    readonly id?: string;
    readonly recipient?: string;
    readonly senderHandle?: string;
    readonly sentAt?: string;
    readonly variant?: SentCard['variant'];
  };

  const recipient = card.recipient ?? card.toName ?? 'Friend';

  return {
    id: card.id ?? crypto.randomUUID(),
    variant: card.variant ?? 'birthday',
    recipient,
    senderHandle: card.senderHandle ?? '@you',
    sentAt: card.sentAt ?? new Date().toISOString(),
    fromName: card.fromName ?? 'You',
    toName: card.toName ?? recipient,
    message: card.message ?? '',
  };
};

const writeStoredCards = (cards: ReadonlyArray<SentCard>): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
};

const toSenderHandle = (fromName: string): string =>
  `@${fromName.trim().replace(/\s+/g, '').toLowerCase() || 'you'}`;

export const sentCardsStore = {
  getAll: (): ReadonlyArray<SentCard> => readStoredCards(),

  addFromWish: (wish: WishCard): SentCard => {
    const card: SentCard = {
      id: wish.id,
      variant: 'birthday',
      recipient: wish.toName,
      senderHandle: toSenderHandle(wish.fromName),
      sentAt: new Date().toISOString(),
      fromName: wish.fromName,
      toName: wish.toName,
      message: wish.message,
    };

    const cards = [card, ...readStoredCards().filter((existing) => existing.id !== card.id)];
    writeStoredCards(cards);
    return card;
  },
};
