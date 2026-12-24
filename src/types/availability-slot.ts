export type ConsultationMode = "online" | "in_person";

export interface OperatorClinic {
  id: string;
  name: string;
  city: string;
}

export interface OperatorAvailabilitySlot {
  id: string;

  startAt: string;
  endAt: string;

  timeZone: string;

  mode: ConsultationMode;

  feeAmountMinor: number;
  currency: string;

  status: string;

  clinicId: string | null;

  note: string;
}

export interface AvailabilitySlotInput {
  date: string;
  startTime: string;
  endTime: string;
  feeAmount: number;
  mode: ConsultationMode;
  clinicId?: string;
  note: string;
}