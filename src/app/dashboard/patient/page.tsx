import { PatientDashboardOverview } from "@/components/dashboard/patient/patient-dashboard-overview";
import type { Metadata } from "next";



export const metadata: Metadata = {
  title: "Patient Dashboard | MediBridge",
  description:
    "Manage your appointments and payment information on MediBridge.",
};

export default function PatientDashboardPage() {
  return (
    <>
      <a href="/dashboard/patient/prescriptions" className="block bg-teal-50 p-3 text-center text-sm font-semibold text-teal-700">View my prescriptions</a>
      <a href="/dashboard/patient/saved" className="block bg-teal-50 p-3 text-center text-sm font-semibold text-teal-700">Saved specialists</a>
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <PatientDashboardOverview />
      </div>
    </main>
    </>
  );
}