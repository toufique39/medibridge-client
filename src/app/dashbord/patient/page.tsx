
import {
  CalendarDays,
  Stethoscope,
  CreditCard,
  HeartPulse,
} from "lucide-react";

export default function PatientDashboardPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10">
      <div className="mx-auto max-w-7xl space-y-8">

        <div>
          <p className="text-sm font-medium text-teal-600">
            PATIENT PORTAL
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Patient Dashboard
          </h1>

          <p className="mt-2 text-slate-500">
            Manage your healthcare appointments and medical activities.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {[
            {
              title: "My Appointments",
              description: "View scheduled consultations.",
              icon: CalendarDays,
            },
            {
              title: "Find Specialists",
              description: "Discover healthcare professionals.",
              icon: Stethoscope,
            },
            {
              title: "Payment History",
              description: "Review your transactions.",
              icon: CreditCard,
            },
            {
              title: "Saved Specialists",
              description: "Access your preferred doctors.",
              icon: HeartPulse,
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <item.icon className="size-7 text-teal-600" />

              <h2 className="mt-4 font-semibold text-slate-900">
                {item.title}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                {item.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </main>
  );
}
