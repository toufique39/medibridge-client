export type PatientAppointmentStatus =
  | "pending"
  | "confirmed"
  | "in_progress"
  | "completed"
  | "cancelled";

export interface PatientAppointment {
  id: string;
  bookingReference: string;

  doctor: {
    name: string;
    professionalTitle: string;
  };

  clinic: {
    name: string;
    city: string;
  } | null;

  startAt: string;
  endAt: string;

  mode: string;

  feeAmountMinor: number;
  currency: string;

  status: PatientAppointmentStatus;
  paymentStatus: "unpaid" | "paid" | "failed" | "refunded";
}

export type PatientAppointmentFilter =
  | "upcoming"
  | "completed"
  | "cancelled"
  | "all";

export interface PatientAppointmentListResponse {
  items: PatientAppointment[];

  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}