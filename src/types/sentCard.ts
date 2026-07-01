export type SentCardVariant = 'thankYou' | 'birthday';

export interface SentCard {
  readonly id: string;
  readonly variant: SentCardVariant;
  readonly recipient: string;
  readonly senderHandle: string;
  readonly sentAt: string;
  readonly fromName: string;
  readonly toName: string;
  readonly message: string;
}
