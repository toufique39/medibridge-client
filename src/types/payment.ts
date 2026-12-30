export interface PatientPayment {
  id: string;

  bookingReference: string;

  transactionId: string | null;

  provider: string;

  amountMinor: number;

  currency: string;

  status: string;

  createdAt: string;

  appointment: {
    startAt: string;
    endAt: string;
    mode: string;

    doctor: {
      name: string;
      professionalTitle: string;
    };

    clinic: {
      name: string;
      city: string;
    } | null;
  } | null;
}

export interface PatientPaymentListResponse {
  items: PatientPayment[];

  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}