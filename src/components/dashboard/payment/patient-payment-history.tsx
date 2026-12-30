"use client";

import { useCallback, useEffect, useState } from "react";

import Link from "next/link";

import {
  CreditCard,
  CalendarDays,
  Clock,
  ReceiptText,
  ArrowLeft,
  ArrowRight,
  Loader2,
  RefreshCw,
  Wallet,
  CheckCircle2,
  XCircle,
  Clock3,
   Download
} from "lucide-react";

import { toast } from "sonner";

import { getAccessToken } from "@/lib/auth.service";

import type {
  PatientPayment,
  PatientPaymentListResponse,
} from "@/types/payment";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

function formatMoney(amountMinor: number, currency: string) {


    
  try {
    return new Intl.NumberFormat("en-BD", {
      style: "currency",
      currency: currency || "BDT",
      maximumFractionDigits: 2,
    }).format(amountMinor / 100);
  } catch {
    return `${(amountMinor / 100).toFixed(2)} ${currency}`;
  }
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(value));
}

function formatStatus(status: string) {
  const normalized = status.toLowerCase();

  switch (normalized) {
    case "paid":
    case "success":
    case "completed":
      return {
        label: "Paid",
        className: "border-emerald-200 bg-emerald-50 text-emerald-700",
        icon: CheckCircle2,
      };

    case "failed":
    case "failure":
      return {
        label: "Failed",
        className: "border-red-200 bg-red-50 text-red-700",
        icon: XCircle,
      };

    case "cancelled":
    case "canceled":
      return {
        label: "Cancelled",
        className: "border-slate-200 bg-slate-100 text-slate-600",
        icon: XCircle,
      };

    default:
      return {
        label: "Pending",
        className: "border-amber-200 bg-amber-50 text-amber-700",
        icon: Clock3,
      };
  }
}

function PaymentCard({
  payment,
}: {
  payment: PatientPayment;
}) {
  const status = formatStatus(payment.status);
  const StatusIcon = status.icon;
  const [isDownloading, setIsDownloading] = useState(false);
  const isPaid = payment.status.toLowerCase() === "paid";

  async function handleDownloadReceipt() {
    if (!isPaid) {
      toast.error("Receipt is available after payment confirmation.");
      return;
    }

    setIsDownloading(true);

    try {
      const token = await getAccessToken();

      if (!token) {
        throw new Error("Please sign in again.");
      }

      const response = await fetch(
        `${API_URL}/api/payments/${payment.id}/receipt`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          credentials: "include",
          cache: "no-store",
        },
      );

      if (!response.ok) {
        const result = await response.json().catch(() => null);

        throw new Error(
          result?.message ?? "Unable to download your receipt.",
        );
      }

      const contentType = response.headers.get("content-type") ?? "";

      if (!contentType.includes("application/pdf")) {
        throw new Error("The server did not return a valid PDF receipt.");
      }

      const blob = await response.blob();
      const fileUrl = URL.createObjectURL(blob);
      const safeReference = payment.bookingReference.replace(
        /[^a-zA-Z0-9_-]/g,
        "-",
      );

      const link = document.createElement("a");
      link.href = fileUrl;
      link.download = `MediBridge-Receipt-${safeReference}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(fileUrl);

      toast.success("Payment receipt downloaded successfully.");
    } catch (error) {
      console.error("Receipt download error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to download the receipt.",
      );
    } finally {
      setIsDownloading(false);
    }
  }

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <CreditCard size={23} />
          </div>

          <div>
            <p className="text-xs uppercase tracking-wider text-slate-500">
              Booking Reference
            </p>

            <p className="mt-1 break-all text-sm font-semibold text-slate-900">
              {payment.bookingReference}
            </p>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${status.className}`}
        >
          <StatusIcon size={14} />
          {status.label}
        </span>
      </div>

      {/* Amount */}
      <div className="mt-7 rounded-xl bg-slate-50 p-5">
        <p className="text-xs font-medium text-slate-500">
          Transaction Amount
        </p>

        <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
          {formatMoney(payment.amountMinor, payment.currency)}
        </p>
      </div>

      {/* Transaction information */}
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <p className="text-xs text-slate-500">
            Transaction ID
          </p>

          <p className="mt-1 break-all text-sm font-medium text-slate-800">
            {payment.transactionId || "Not available yet"}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">
            Payment Provider
          </p>

          <p className="mt-1 text-sm font-medium capitalize text-slate-800">
            {payment.provider.replaceAll("_", " ")}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">
            Transaction Date
          </p>

          <p className="mt-1 flex items-center gap-2 text-sm font-medium text-slate-800">
            <CalendarDays size={15} className="shrink-0 text-teal-600" />
            {formatDate(payment.createdAt)}
          </p>
        </div>

        {payment.appointment && (
          <div>
            <p className="text-xs text-slate-500">
              Appointment Date
            </p>

            <p className="mt-1 flex items-center gap-2 text-sm font-medium text-slate-800">
              <Clock size={15} className="shrink-0 text-teal-600" />
              {formatDate(payment.appointment.startAt)}
            </p>
          </div>
        )}
      </div>

      {/* Related appointment */}
      {payment.appointment && (
        <div className="mt-6 border-t border-slate-100 pt-5">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Related Consultation
          </p>

          <h3 className="mt-2 font-semibold text-slate-900">
            {payment.appointment.doctor.name}
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            {payment.appointment.doctor.professionalTitle}
          </p>

          {payment.appointment.clinic && (
            <p className="mt-2 text-sm text-slate-500">
              {payment.appointment.clinic.name}
              {payment.appointment.clinic.city
                ? `, ${payment.appointment.clinic.city}`
                : ""}
            </p>
          )}

          <p className="mt-2 text-xs capitalize text-slate-500">
            Consultation mode: {payment.appointment.mode.replaceAll("_", " ")}
          </p>
        </div>
      )}

     {/* PDF Receipt Download */}
<div className="mt-6 border-t border-slate-100 pt-5">
  {isPaid ? (
    <button
      type="button"
      onClick={handleDownloadReceipt}
      disabled={isDownloading}
      className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {isDownloading ? (
        <Loader2 size={17} className="animate-spin" />
      ) : (
        <Download size={17} />
      )}

      {isDownloading ? "Preparing Receipt..." : "Download PDF Receipt"}
    </button>
  ) : (
    <p className="flex items-center gap-2 text-xs text-slate-500">
      <ReceiptText size={16} />
      Receipt will be available after payment confirmation.
    </p>
  )}
</div>
    </article>
  );
}

export function PatientPaymentHistory() {
  const [payments, setPayments] = useState<PatientPayment[]>([]);

  const [page, setPage] = useState(1);

  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const loadPayments = useCallback(
    async (signal: AbortSignal) => {
      setIsLoading(true);
      setError(null);

      try {
        const token = await getAccessToken();

        if (!token) {
          throw new Error("Please sign in to view payment history.");
        }

        const params = new URLSearchParams({
          page: String(page),
          limit: "10",
        });

        const response = await fetch(
          `${API_URL}/api/payments/me?${params.toString()}`,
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
            result?.message ?? "Unable to load payment history.",
          );
        }

        const data = result.data as PatientPaymentListResponse;

        setPayments(data.items);
        setPagination(data.pagination);
      } catch (err) {
        if (signal.aborted) return;

        const message =
          err instanceof Error
            ? err.message
            : "Something went wrong while loading payment history.";

        setError(message);
        setPayments([]);
      } finally {
        if (!signal.aborted) {
          setIsLoading(false);
        }
      }
    },
    [page],
  );

  useEffect(() => {
    const controller = new AbortController();

    (async () => {
      await loadPayments(controller.signal);
    })();

    return () => controller.abort();
  }, [loadPayments, refreshKey]);

  return (
    <div className="space-y-7">
      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-teal-600">
            Patient Dashboard
          </span>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Payment History
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            Review your consultation transactions and payment statuses.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700">
          <Wallet size={18} className="text-teal-600" />
          {pagination.total} transaction
          {pagination.total === 1 ? "" : "s"}
        </div>
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="flex min-h-64 items-center justify-center rounded-2xl border border-slate-200 bg-white">
          <div className="text-center">
            <Loader2 className="mx-auto size-8 animate-spin text-teal-600" />

            <p className="mt-3 text-sm text-slate-500">
              Loading payment history...
            </p>
          </div>
        </div>
      )}

      {/* Error */}
      {!isLoading && error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
          <XCircle className="mx-auto size-9 text-red-600" />

          <h2 className="mt-4 font-semibold text-red-900">
            Unable to Load Payment History
          </h2>

          <p className="mt-2 text-sm text-red-700">
            {error}
          </p>

          <button
            type="button"
            onClick={() => setRefreshKey((current) => current + 1)}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-red-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-800"
          >
            <RefreshCw size={15} />
            Try Again
          </button>
        </div>
      )}

      {/* Payment list */}
      {!isLoading && !error && payments.length > 0 && (
        <>
          <div className="space-y-5">
            {payments.map((payment) => (
              <PaymentCard key={payment.id} payment={payment} />
            ))}
          </div>

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-slate-200 pt-6">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((current) => current - 1)}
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
                onClick={() => setPage((current) => current + 1)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </>
      )}

      {/* Empty state */}
      {!isLoading && !error && payments.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
            <Wallet size={30} />
          </div>

          <h2 className="mt-5 text-xl font-bold text-slate-900">
            No Payment Records Yet
          </h2>

          <p className="mx-auto mt-2 max-w-lg text-sm leading-7 text-slate-600">
            Your consultation payment transactions will appear here
            after payment records are created.
          </p>

          <Link
            href="/doctors"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700"
          >
            Explore Specialists
            <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </div>
  );
}