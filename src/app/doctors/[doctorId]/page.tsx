
import SaveButton from "@/components/doctors/save-button";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ArrowLeft,
  BriefcaseMedical,
  MapPin,
  ShieldCheck,
  Star,
  CalendarClock,
  Stethoscope,
} from "lucide-react";

import { getPublicDoctor } from "@/lib/public-data";

function formatFee(amount: number | null) {
  if (amount === null) {
    return "No upcoming fee available";
  }

  return `৳${(amount / 100).toLocaleString("en-BD", {
    minimumFractionDigits: 2,
  })}`;
}

interface DoctorDetailsPageProps {
  params: Promise<{
    doctorId: string;
  }>;
}

export default async function DoctorDetailsPage({
  params,
}: DoctorDetailsPageProps) {
  const { doctorId } = await params;

  let doctor;

  try {
    doctor = await getPublicDoctor(doctorId);
  } catch (error) {
    console.error("Doctor details loading failed:", error);
    throw error;
  }

  if (!doctor) {
    notFound();
  }

  const nextDate = doctor.nextAvailableAt
    ? new Date(doctor.nextAvailableAt).toLocaleString(
        "en-BD",
        {
          dateStyle: "medium",
          timeStyle: "short",
        }
      )
    : null;

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12">

      <div className="mx-auto max-w-5xl space-y-8">

        <Link
          href="/doctors"
          className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800"
        >
          <ArrowLeft className="size-4" />
          Back to Specialists
        </Link>

        {/* Doctor Information */}

        <section className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10">

          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">

            <div className="flex size-24 shrink-0 items-center justify-center rounded-3xl bg-teal-100 text-2xl font-bold text-teal-800">
              {doctor.doctorName
                .trim()
                .split(/\s+/)
                .slice(0, 2)
                .map((item: string) => item[0]?.toUpperCase())
                .join("")}
            </div>

            <div className="flex-1 space-y-3">

              <div className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                <ShieldCheck className="size-4" />
                Verified Specialist
              </div>

              <h1 className="text-3xl font-bold text-slate-900">
                {doctor.doctorName}
              </h1>

              <p className="text-lg text-teal-700">
                {doctor.professionalTitle}
              </p>

              <div className="flex flex-wrap gap-3">

                {doctor.departments.map(
                  (department: {
                    name: string;
                    slug: string;
                  }) => (
                    <Link
                      key={department.slug}
                      href={`/doctors?department=${encodeURIComponent(department.slug)}`}
                      className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700 hover:bg-teal-100"
                    >
                      {department.name}
                    </Link>
                  )
                )}

              </div>

            </div>

          </div>

          <div className="mt-8 grid gap-4 border-t border-slate-100 pt-7 sm:grid-cols-3">

            <div>
              <BriefcaseMedical className="size-5 text-teal-600" />

              <p className="mt-2 text-sm font-bold text-slate-900">
                {doctor.experienceYears} Years
              </p>

              <p className="text-xs text-slate-500">
                Experience
              </p>
            </div>

            <div>
              <Star className="size-5 text-amber-500" />

              <p className="mt-2 text-sm font-bold text-slate-900">
                {doctor.reviewCount > 0
                  ? doctor.ratingAverage.toFixed(1)
                  : "No ratings yet"}
              </p>

              <p className="text-xs text-slate-500">
                {doctor.reviewCount} Patient Reviews
              </p>
            </div>

            <div>
              <CalendarClock className="size-5 text-teal-600" />

              <p className="mt-2 text-sm font-bold text-slate-900">
                {nextDate ?? "No upcoming slots"}
              </p>

              <p className="text-xs text-slate-500">
                Next Available Time
              </p>
            </div>

          </div>

        </section>

        {/* Biography */}

        <section className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-9">

          <h2 className="text-xl font-bold text-slate-900">
            Professional Biography
          </h2>

          <p className="mt-4 whitespace-pre-line text-sm leading-8 text-slate-600">
            {doctor.bio}
          </p>

        </section>

        {/* Clinic Information */}

        <section className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-9">

          <h2 className="text-xl font-bold text-slate-900">
            Clinic & Consultation Locations
          </h2>

          <div className="mt-5 space-y-4">

            {doctor.clinics.length > 0 ? (
              doctor.clinics.map(
                (
                  clinic: {
                    name: string;
                    city: string;
                  },
                  index: number
                ) => (
                  <div
                    key={`${clinic.name}-${index}`}
                    className="flex items-start gap-3 rounded-xl bg-slate-50 p-4"
                  >
                    <MapPin className="mt-1 size-5 text-teal-600" />

                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {clinic.name}
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        {clinic.city}
                      </p>
                    </div>
                  </div>
                )
              )
            ) : (
              <p className="text-sm text-slate-500">
                Clinic information has not been added.
              </p>
            )}

          </div>

        </section>

        {/* Booking Information */}

        <section
          id="appointments"
          className="scroll-mt-24 rounded-3xl border border-teal-100 bg-gradient-to-br from-teal-50 to-white p-7 sm:p-9"
        >

          <div className="flex items-start gap-4">

            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
              <Stethoscope className="size-6" />
            </div>

            <div className="flex-1">

              <h2 className="text-xl font-bold text-slate-900">
                Consultation & Appointment
              </h2>

              <p className="mt-2 text-sm text-slate-600">
                Starting consultation fee:
              </p>

              <p className="mt-1 text-3xl font-bold text-teal-700">
                {formatFee(
                  doctor.minimumAvailableFeeMinor
                )}
              </p>

              <p className="mt-3 text-sm text-slate-500">
                {doctor.isAcceptingPatients
                  ? nextDate
                    ? `Next available consultation: ${nextDate}`
                    : "No upcoming available consultation slot has been published."
                  : "This specialist is not currently accepting appointments."}
              </p>

              {doctor.isAcceptingPatients &&
                doctor.nextAvailableAt && (
                  <Link
                    href={`/appointments/book?doctorId=${doctor.id}`}
                    className="mt-6 inline-flex h-12 items-center justify-center rounded-xl bg-teal-600 px-7 text-sm font-semibold text-white transition hover:bg-teal-700"
                  >
                    Continue to Book Appointment
                  </Link>
                )}

            </div>

          </div>

        </section>

      </div>

      <SaveButton doctorId={doctorId} />
    </main>
  );
}

export const instant = false;
