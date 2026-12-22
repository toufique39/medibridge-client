
import Link from "next/link";

interface DoctorsPageProps {
  searchParams: Promise<{
    department?: string;
    city?: string;
  }>;
}

export default async function DoctorsPage({
  searchParams,
}: DoctorsPageProps) {
  const params = await searchParams;

  const department = params.department || "";
  const city = params.city || "";

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-20">

      <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

        <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">
          MediBridge Specialist Search
        </p>

        <h1 className="mt-3 text-3xl font-bold text-slate-900">
          Find Medical Specialists
        </h1>

        <p className="mt-3 text-slate-500">
          Your selected search criteria:
        </p>

        <div className="mt-6 flex flex-wrap gap-3">

          {department && (
            <span className="rounded-full bg-teal-50 px-4 py-2 text-sm font-medium text-teal-700">
              Specialty: {department}
            </span>
          )}

          {city && (
            <span className="rounded-full bg-sky-50 px-4 py-2 text-sm font-medium text-sky-700">
              City: {city}
            </span>
          )}

        </div>

        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">

          <p className="font-semibold text-slate-800">
            Doctor search results
          </p>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            The database-driven specialist catalog and filtering
            functionality will be implemented in the next
            development substep.
          </p>

        </div>

        <Link
          href="/"
          className="mt-6 inline-flex items-center text-sm font-semibold text-teal-700 hover:text-teal-800"
        >
          ← Back to Homepage
        </Link>

      </div>

    </main>
  );
}
