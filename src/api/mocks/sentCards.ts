import type { SentCard } from '@/types/sentCard';

export const mockSentCards: ReadonlyArray<SentCard> = [
  {
    id: '1',
    variant: 'thankYou',
    recipient: 'Mom',
    senderHandle: '@you',
    sentAt: '2026-06-29T10:00:00.000Z',
    fromName: 'You',
    toName: 'Mom',
    message: 'Thank you for everything you do.',
  },
  {
    id: '2',
    variant: 'birthday',
    recipient: 'Alex',
    senderHandle: '@you',
    sentAt: '2026-06-27T14:30:00.000Z',
    fromName: 'You',
    toName: 'Alex',
    message: 'Happy birthday! Wishing you a wonderful year ahead.',
  },
  {
    id: '3',
    variant: 'birthday',
    recipient: 'Sam',
    senderHandle: '@you',
    sentAt: '2026-06-20T09:15:00.000Z',
    fromName: 'You',
    toName: 'Sam',
    message: 'Hope your day is filled with joy and laughter.',
  },
];
