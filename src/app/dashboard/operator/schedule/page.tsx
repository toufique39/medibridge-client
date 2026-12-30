import { OperatorSchedule } from "@/components/dashboard/operator/operator-schedule";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Schedule Management | MediBridge",
  description:
    "Manage your consultation availability and appointment slots.",
};

export default function OperatorSchedulePage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <OperatorSchedule />
      </div>
    </main>
  );
}