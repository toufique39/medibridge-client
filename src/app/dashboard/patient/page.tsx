import { PatientDashboardOverview } from "@/components/dashboard/patient/patient-dashboard-overview";
import type { Metadata } from "next";



export const metadata: Metadata = {
  title: "Patient Dashboard | MediBridge",
  description:
    "Manage your appointments and payment information on MediBridge.",
};

export default function PatientDashboardPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <PatientDashboardOverview />
      </div>
    </main>
  );
}