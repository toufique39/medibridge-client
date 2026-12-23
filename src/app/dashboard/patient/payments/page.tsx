import type { Metadata } from "next";

import { PatientPaymentHistory } from "@/components/dashboard/payment/patient-payment-history";
export const metadata: Metadata = {
  title: "Payment History | MediBridge",
  description:
    "View your MediBridge consultation payment transactions.",
};

export default function PatientPaymentsPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <PatientPaymentHistory />
      </div>
    </main>
  );
}