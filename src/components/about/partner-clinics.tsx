import Link from "next/link";
import {
  Building2,
  MapPin,
  ArrowRight,
} from "lucide-react";

import type { PublicClinic } from "@/types/public";

interface PartnerClinicsSectionProps {
  clinics: PublicClinic[] | null;
}

export function PartnerClinicsSection({
  clinics,
}: PartnerClinicsSectionProps) {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-wider text-teal-600">
              Healthcare Network
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Medical Centers on MediBridge
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Explore active medical centers listed on our healthcare
              platform and discover available specialists.
            </p>
          </div>

          <Link
            href="/doctors"
            className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800"
          >
            Explore Specialists
            <ArrowRight size={17} />
          </Link>
        </div>

        {clinics === null ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
            <Building2 className="mx-auto size-10 text-slate-400" />

            <h3 className="mt-4 font-semibold text-slate-900">
              Medical Center Directory Unavailable
            </h3>

            <p className="mt-2 text-sm text-slate-600">
              We could not load the medical center directory right now.
            </p>
          </div>
        ) : clinics.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
            <Building2 className="mx-auto size-10 text-slate-400" />

            <h3 className="mt-4 font-semibold text-slate-900">
              Medical Centers Coming Soon
            </h3>

            <p className="mt-2 text-sm text-slate-600">
              Active medical centers will appear here when they join
              MediBridge.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {clinics.map((clinic) => (
              <article
                key={clinic.id}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg"
              >
                <div className="flex size-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                  <Building2 size={27} />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-slate-900">
                  {clinic.name}
                </h3>

                <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600">
                  {clinic.description ||
                    "Medical center listed on the MediBridge platform."}
                </p>

                {clinic.city && (
                  <div className="mt-5 flex items-center gap-2 text-sm text-slate-500">
                    <MapPin size={16} className="text-teal-600" />
                    {clinic.city}
                  </div>
                )}

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-teal-700">
                    <span className="size-2 rounded-full bg-emerald-500" />
                    Active on MediBridge
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}