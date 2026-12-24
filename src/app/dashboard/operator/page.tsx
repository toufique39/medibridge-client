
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

        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <div className="flex items-center gap-3">
            <UserRoundCheck className="size-6 text-amber-700" />

            <h2 className="font-semibold text-amber-900">
              Professional Verification Required
            </h2>
          </div>

          <p className="mt-2 text-sm leading-6 text-amber-800">
            Complete your professional profile and submit your
            medical credentials. Restricted doctor services will
            become available after administrator approval.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {[
            {
              title: "My Schedule",
              description: "Manage consultation availability.",
              icon: CalendarDays,
            },
            {
              title: "Patient Queue",
              description: "View upcoming consultations.",
              icon: Users,
            },
            {
              title: "My Earnings",
              description: "Review consultation revenue.",
              icon: Wallet,
            },
            {
              title: "My Profile",
              description: "Manage professional credentials.",
              icon: UserRoundCheck,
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
          <Link
  href="/dashboard/operator/verification"
  className="mt-4 inline-flex h-10 items-center rounded-lg bg-amber-700 px-4 text-sm font-semibold text-white transition hover:bg-amber-800"
>
  Complete Professional Verification
</Link>
<Link href="/dashboard/operator/schedule">
  Schedule & Availability
</Link>

        </div>
      </div>
    </main>
  );
}
