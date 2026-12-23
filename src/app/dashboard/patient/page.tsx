
import Link from "next/link";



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

        

        <Link
          href="/dashboard/patient/appointments"
          className="inline-flex h-11 items-center justify-center rounded-xl bg-teal-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
        >
          My Appointments
        </Link>
          
           

        <Link
          href="/dashboard/patient/payments"
          className="inline-flex h-11 items-center justify-center rounded-xl bg-teal-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
        >
          Payment History
        </Link>

      </div>
    </main>
  );
}
