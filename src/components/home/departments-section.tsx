import Link from "next/link";
import { ArrowRight, HeartPulse, Stethoscope } from "lucide-react";

import type { PublicDepartment } from "@/types/public";

interface DepartmentsSectionProps {
  departments: PublicDepartment[];
}

export function DepartmentsSection({
  departments,
}: DepartmentsSectionProps) {
  const hasDepartments = departments.length > 0;

  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-teal-600">
            Medical Departments
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Browse Care by Department
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Find the right specialist by exploring our medical departments and
            specialty areas.
          </p>
        </div>

        {hasDepartments ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {departments.map((department, index) => {
              const Icon = index % 2 === 0 ? Stethoscope : HeartPulse;

              return (
                <Link
                  key={department._id}
                  href={`/doctors?department=${encodeURIComponent(
                    department.slug
                  )}`}
                  className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg"
                >
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                    <Icon size={24} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-semibold text-slate-900">
                      {department.name}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">
                      {department.description}
                    </p>

                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700">
                      View specialists
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center">
            <h3 className="text-lg font-semibold text-slate-900">
              Departments Coming Soon
            </h3>

            <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-600">
              Medical departments will be listed here once they are available.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
