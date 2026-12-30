"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

import {
  CalendarDays,
  Clock,
  MapPin,
  Video,
  Building2,
  ArrowLeft,
  ArrowRight,
  Loader2,
  CalendarCheck,
  XCircle,
  RefreshCw,
} from "lucide-react";

import { toast } from "sonner";

import { getAccessToken } from "@/lib/auth.service";

import type {
  PatientAppointment,
  PatientAppointmentFilter,
  PatientAppointmentListResponse,
  PatientAppointmentStatus,
} from "@/types/appointment";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

const FILTERS: {
  label: string;
  value: PatientAppointmentFilter;
}[] = [
  { label: "Upcoming", value: "upcoming" },
  { label: "Completed", value: "completed" },
  { label: "Cancelled", value: "cancelled" },
  { label: "All", value: "all" },
];

function formatAppointmentDate(value: string) {
  return new Intl.DateTimeFormat("en-BD", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

function formatAppointmentTime(start: string, end: string) {
  const formatter = new Intl.DateTimeFormat("en-BD", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  return `${formatter.format(new Date(start))} - ${formatter.format(
    new Date(end),
  )}`;
}

function formatFee(amountMinor: number, currency: string) {
  return new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amountMinor / 100);
}

function getStatusStyle(status: PatientAppointmentStatus) {
  switch (status) {
    case "pending":
      return "bg-amber-50 text-amber-700 border-amber-200";

    case "confirmed":
      return "bg-blue-50 text-blue-700 border-blue-200";

    case "in_progress":
      return "bg-violet-50 text-violet-700 border-violet-200";

    case "completed":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";

    case "cancelled":
      return "bg-red-50 text-red-700 border-red-200";

    default:
      return "bg-slate-50 text-slate-700 border-slate-200";
  }
}

function getStatusLabel(status: PatientAppointmentStatus) {
  switch (status) {
    case "in_progress":
      return "In Progress";

    default:
      return status.charAt(0).toUpperCase() + status.slice(1);
  }
}

function getPaymentStatusLabel(
  status: PatientAppointment["paymentStatus"],
) {
  switch (status) {
    case "unpaid":
      return "Unpaid";
    case "paid":
      return "Paid";
    case "refunded":
      return "Refunded";
    default:
      return "Failed";
  }
}

function getPaymentStatusStyle(
  status: PatientAppointment["paymentStatus"],
) {
  switch (status) {
    case "paid":
      return "text-emerald-700";
    case "failed":
      return "text-red-700";
    case "unpaid":
    default:
      return "text-amber-700";
  }
}

function AppointmentCard({
  appointment,
  onCancel,
  isCancelling,
}: {
  appointment: PatientAppointment;
  onCancel: (id: string) => void;
  isCancelling: boolean;
}) {
  const [showCancelConfirmation, setShowCancelConfirmation] =
    useState(false);
  const [currentTime, setCurrentTime] = useState<number | null>(null);

  useEffect(() => {
    const updateCurrentTime = () => setCurrentTime(Date.now());

    updateCurrentTime();
    const intervalId = window.setInterval(updateCurrentTime, 60_000);

    return () => window.clearInterval(intervalId);
  }, []);

  const canCancel =
    appointment.status === "pending" &&
    appointment.paymentStatus !== "paid" &&
    currentTime !== null &&
    new Date(appointment.startAt).getTime() > currentTime;

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6">
      {/* Top row */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Booking Reference
          </p>

          <p className="mt-1 break-all text-sm font-semibold text-slate-900">
            {appointment.bookingReference}
          </p>
        </div>

        <span
          className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${getStatusStyle(
            appointment.status,
          )}`}
        >
          {getStatusLabel(appointment.status)}
        </span>
      </div>

      {/* Doctor information */}
      <div className="mt-6 flex items-start gap-4">
        <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
          <CalendarCheck size={27} />
        </div>

        <div className="min-w-0">
          <h3 className="text-lg font-bold text-slate-900">
            {appointment.doctor.name}
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            {appointment.doctor.professionalTitle}
          </p>
        </div>
      </div>

      {/* Appointment details */}
      <div className="mt-6 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
        <div className="flex items-start gap-3">
          <CalendarDays className="mt-0.5 size-4 shrink-0 text-teal-600" />

          <div>
            <p className="text-xs text-slate-500">
              Appointment Date
            </p>

            <p className="mt-1 text-sm font-medium text-slate-800">
              {formatAppointmentDate(appointment.startAt)}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Clock className="mt-0.5 size-4 shrink-0 text-teal-600" />

          <div>
            <p className="text-xs text-slate-500">
              Consultation Time
            </p>

            <p className="mt-1 text-sm font-medium text-slate-800">
              {formatAppointmentTime(
                appointment.startAt,
                appointment.endAt,
              )}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          {appointment.mode === "online" ? (
            <Video className="mt-0.5 size-4 shrink-0 text-teal-600" />
          ) : (
            <Building2 className="mt-0.5 size-4 shrink-0 text-teal-600" />
          )}

          <div>
            <p className="text-xs text-slate-500">
              Consultation Mode
            </p>

            <p className="mt-1 text-sm font-medium capitalize text-slate-800">
              {appointment.mode.replaceAll("_", " ")}
            </p>
          </div>
        </div>

        {appointment.clinic && (
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 size-4 shrink-0 text-teal-600" />

            <div>
              <p className="text-xs text-slate-500">
                Medical Center
              </p>

              <p className="mt-1 text-sm font-medium text-slate-800">
                {appointment.clinic.name}
              </p>

              {appointment.clinic.city && (
                <p className="mt-1 text-xs text-slate-500">
                  {appointment.clinic.city}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Payment status and fee */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
        <div>
          <p className="text-xs text-slate-500">
            Consultation Fee
          </p>

          <p className="mt-1 text-lg font-bold text-slate-900">
            {formatFee(
              appointment.feeAmountMinor,
              appointment.currency,
            )}
          </p>
        </div>

        <div className="text-right">
          <p className="text-xs text-slate-500">
            Payment Status
          </p>

          <p
            className={`mt-1 text-sm font-semibold ${getPaymentStatusStyle(
              appointment.paymentStatus,
            )}`}
          >
            {getPaymentStatusLabel(appointment.paymentStatus)}
          </p>
        </div>
      </div>

      {/* Cancellation */}
      {canCancel && (
        <div className="mt-5 border-t border-slate-100 pt-5">
          {showCancelConfirmation ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4">
              <p className="text-sm font-semibold text-red-900">
                Cancel this appointment?
              </p>

              <p className="mt-1 text-xs leading-5 text-red-800">
                This action will release the appointment slot.
                You cannot undo this cancellation.
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  disabled={isCancelling}
                  onClick={() => onCancel(appointment.id)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-red-800 disabled:opacity-60"
                >
                  {isCancelling ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    <XCircle size={14} />
                  )}

                  Confirm Cancellation
                </button>

                <button
                  type="button"
                  disabled={isCancelling}
                  onClick={() => setShowCancelConfirmation(false)}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Keep Appointment
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setShowCancelConfirmation(true)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-red-600 transition-colors hover:text-red-700"
            >
              <XCircle size={17} />
              Cancel Appointment
            </button>
          )}
        </div>
      )}
    </article>
  );
}

export function PatientAppointments() {
  const [filter, setFilter] =
    useState<PatientAppointmentFilter>("upcoming");

  const [page, setPage] = useState(1);

  const [items, setItems] = useState<PatientAppointment[]>([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [refreshKey, setRefreshKey] = useState(0);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const loadAppointments = useCallback(async (signal: AbortSignal) => {
    const token = await getAccessToken();

    if (!token) {
      throw new Error("Please sign in to view your appointments.");
    }

    const params = new URLSearchParams({
      status: filter,
      page: String(page),
      limit: "10",
    });

    const response = await fetch(
      `${API_URL}/api/appointments/me?${params.toString()}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        credentials: "include",
        cache: "no-store",
        signal,
      },
    );

    const result = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(
        result?.message ?? "Unable to load your appointments.",
      );
    }

    return result.data as PatientAppointmentListResponse;
  }, [filter, page]);

  useEffect(() => {
    const controller = new AbortController();

    void loadAppointments(controller.signal)
      .then((data) => {
        if (controller.signal.aborted) return;

        setItems(data.items);
        setPagination(data.pagination);
        setError(null);
      })
      .catch((err) => {
        if (controller.signal.aborted) return;

        const message =
          err instanceof Error
            ? err.message
            : "Something went wrong while loading appointments.";

        setError(message);
        setItems([]);
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, [loadAppointments, refreshKey]);

  function handleFilterChange(nextFilter: PatientAppointmentFilter) {
    if (nextFilter === filter && page === 1) {
      return;
    }

    setIsLoading(true);
    setError(null);

    if (nextFilter !== filter) {
      setFilter(nextFilter);
    }

    if (page !== 1) {
      setPage(1);
    }
  }

  function handlePageChange(nextPage: number) {
    if (nextPage === page) {
      return;
    }

    setIsLoading(true);
    setPage(nextPage);
  }

  async function handleCancelAppointment(appointmentId: string) {
    setCancellingId(appointmentId);

    try {
      const token = await getAccessToken();

      if (!token) {
        throw new Error("Please sign in again.");
      }

      const response = await fetch(
        `${API_URL}/api/appointments/${appointmentId}/cancel`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          credentials: "include",
        },
      );

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          result?.message ?? "Unable to cancel this appointment.",
        );
      }

      toast.success(
        result?.message ?? "Appointment cancelled successfully.",
      );

      setCancellingId(null);

      // Refresh the appointment list from the backend.
      setRefreshKey((current) => current + 1);
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Something went wrong during cancellation.",
      );

      setCancellingId(null);
    }
  }

  return (
    <div className="space-y-7">
      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-teal-600">
            Patient Dashboard
          </span>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            My Appointments
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            View your consultation schedule and manage your appointments.
          </p>
        </div>

        <Link
          href="/doctors"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
        >
          Find Specialists
          <ArrowRight size={17} />
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
        {FILTERS.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => handleFilterChange(item.value)}
            className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
              filter === item.value
                ? "bg-teal-600 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:border-teal-300 hover:text-teal-700"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="flex min-h-64 items-center justify-center rounded-2xl border border-slate-200 bg-white">
          <div className="text-center">
            <Loader2 className="mx-auto size-8 animate-spin text-teal-600" />

            <p className="mt-3 text-sm text-slate-500">
              Loading appointments...
            </p>
          </div>
        </div>
      )}

      {/* Error */}
      {!isLoading && error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
          <XCircle className="mx-auto size-9 text-red-600" />

          <h2 className="mt-4 font-semibold text-red-900">
            Unable to Load Appointments
          </h2>

          <p className="mt-2 text-sm text-red-700">
            {error}
          </p>

          <button
            type="button"
            onClick={() => {
              setError(null);
              setIsLoading(true);
              setRefreshKey((current) => current + 1);
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-red-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-800"
          >
            <RefreshCw size={15} />
            Try Again
          </button>
        </div>
      )}

      {/* Appointment List */}
      {!isLoading && !error && items.length > 0 && (
        <>
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">
              {pagination.total} appointment
              {pagination.total === 1 ? "" : "s"} found
            </p>

            <span className="text-xs text-slate-500">
              Page {pagination.page} of{" "}
              {Math.max(1, pagination.totalPages)}
            </span>
          </div>

          <div className="space-y-5">
            {items.map((appointment) => (
              <AppointmentCard
                key={appointment.id}
                appointment={appointment}
                onCancel={handleCancelAppointment}
                isCancelling={cancellingId === appointment.id}
              />
            ))}
          </div>

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-slate-200 pt-6">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => handlePageChange(page - 1)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft size={16} />
                Previous
              </button>

              <span className="text-sm text-slate-500">
                {pagination.page} / {pagination.totalPages}
              </span>

              <button
                type="button"
                disabled={page >= pagination.totalPages}
                onClick={() => handlePageChange(page + 1)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </>
      )}

      {/* Empty State */}
      {!isLoading && !error && items.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
            <CalendarDays size={30} />
          </div>

          <h2 className="mt-5 text-xl font-bold text-slate-900">
            {filter === "upcoming"
              ? "No Upcoming Appointments"
              : filter === "completed"
                ? "No Completed Consultations"
                : filter === "cancelled"
                  ? "No Cancelled Appointments"
                  : "No Appointments Yet"}
          </h2>

          <p className="mx-auto mt-2 max-w-lg text-sm leading-7 text-slate-600">
            {filter === "upcoming"
              ? "When you book a consultation, your upcoming appointment details will appear here."
              : "There are no appointments in this category yet."}
          </p>

          {filter === "upcoming" && (
            <Link
              href="/doctors"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700"
            >
              Find a Specialist
              <ArrowRight size={16} />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}