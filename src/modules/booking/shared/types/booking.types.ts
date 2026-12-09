export type BookingStatus =
  | "REQUESTED"
  | "ACCEPTED"
  | "DECLINED"
  | "PAID"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED";

export interface Booking {
  id: string;
  serviceId: string;
  customerId: string;
  technicianId: string;
  scheduledAt: string;
  note: string | null;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBookingPayload {
  serviceId: string;
  scheduledAt: string;
  note?: string;
}

export interface TechnicianBookingListItem extends Booking {
  customer?: { id: string; name: string; email: string } | null;
  service?: { id: string; title: string; price: string } | null;
}

export type TechnicianBookingActionableStatus =
  | "ACCEPTED"
  | "DECLINED"
  | "IN_PROGRESS"
  | "COMPLETED";

export interface UpdateTechnicianBookingStatusPayload {
  status: TechnicianBookingActionableStatus;
}

export interface CustomerBookingListItem extends Booking {
  technician?: { id: string; name: string } | null;
  service?: { id: string; title: string; price: string } | null;
  payment?: {
    id: string;
    amount: string;
    status: "PENDING" | "PAID" | "REFUNDED" | "FAILED";
    createdAt: string;
  } | null;
  review?: {
    id: string;
    rating: number;
    comment: string | null;
    createdAt: string;
  } | null;
}

export type CustomerCancellableBookingStatus = "REQUESTED" | "ACCEPTED" | "PAID";
