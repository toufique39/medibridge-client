"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

import {
  CalendarDays,
  CalendarCheck,
  CheckCircle2,
  XCircle,
  CreditCard,
  Clock,
  Video,
  Building2,
  ArrowRight,
  Loader2,
  RefreshCw,
  Wallet,
} from "lucide-react";

import {
  getAccessToken,
} from "@/lib/auth.service";

import type {
  PatientDashboardSummary,
} from "@/types/patient-dashboard";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

function formatMoney(amountMinor: number, currency: string) {
  try {
    return new Intl.NumberFormat("en-BD", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(amountMinor / 100);
  } catch {
    return `${(amountMinor / 100).toFixed(2)} ${currency}`;
  }
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-BD", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

function formatTime(start: string, end: string) {
  const formatter = new Intl.DateTimeFormat("en-BD", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  return `${formatter.format(new Date(start))} – ${formatter.format(
    new Date(end),
  )}`;
}

function getAppointmentStatusClass(status: string) {
  switch (status) {
    case "pending":
      return "bg-amber-50 text-amber-700";

    case "confirmed":
      return "bg-blue-50 text-blue-700";

    case "in_progress":
      return "bg-violet-50 text-violet-700";

    default:
      return "bg-slate-100 text-slate-700";
  }
}

const SUMMARY_CARDS = [
  {
    key: "total",
    title: "Total Appointments",
    icon: CalendarDays,
    iconStyle: "bg-slate-100 text-slate-700",
  },
  {
    key: "upcoming",
    title: "Upcoming",
    icon: Clock,
    iconStyle: "bg-blue-50 text-blue-700",
  },
  {
    key: "completed",
    title: "Completed",
    icon: CheckCircle2,
    iconStyle: "bg-emerald-50 text-emerald-700",
  },
  {
    key: "cancelled",
    title: "Cancelled",
    icon: XCircle,
    iconStyle: "bg-red-50 text-red-700",
  },
] as const;

export function PatientDashboardOverview() {
  const [summary, setSummary] =
    useState<PatientDashboardSummary | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const loadDashboard = useCallback(
    async (signal: AbortSignal) => {
      try {
        const token = await getAccessToken();

        if (!token) {
          throw new Error("Please sign in to access your dashboard.");
        }

        const response = await fetch(
          `${API_URL}/api/appointments/dashboard-summary`,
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
            result?.message ?? "Unable to load dashboard information.",
          );
        }

        setSummary(result.data as PatientDashboardSummary);
      } catch (err) {
        if (signal.aborted) return;

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while loading your dashboard.",
        );
      } finally {
        if (!signal.aborted) {
          setIsLoading(false);
        }
      }
    },
    [],
  );

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => {
      void loadDashboard(controller.signal);
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [loadDashboard, refreshKey]);

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <Loader2 className="mx-auto size-9 animate-spin text-teal-600" />

          <p className="mt-3 text-sm text-slate-500">
            Loading your dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (error || !summary) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
        <XCircle className="mx-auto size-10 text-red-600" />

        <h2 className="mt-4 text-lg font-bold text-red-900">
          Unable to Load Dashboard
        </h2>

        <p className="mt-2 text-sm text-red-700">
          {error ?? "Dashboard information is unavailable."}
        </p>

        <button
          type="button"
          onClick={() => setRefreshKey((value) => value + 1)}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-red-700 px-5 py-3 text-sm font-semibold text-white hover:bg-red-800"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    );
  }

  const stats = summary.appointmentStats;

  return (
    <div className="space-y-10">
      {/* Welcome heading */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-teal-600">
            Patient Dashboard
          </span>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Your Healthcare Overview
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
            Track your appointments, review completed consultations,
            and keep up with your payment records.
          </p>
        </div>

        <Link
          href="/doctors"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
        >
          Find a Specialist
          <ArrowRight size={17} />
        </Link>
      </section>

      {/* Appointment Summary Cards */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            Appointment Summary
          </h2>

          <Link
            href="/dashboard/patient/appointments"
            className="text-sm font-semibold text-teal-700 hover:text-teal-800"
          >
            View All
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {SUMMARY_CARDS.map((card) => {
            const Icon = card.icon;
            const value = stats[card.key];

            return (
              <article
                key={card.key}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">
                      {card.title}
                    </p>

                    <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
                      {value.toLocaleString("en-US")}
                    </p>
                  </div>

                  <div
                    className={`flex size-12 items-center justify-center rounded-xl ${card.iconStyle}`}
                  >
                    <Icon size={24} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Paid Payment Summary */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            Payment Overview
          </h2>

          <Link
            href="/dashboard/patient/payments"
            className="text-sm font-semibold text-teal-700 hover:text-teal-800"
          >
            Payment History
          </Link>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <Wallet size={24} />
            </div>

            <div>
              <p className="font-semibold text-slate-900">
                Confirmed Payments
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Based on recorded paid transactions
              </p>
            </div>
          </div>

          {summary.paymentStats.totals.length > 0 ? (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {summary.paymentStats.totals.map((item) => (
                <div
                  key={item.currency}
                  className="rounded-xl bg-slate-50 p-5"
                >
                  <p className="text-xs font-medium text-slate-500">
                    Total Paid ({item.currency})
                  </p>

                  <p className="mt-2 text-2xl font-bold text-slate-900">
                    {formatMoney(
                      item.totalPaidMinor,
                      item.currency,
                    )}
                  </p>

                  <p className="mt-2 text-xs text-slate-500">
                    {item.paidTransactions} successful transaction
                    {item.paidTransactions === 1 ? "" : "s"}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-6 rounded-xl bg-slate-50 px-5 py-8 text-center text-sm text-slate-500">
              No confirmed payments are recorded yet.
            </p>
          )}

          <p className="mt-5 text-xs text-slate-500">
            Total successful transactions:{" "}
            <strong className="text-slate-700">
              {summary.paymentStats.totalTransactions}
            </strong>
          </p>
        </div>
      </section>

      {/* Upcoming Appointments */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            Upcoming Appointments
          </h2>

          <Link
            href="/dashboard/patient/appointments"
            className="text-sm font-semibold text-teal-700 hover:text-teal-800"
          >
            View All
          </Link>
        </div>

        {summary.upcomingAppointments.length > 0 ? (
          <div className="space-y-4">
            {summary.upcomingAppointments.map((appointment) => (
              <article
                key={appointment.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-4">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                      <CalendarCheck size={24} />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-slate-900">
                          {appointment.doctor.name}
                        </h3>

                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${getAppointmentStatusClass(
                            appointment.status,
                          )}`}
                        >
                          {appointment.status.replaceAll("_", " ")}
                        </span>
                      </div>

                      <p className="mt-1 text-sm text-slate-500">
                        {appointment.doctor.professionalTitle}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays size={14} />
                          {formatDate(appointment.startAt)}
                        </span>

                        <span className="inline-flex items-center gap-1.5">
                          <Clock size={14} />
                          {formatTime(
                            appointment.startAt,
                            appointment.endAt,
                          )}
                        </span>
                      </div>

                      {appointment.clinic && (
                        <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                          <Building2 size={14} />
                          {appointment.clinic.name}
                          {appointment.clinic.city
                            ? `, ${appointment.clinic.city}`
                            : ""}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-600 sm:flex-col sm:items-end">
                    {appointment.mode === "online" ? (
                      <Video size={18} className="text-teal-600" />
                    ) : (
                      <Building2 size={18} className="text-teal-600" />
                    )}

                    <span className="capitalize">
                      {appointment.mode.replaceAll("_", " ")}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
            <CalendarDays className="mx-auto size-10 text-slate-400" />

            <h3 className="mt-4 font-semibold text-slate-900">
              No Upcoming Appointments
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Your next consultations will appear here after booking.
            </p>

            <Link
              href="/doctors"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700"
            >
              Explore Specialists
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </section>

      {/* Quick Links */}
      <section>
        <h2 className="mb-5 text-lg font-bold text-slate-900">
          Quick Access
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/dashboard/patient/appointments"
            className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-teal-300"
          >
            <div className="flex items-center gap-4">
              <div className="flex size-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <CalendarDays size={23} />
              </div>

              <div>
                <p className="font-semibold text-slate-900">
                  My Appointments
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Manage your consultations
                </p>
              </div>
            </div>

            <ArrowRight
              size={19}
              className="text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-teal-700"
            />
          </Link>

          <Link
            href="/dashboard/patient/payments"
            className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-teal-300"
          >
            <div className="flex items-center gap-4">
              <div className="flex size-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <CreditCard size={23} />
              </div>

              <div>
                <p className="font-semibold text-slate-900">
                  Payment History
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Review transactions and receipts
                </p>
              </div>
            </div>

            <ArrowRight
              size={19}
              className="text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-teal-700"
            />
          </Link>
        </div>
      </section>
    </div>
  );
}