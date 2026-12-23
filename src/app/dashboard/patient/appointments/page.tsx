import { PatientAppointments } from "@/components/dashboard/patient/patient-appointments";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Appointments | MediBridge",
  description:
    "View and manage your MediBridge consultation appointments.",
};

export default function PatientAppointmentsPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <PatientAppointments />
      </div>
    </main>
  );
}