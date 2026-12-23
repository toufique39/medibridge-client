import type {
  PatientAppointment,
} from "@/types/appointment";

export interface PatientPaymentTotal {
  currency: string;
  totalPaidMinor: number;
  paidTransactions: number;
}

export interface PatientDashboardSummary {
  appointmentStats: {
    total: number;
    upcoming: number;
    completed: number;
    cancelled: number;
  };

  paymentStats: {
    totals: PatientPaymentTotal[];
    totalTransactions: number;
  };

  upcomingAppointments: PatientAppointment[];
}