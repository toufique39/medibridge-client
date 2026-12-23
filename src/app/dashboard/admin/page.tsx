
import {
  Users,
  Stethoscope,
  CalendarDays,
  CreditCard,
} from "lucide-react";
import Link from "next/link";

export default function AdminDashboardPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10">
      <div className="mx-auto max-w-7xl space-y-8">

        <div>
          <p className="text-sm font-medium text-teal-600">
            ADMINISTRATION
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Admin Dashboard
          </h1>

          <p className="mt-2 text-slate-500">
            Manage MediBridge healthcare operations.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {[
            {
              title: "Total Users",
              description: "Manage registered accounts.",
              icon: Users,
            },
            {
              title: "Doctor Verification",
              description: "Review specialist applications.",
              icon: Stethoscope,
            },
            {
              title: "Appointments",
              description: "Monitor platform bookings.",
              icon: CalendarDays,
            },
            {
              title: "Transactions",
              description: "Audit payment records.",
              icon: CreditCard,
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

          <Link href="/admin/doctors">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md">
              <Stethoscope className="size-7 text-teal-600" />

              <h2 className="mt-4 font-semibold text-slate-900">
                Doctor Verification
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Review specialist applications.
              </p>
            </div>
          </Link>

        </div>

      </div>
    </main>
  );
}
