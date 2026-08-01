export type PaymentStatus = "PENDING" | "PAID" | "REFUNDED" | "FAILED";

export interface Payment {
  id: string;
  bookingId: string;
  amount: string;
  status: PaymentStatus;
  createdAt: string;
  booking?: { id: string; service?: { id: string; title: string } | null } | null;
}

export interface CreatePaymentPayload {
  bookingId: string;
}

export interface CreatePaymentResult {
  checkoutUrl: string;
}
