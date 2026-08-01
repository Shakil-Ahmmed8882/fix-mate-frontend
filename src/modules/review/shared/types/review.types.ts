export interface CreateReviewPayload {
  bookingId: string;
  rating: number;
  comment: string;
}

export interface Review {
  id: string;
  bookingId: string;
  rating: number;
  comment: string;
  createdAt: string;
}
