export interface WishCardFormValues {
  readonly fromName: string;
  readonly toName: string;
  readonly message: string;
}

export interface WishCard extends WishCardFormValues {
  readonly id: string;
  readonly createdAt: string;
}
