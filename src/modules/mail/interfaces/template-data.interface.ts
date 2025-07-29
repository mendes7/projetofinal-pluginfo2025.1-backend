export interface PasswordResetData {
  resetLink: string;
}

export interface InitialPasswordData {
  password: string;
}

export interface OrderConfirmationData {
  order: {
    id: string;
    createdAt: string;
    buyerName: string;
  };
  eventGroups: Array<{
    eventName: string;
    ticketPrice: string;
    quantity: number;
    subtotal: string;
  }>;
  tickets: Array<{
    event: {
      name: string;
    };
    code: string;
  }>;
  totalAmount: string;
}
