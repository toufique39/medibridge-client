import OperatorStats from "./stats";

import {
  CalendarDays,
  Users,
  Wallet,
  UserRoundCheck,
} from "lucide-react";
import Link from "next/link";
export default function OperatorDashboardPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10">
      <div className="mx-auto max-w-7xl space-y-8">

        <div>
          <p className="text-sm font-medium text-teal-600">
            SPECIALIST PORTAL
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Doctor Dashboard
          </h1>

          <p className="mt-2 text-slate-500">
            Manage your professional healthcare activities.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {[
            {
              title: "My Schedule",
              href: "/dashboard/operator/schedule",
              description: "Manage consultation availability.",
              icon: CalendarDays,
            },
            {
              title: "Patient Queue",
              href: "/dashboard/operator/appointments",
              description: "View upcoming consultations.",
              icon: Users,
            },
            {
              title: "My Earnings",
              href: "#earnings",
              description: "Review consultation revenue.",
              icon: Wallet,
            },
            {
              title: "My Profile",
              href: "/dashboard/operator/verification",
              description: "Manage professional credentials.",
              icon: UserRoundCheck,
            },
          ].map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-teal-300 hover:shadow-md"
            >
              <item.icon className="size-7 text-teal-600" />
              <h2 className="mt-4 font-semibold text-slate-900">{item.title}</h2>
              <p className="mt-2 text-sm text-slate-500">{item.description}</p>
            </Link>
          ))}
        </div>
      <section id="earnings">
        <h2 className="font-semibold text-slate-900">My Earnings</h2>
        <OperatorStats />
      </section>
      </div>
    </main>
  );
}
