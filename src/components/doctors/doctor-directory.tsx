
import Link from "next/link";

import {
  Search,
  MapPin,
  Stethoscope,
  Star,
  ShieldCheck,
  BriefcaseMedical,
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
} from "lucide-react";

import type {
  PublicDoctor,
  PublicDepartment,
  DoctorSearchParams,
} from "@/types/public";

// ========================================
// Props
// ========================================

interface DoctorDirectoryProps {
  doctors: PublicDoctor[];

  departments: PublicDepartment[];

  filters: DoctorSearchParams;

  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// ========================================
// Format Helpers
// ========================================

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

function getNextAvailableDate(value: string | Date | null) {
  if (!value) return null;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return date.toLocaleString("en-BD", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

// ========================================
// Pagination URL Helper
// ========================================

function createPageHref(
  filters: DoctorSearchParams,
  page: number
) {
  const params = new URLSearchParams();

  if (filters.keyword) {
    params.set("keyword", filters.keyword);
  }

  if (filters.department) {
    params.set("department", filters.department);
  }

  if (filters.city) {
    params.set("city", filters.city);
  }

  if (filters.minFee !== undefined) {
    params.set("minFee", String(filters.minFee));
  }

  if (filters.maxFee !== undefined) {
    params.set("maxFee", String(filters.maxFee));
  }

  params.set("sort", filters.sort ?? "rating_desc");

  params.set("page", String(page));

  return `/doctors?${params.toString()}`;
}

// ========================================
// Doctor Card
// ========================================

function DoctorCard({
  doctor,
}: {
  doctor: PublicDoctor;
}) {
  const nextAvailable = getNextAvailableDate(
    doctor.nextAvailableAt
  );

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-900/5">

      <div className="space-y-5 p-6">

        {/* Doctor Identity */}

        <div className="flex items-start gap-4">

          <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-100 to-cyan-100 text-lg font-bold text-teal-800">
            {getInitials(doctor.doctorName) || (
              <Stethoscope className="size-7" />
            )}
          </div>

          <div className="min-w-0 flex-1">

            <div className="mb-2 flex items-center gap-1 text-xs font-semibold text-green-700">
              <ShieldCheck className="size-4" />
              Verified Specialist
            </div>

            <h2 className="line-clamp-1 text-lg font-bold text-slate-900">
              {doctor.doctorName}
            </h2>

            <p className="mt-1 line-clamp-1 text-sm text-slate-500">
              {doctor.professionalTitle}
            </p>

          </div>
        </div>

        {/* Departments */}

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

        {/* Doctor Information */}

        <div className="grid grid-cols-2 gap-3">

          <div className="rounded-xl bg-slate-50 p-3">
            <BriefcaseMedical className="size-5 text-teal-600" />

            <p className="mt-2 text-sm font-semibold text-slate-900">
              {doctor.experienceYears} Years
            </p>

            <p className="text-xs text-slate-500">
              Experience
            </p>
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

        {/* Description */}

        <p className="line-clamp-2 min-h-12 text-sm leading-6 text-slate-500">
          {doctor.bio}
        </p>

        {/* Clinic Location */}

        <div className="space-y-2">

          {doctor.clinics.length > 0 ? (
            doctor.clinics.slice(0, 2).map((clinic, index) => (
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

        {/* Fee */}

        <div className="flex items-center justify-between rounded-xl border border-slate-100 p-3">

          <div>
            <p className="text-xs text-slate-500">
              Starting Consultation Fee
            </p>

            <p className="mt-1 font-bold text-slate-900">
              {formatFee(doctor.minimumAvailableFeeMinor)}
            </p>
          </div>

          <div
            className={`rounded-full px-2.5 py-1 text-xs font-medium ${
              doctor.isAcceptingPatients &&
              nextAvailable
                ? "bg-green-50 text-green-700"
                : "bg-amber-50 text-amber-700"
            }`}
          >
            {doctor.isAcceptingPatients &&
            nextAvailable
              ? "Booking available"
              : "Not available"}
          </div>

        </div>

        {/* Next Available Time */}

        {nextAvailable && (
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <CalendarClock className="size-4 text-teal-600" />
            Next available: {nextAvailable}
          </div>
        )}

      </div>

      {/* Actions */}

      <div className="grid grid-cols-2 gap-3 border-t border-slate-100 bg-slate-50/70 p-4">

        <Link
          href={`/doctors/${doctor.id}`}
          className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition hover:border-teal-300 hover:text-teal-700"
        >
          View Profile
        </Link>

        <Link
          href={`/doctors/${doctor.id}#appointments`}
          className={`inline-flex h-10 items-center justify-center rounded-lg px-3 text-sm font-semibold transition ${
            doctor.isAcceptingPatients && nextAvailable
              ? "bg-teal-600 text-white hover:bg-teal-700"
              : "bg-slate-200 text-slate-500"
          }`}
        >
          Book Appointment
        </Link>

      </div>

    </article>
  );
}

// ========================================
// Main Doctor Directory
// ========================================

export default function DoctorDirectory({
  doctors,
  departments,
  filters,
  pagination,
}: DoctorDirectoryProps) {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Header */}

      <section className="bg-gradient-to-br from-teal-50 via-white to-sky-50 px-5 py-16 sm:px-8">

        <div className="mx-auto max-w-7xl">

          <span className="text-sm font-semibold uppercase tracking-wider text-teal-700">
            Find Your Specialist
          </span>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Discover Trusted Medical Specialists
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Search verified medical professionals, compare consultation
            fees and explore healthcare specialists by location.
          </p>

        </div>

      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[280px_1fr]">

        {/* ==================================
            SEARCH FILTERS
        ================================== */}

        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="mb-6 flex items-center gap-2">
            <SlidersHorizontal className="size-5 text-teal-600" />

            <h2 className="font-bold text-slate-900">
              Search Filters
            </h2>
          </div>

          <form
            action="/doctors"
            method="GET"
            className="space-y-5"
          >

            {/* Keyword */}

            <div className="space-y-2">

              <label
                htmlFor="keyword"
                className="text-sm font-semibold text-slate-700"
              >
                Doctor Name / Specialty
              </label>

              <div className="relative">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />

                <input
                  id="keyword"
                  name="keyword"
                  defaultValue={filters.keyword ?? ""}
                  maxLength={100}
                  placeholder="Search doctors..."
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
                />
              </div>

            </div>

            {/* Department */}

            <div className="space-y-2">

              <label
                htmlFor="department"
                className="text-sm font-semibold text-slate-700"
              >
                Medical Department
              </label>

              <select
                id="department"
                name="department"
                defaultValue={filters.department ?? ""}
                className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-teal-500"
              >

                <option value="">
                  All Departments
                </option>

                {departments.map((department) => (
                  <option
                    key={department._id}
                    value={department.slug}
                  >
                    {department.name}
                  </option>
                ))}

              </select>

            </div>

            {/* City */}

            <div className="space-y-2">

              <label
                htmlFor="city"
                className="text-sm font-semibold text-slate-700"
              >
                Location / City
              </label>

              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />

                <input
                  id="city"
                  name="city"
                  defaultValue={filters.city ?? ""}
                  maxLength={100}
                  placeholder="e.g. Dhaka"
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-sm outline-none focus:border-teal-500"
                />
              </div>

            </div>

            {/* Fee Range */}

            <div className="space-y-3">

              <label className="text-sm font-semibold text-slate-700">
                Consultation Fee (BDT)
              </label>

              <div className="grid grid-cols-2 gap-3">

                <input
                  type="number"
                  name="minFee"
                  min="0"
                  step="0.01"
                  defaultValue={filters.minFee}
                  placeholder="Minimum"
                  className="h-11 min-w-0 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-teal-500"
                />

                <input
                  type="number"
                  name="maxFee"
                  min="0"
                  step="0.01"
                  defaultValue={filters.maxFee}
                  placeholder="Maximum"
                  className="h-11 min-w-0 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-teal-500"
                />

              </div>

              <p className="text-xs text-slate-400">
                Filters upcoming available BDT consultation slots.
              </p>

            </div>

            {/* Sorting */}

            <div className="space-y-2">

              <label
                htmlFor="sort"
                className="text-sm font-semibold text-slate-700"
              >
                Sort By
              </label>

              <select
                id="sort"
                name="sort"
                defaultValue={filters.sort ?? "rating_desc"}
                className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-teal-500"
              >
                <option value="rating_desc">
                  Highest Rated
                </option>

                <option value="experience_desc">
                  Most Experienced
                </option>

                <option value="newest">
                  Recently Added
                </option>

              </select>

            </div>

            <input type="hidden" name="page" value="1" />

            {/* Apply Filters */}

            <button
              type="submit"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-teal-600 text-sm font-semibold text-white transition hover:bg-teal-700"
            >
              <Search className="size-4" />
              Apply Filters
            </button>

            {/* Reset */}

            <Link
              href="/doctors"
              className="flex h-10 items-center justify-center rounded-xl border border-slate-200 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              Clear All Filters
            </Link>

          </form>

        </aside>

        {/* ==================================
            SEARCH RESULTS
        ================================== */}

        <div className="space-y-7">

          {/* Results Header */}

          <div className="flex flex-wrap items-center justify-between gap-3">

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Medical Specialists
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {pagination.total} verified specialist
                {pagination.total === 1 ? "" : "s"} found
              </p>
            </div>

            <div className="rounded-full bg-teal-50 px-4 py-2 text-xs font-semibold text-teal-700">
              Page {pagination.page} of {pagination.totalPages}
            </div>

          </div>

          {/* Doctor Results */}

          {doctors.length === 0 ? (

            <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">

              <Stethoscope className="mx-auto size-12 text-slate-300" />

              <h3 className="mt-5 text-xl font-semibold text-slate-900">
                No Specialists Found
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                No verified specialists match your current search
                filters. Try changing the department, location
                or consultation fee range.
              </p>

              <Link
                href="/doctors"
                className="mt-6 inline-flex h-10 items-center rounded-full bg-teal-600 px-6 text-sm font-semibold text-white hover:bg-teal-700"
              >
                Clear Filters
              </Link>

            </div>

          ) : (

            <div className="grid gap-6 md:grid-cols-2">

              {doctors.map((doctor) => (
                <DoctorCard
                  key={doctor.id}
                  doctor={doctor}
                />
              ))}

            </div>

          )}

          {/* ==================================
              PAGINATION
          ================================== */}

          {pagination.totalPages > 1 && (

            <nav
              aria-label="Doctor search pagination"
              className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6"
            >

              <p className="text-sm text-slate-500">
                Showing page {pagination.page} of{" "}
                {pagination.totalPages}
              </p>

              <div className="flex gap-2">

                {pagination.page > 1 ? (
                  <Link
                    href={createPageHref(
                      filters,
                      pagination.page - 1
                    )}
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <ChevronLeft className="size-4" />
                    Previous
                  </Link>
                ) : (
                  <span className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-100 px-4 text-sm text-slate-300">
                    <ChevronLeft className="size-4" />
                    Previous
                  </span>
                )}

                {pagination.page < pagination.totalPages ? (
                  <Link
                    href={createPageHref(
                      filters,
                      pagination.page + 1
                    )}
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-teal-600 px-4 text-sm font-semibold text-white hover:bg-teal-700"
                  >
                    Next
                    <ChevronRight className="size-4" />
                  </Link>
                ) : (
                  <span className="inline-flex h-10 items-center gap-2 rounded-lg bg-slate-100 px-4 text-sm text-slate-400">
                    Next
                    <ChevronRight className="size-4" />
                  </span>
                )}

              </div>

            </nav>

          )}

        </div>

      </section>

    </main>
  );
}
