import Link from "next/link";
import {
  ArrowRight,
  BriefcaseMedical,
  CalendarClock,
  MapPin,
  ShieldCheck,
  Star,
} from "lucide-react";

import type { PublicDoctor } from "@/types/public";

interface FeaturedDoctorsSectionProps {
  doctors: PublicDoctor[];
}

function formatFee(amount: number | null) {
  if (amount === null) {
    return "Not available";
  }

  return `৳${(amount / 100).toLocaleString("en-BD", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function FeaturedDoctorsSection({
  doctors,
}: FeaturedDoctorsSectionProps) {
  const hasDoctors = doctors.length > 0;

  return (
    <section className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-wider text-teal-600">
              Featured Specialists
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Meet Our Featured Medical Specialists
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Explore verified doctors selected for their experience, patient
              ratings, and availability.
            </p>
          </div>

          <Link
            href="/doctors"
            className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-800"
          >
            View all doctors
            <ArrowRight size={17} />
          </Link>
        </div>

        {hasDoctors ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {doctors.map((doctor) => (
              <article
                key={doctor.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-900/5"
              >
                <div className="flex flex-1 flex-col space-y-5 p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-100 to-cyan-100 text-lg font-bold text-teal-800">
                      {getInitials(doctor.doctorName)}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="mb-2 flex items-center gap-1 text-xs font-semibold text-green-700">
                        <ShieldCheck className="size-4" />
                        Verified Specialist
                      </div>

                      <h3 className="line-clamp-1 text-lg font-bold text-slate-900">
                        {doctor.doctorName}
                      </h3>

                      <p className="mt-1 line-clamp-1 text-sm text-slate-500">
                        {doctor.professionalTitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex min-h-8 flex-wrap gap-2">
                    {doctor.departments.map((department) => (
                      <span
                        key={department.slug}
                        className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700"
                      >
                        {department.name}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-slate-50 p-3">
                      <BriefcaseMedical className="size-5 text-teal-600" />

                      <p className="mt-2 text-sm font-semibold text-slate-900">
                        {doctor.experienceYears} Years
                      </p>

                      <p className="text-xs text-slate-500">Experience</p>
                    </div>

                    <div className="rounded-xl bg-slate-50 p-3">
                      <Star
                        className={`size-5 ${
                          doctor.reviewCount > 0
                            ? "fill-amber-400 text-amber-400"
                            : "text-slate-400"
                        }`}
                      />

                      <p className="mt-2 text-sm font-semibold text-slate-900">
                        {doctor.reviewCount > 0
                          ? doctor.ratingAverage.toFixed(1)
                          : "No ratings"}
                      </p>

                      <p className="text-xs text-slate-500">
                        {doctor.reviewCount} Reviews
                      </p>
                    </div>
                  </div>

                  <p className="line-clamp-2 min-h-12 text-sm leading-6 text-slate-500">
                    {doctor.bio}
                  </p>

                  <div className="space-y-2">
                    {doctor.clinics.length > 0 ? (
                      doctor.clinics.slice(0, 1).map((clinic, index) => (
                        <div
                          key={`${clinic.name}-${index}`}
                          className="flex items-start gap-2 text-sm text-slate-600"
                        >
                          <MapPin className="mt-0.5 size-4 shrink-0 text-teal-600" />

                          <span>
                            {clinic.name}, {clinic.city}
                          </span>
                        </div>
                      ))
                    ) : (
                      <div className="flex items-center gap-2 text-sm text-slate-400">
                        <MapPin className="size-4" />
                        Clinic information unavailable
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-slate-100 p-3">
                    <div>
                      <p className="text-xs text-slate-500">
                        Starting Consultation Fee
                      </p>

                      <p className="mt-1 font-bold text-slate-900">
                        {formatFee(doctor.minimumAvailableFeeMinor)}
                      </p>
                    </div>

                    {doctor.isAcceptingPatients && doctor.nextAvailableAt && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700">
                        <CalendarClock className="size-3.5" />
                        Booking available
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 border-t border-slate-100 bg-slate-50/70 p-4">
                  <Link
                    href={`/doctors/${doctor.id}`}
                    className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition hover:border-teal-300 hover:text-teal-700"
                  >
                    View Profile
                  </Link>

                  <Link
                    href={`/doctors/${doctor.id}#appointments`}
                    className="inline-flex h-10 items-center justify-center rounded-lg bg-teal-600 px-3 text-sm font-semibold text-white transition hover:bg-teal-700"
                  >
                    Book Appointment
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <h3 className="text-lg font-semibold text-slate-900">
              Featured Specialists Coming Soon
            </h3>

            <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-600">
              Verified medical specialists will appear here as they become
              available for consultations.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
