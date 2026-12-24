"use client";

import { useCallback, useEffect, useState } from "react";

import {
  CalendarDays,
  Clock,
  Building2,
  Video,
  Plus,
  Pencil,
  Trash2,
  X,
  Save,
  Loader2,
  RefreshCw,
  MapPin,
} from "lucide-react";

import { toast } from "sonner";

import { getAccessToken } from "@/lib/auth.service";

import type {
  OperatorAvailabilitySlot,
  OperatorClinic,
  AvailabilitySlotInput,
  ConsultationMode,
} from "@/types/availability-slot";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

function getDhakaDateString(date: Date): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const year = parts.find((part) => part.type === "year")?.value;
  const month = parts.find((part) => part.type === "month")?.value;
  const day = parts.find((part) => part.type === "day")?.value;

  return `${year}-${month}-${day}`;
}

function getDhakaTimeString(date: Date): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  const hour = parts.find((part) => part.type === "hour")?.value;
  const minute = parts.find((part) => part.type === "minute")?.value;

  return `${hour}:${minute}`;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-BD", {
    timeZone: "Asia/Dhaka",
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

function formatTime(start: string, end: string) {
  const formatter = new Intl.DateTimeFormat("en-BD", {
    timeZone: "Asia/Dhaka",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  return `${formatter.format(new Date(start))} – ${formatter.format(
    new Date(end),
  )}`;
}

function formatFee(amountMinor: number, currency: string) {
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

function getSlotStatusClass(status: string) {
  switch (status) {
    case "available":
      return "border-emerald-200 bg-emerald-50 text-emerald-700";

    case "booked":
    case "reserved":
      return "border-blue-200 bg-blue-50 text-blue-700";

    case "blocked":
      return "border-red-200 bg-red-50 text-red-700";

    default:
      return "border-slate-200 bg-slate-100 text-slate-600";
  }
}

const EMPTY_FORM = {
  date: getDhakaDateString(new Date()),
  startTime: "10:00",
  endTime: "10:30",
  feeAmount: "800",
  mode: "online" as ConsultationMode,
  clinicId: "",
  note: "",
};

export function OperatorSchedule() {
  const [slots, setSlots] = useState<OperatorAvailabilitySlot[]>([]);
  const [clinics, setClinics] = useState<OperatorClinic[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingSlotId, setEditingSlotId] = useState<string | null>(null);

  const [form, setForm] = useState(EMPTY_FORM);

  const [isSaving, setIsSaving] = useState(false);
  const [deletingSlotId, setDeletingSlotId] = useState<string | null>(null);
  const [deleteConfirmationId, setDeleteConfirmationId] = useState<
    string | null
  >(null);

  const [refreshKey, setRefreshKey] = useState(0);

  const loadSchedule = useCallback(async (signal: AbortSignal) => {
    setIsLoading(true);
    setLoadError(null);

    try {
      const token = await getAccessToken();

      if (!token) {
        throw new Error("Please sign in to manage your schedule.");
      }

      const headers = {
        Authorization: `Bearer ${token}`,
      };

      const [slotsResponse, clinicsResponse] = await Promise.all([
        fetch(`${API_URL}/api/slots/me`, {
          headers,
          credentials: "include",
          cache: "no-store",
          signal,
        }),

        fetch(`${API_URL}/api/slots/clinics`, {
          headers,
          credentials: "include",
          cache: "no-store",
          signal,
        }),
      ]);

      const [slotsResult, clinicsResult] = await Promise.all([
        slotsResponse.json().catch(() => null),
        clinicsResponse.json().catch(() => null),
      ]);

      if (!slotsResponse.ok) {
        throw new Error(
          slotsResult?.message ?? "Unable to load availability slots.",
        );
      }

      if (!clinicsResponse.ok) {
        throw new Error(
          clinicsResult?.message ?? "Unable to load affiliated clinics.",
        );
      }

      setSlots(slotsResult.data as OperatorAvailabilitySlot[]);
      setClinics(clinicsResult.data as OperatorClinic[]);
    } catch (error) {
      if (signal.aborted) return;

      setLoadError(
        error instanceof Error
          ? error.message
          : "Something went wrong while loading your schedule.",
      );
    } finally {
      if (!signal.aborted) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => {
      void loadSchedule(controller.signal);
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [loadSchedule, refreshKey]);

  function resetForm() {
    setForm({
      ...EMPTY_FORM,
      date: getDhakaDateString(new Date()),
    });

    setEditingSlotId(null);
    setIsFormOpen(false);
  }

  function startCreating() {
    setForm({
      ...EMPTY_FORM,
      date: getDhakaDateString(new Date()),
    });

    setEditingSlotId(null);
    setIsFormOpen(true);
  }

  function startEditing(slot: OperatorAvailabilitySlot) {
    if (slot.status !== "available") {
      toast.error("Only available slots can be edited.");
      return;
    }

    setEditingSlotId(slot.id);

    setForm({
      date: getDhakaDateString(new Date(slot.startAt)),
      startTime: getDhakaTimeString(new Date(slot.startAt)),
      endTime: getDhakaTimeString(new Date(slot.endAt)),
      feeAmount: String(slot.feeAmountMinor / 100),
      mode: slot.mode,
      clinicId: slot.clinicId ?? "",
      note: slot.note ?? "",
    });

    setIsFormOpen(true);
    setDeleteConfirmationId(null);
  }

  function updateField(
    field: keyof typeof EMPTY_FORM,
    value: string,
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSaveSlot(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const feeAmount = Number(form.feeAmount);

    if (!Number.isFinite(feeAmount) || feeAmount <= 0) {
      toast.error("Enter a valid consultation fee.");
      return;
    }

    if (form.endTime <= form.startTime) {
      toast.error("End time must be later than start time.");
      return;
    }

    if (form.date < getDhakaDateString(new Date())) {
      toast.error("Past dates are not allowed.");
      return;
    }

    if (form.mode === "in_person" && !form.clinicId) {
      toast.error("Please choose an affiliated clinic.");
      return;
    }

    if (
      form.mode === "in_person" &&
      !clinics.some((clinic) => clinic.id === form.clinicId)
    ) {
      toast.error("Please choose a valid affiliated clinic.");
      return;
    }

    const payload: AvailabilitySlotInput = {
      date: form.date,
      startTime: form.startTime,
      endTime: form.endTime,
      feeAmount,
      mode: form.mode,
      clinicId: form.mode === "in_person" ? form.clinicId : "",
      note: form.note.trim(),
    };

    setIsSaving(true);

    try {
      const token = await getAccessToken();

      if (!token) {
        throw new Error("Please sign in again.");
      }

      const endpoint = editingSlotId
        ? `${API_URL}/api/slots/${editingSlotId}`
        : `${API_URL}/api/slots`;

      const response = await fetch(endpoint, {
        method: editingSlotId ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        credentials: "include",
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          result?.message ?? "Unable to save the availability slot.",
        );
      }

      toast.success(
        result?.message ??
          (editingSlotId
            ? "Availability slot updated."
            : "Availability slot created."),
      );

      resetForm();
      setRefreshKey((current) => current + 1);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong while saving the slot.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDeleteSlot(slotId: string) {
    setDeletingSlotId(slotId);

    try {
      const token = await getAccessToken();

      if (!token) {
        throw new Error("Please sign in again.");
      }

      const response = await fetch(
        `${API_URL}/api/slots/${slotId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          credentials: "include",
        },
      );

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          result?.message ?? "Unable to remove this slot.",
        );
      }

      toast.success(
        result?.message ?? "Availability slot removed successfully.",
      );

      setDeleteConfirmationId(null);
      setRefreshKey((current) => current + 1);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to remove this slot.",
      );
    } finally {
      setDeletingSlotId(null);
    }
  }

  const availableCount = slots.filter(
    (slot) => slot.status === "available",
  ).length;

  const bookedCount = slots.filter(
    (slot) => slot.status === "booked" || slot.status === "reserved",
  ).length;

  return (
    <div className="space-y-8">
      {/* Heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-teal-600">
            Operator Dashboard
          </span>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Schedule & Availability
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
            Create and manage consultation slots for your patients.
          </p>
        </div>

        <button
          type="button"
          onClick={startCreating}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
        >
          <Plus size={18} />
          Create Availability
        </button>
      </section>

      {/* Summary */}
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">
            Total Slots
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {slots.length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">
            Available Slots
          </p>
          <p className="mt-2 text-3xl font-bold text-emerald-700">
            {availableCount}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">
            Booked / Reserved Slots
          </p>
          <p className="mt-2 text-3xl font-bold text-blue-700">
            {bookedCount}
          </p>
        </div>
      </section>

      {/* Slot Form */}
      {isFormOpen && (
        <section className="rounded-2xl border border-teal-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-7 flex items-start justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-teal-600">
                Schedule Management
              </span>

              <h2 className="mt-2 text-xl font-bold text-slate-900">
                {editingSlotId
                  ? "Edit Availability Slot"
                  : "Create Availability Slot"}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                All appointment times are interpreted in Asia/Dhaka timezone.
              </p>
            </div>

            <button
              type="button"
              onClick={resetForm}
              disabled={isSaving}
              aria-label="Close slot form"
              className="flex size-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50"
            >
              <X size={19} />
            </button>
          </div>

          <form onSubmit={handleSaveSlot} className="space-y-6">
            <div className="grid gap-5 sm:grid-cols-2">
              {/* Date */}
              <div>
                <label
                  htmlFor="slot-date"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Availability Date
                </label>

                <input
                  id="slot-date"
                  type="date"
                  min={getDhakaDateString(new Date())}
                  required
                  value={form.date}
                  onChange={(event) =>
                    updateField("date", event.target.value)
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                />
              </div>

              {/* Fee */}
              <div>
                <label
                  htmlFor="slot-fee"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Consultation Fee (BDT)
                </label>

                <input
                  id="slot-fee"
                  type="number"
                  min="0.01"
                  max="1000000"
                  step="0.01"
                  required
                  value={form.feeAmount}
                  onChange={(event) =>
                    updateField("feeAmount", event.target.value)
                  }
                  placeholder="Enter fee"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                />
              </div>

              {/* Start */}
              <div>
                <label
                  htmlFor="slot-start"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Start Time
                </label>

                <input
                  id="slot-start"
                  type="time"
                  required
                  value={form.startTime}
                  onChange={(event) =>
                    updateField("startTime", event.target.value)
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                />
              </div>

              {/* End */}
              <div>
                <label
                  htmlFor="slot-end"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  End Time
                </label>

                <input
                  id="slot-end"
                  type="time"
                  required
                  value={form.endTime}
                  onChange={(event) =>
                    updateField("endTime", event.target.value)
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                />
              </div>
            </div>

            {/* Mode */}
            <div>
              <label
                htmlFor="slot-mode"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Consultation Mode
              </label>

              <select
                id="slot-mode"
                value={form.mode}
                onChange={(event) => {
                  const mode = event.target.value as ConsultationMode;

                  setForm((current) => ({
                    ...current,
                    mode,
                    clinicId: mode === "online" ? "" : current.clinicId,
                  }));
                }}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              >
                <option value="online">Online Consultation</option>
                <option value="in_person">In-Person Consultation</option>
              </select>
            </div>

            {/* Clinic */}
            {form.mode === "in_person" && (
              <div>
                <label
                  htmlFor="slot-clinic"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Affiliated Medical Center
                </label>

                <select
                  id="slot-clinic"
                  required
                  value={form.clinicId}
                  onChange={(event) =>
                    updateField("clinicId", event.target.value)
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                >
                  <option value="">
                    Select an affiliated clinic
                  </option>

                  {clinics.map((clinic) => (
                    <option key={clinic.id} value={clinic.id}>
                      {clinic.name}
                      {clinic.city ? ` — ${clinic.city}` : ""}
                    </option>
                  ))}
                </select>

                {clinics.length === 0 && (
                  <p className="mt-2 text-sm text-amber-700">
                    No active affiliated clinic is available. Add an
                    approved clinic affiliation before creating an
                    in-person slot.
                  </p>
                )}
              </div>
            )}

            {/* Note */}
            <div>
              <label
                htmlFor="slot-note"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Additional Note (Optional)
              </label>

              <textarea
                id="slot-note"
                rows={3}
                maxLength={300}
                value={form.note}
                onChange={(event) =>
                  updateField("note", event.target.value)
                }
                placeholder="Add a short note for this availability slot..."
                className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />

              <p className="mt-1 text-right text-xs text-slate-500">
                {form.note.length}/300
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-6">
              <button
                type="button"
                disabled={isSaving}
                onClick={resetForm}
                className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={
                  isSaving ||
                  (form.mode === "in_person" && clinics.length === 0)
                }
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSaving ? (
                  <Loader2 size={17} className="animate-spin" />
                ) : (
                  <Save size={17} />
                )}

                {isSaving
                  ? "Saving..."
                  : editingSlotId
                    ? "Update Slot"
                    : "Create Slot"}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Loading */}
      {isLoading && (
        <div className="flex min-h-52 items-center justify-center rounded-2xl border border-slate-200 bg-white">
          <Loader2 className="size-8 animate-spin text-teal-600" />
        </div>
      )}

      {/* Error */}
      {!isLoading && loadError && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="font-semibold text-red-900">
            Unable to Load Schedule
          </p>

          <p className="mt-2 text-sm text-red-700">
            {loadError}
          </p>

          <button
            type="button"
            onClick={() => setRefreshKey((value) => value + 1)}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-red-700 px-4 py-2.5 text-sm font-semibold text-white"
          >
            <RefreshCw size={15} />
            Retry
          </button>
        </div>
      )}

      {/* Slot List */}
      {!isLoading && !loadError && (
        <section>
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Your Availability Slots
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Manage your consultation schedule.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setRefreshKey((value) => value + 1)}
              aria-label="Refresh schedule"
              className="flex size-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            >
              <RefreshCw size={17} />
            </button>
          </div>

          {slots.length > 0 ? (
            <div className="space-y-4">
              {slots.map((slot) => {
                const clinic = clinics.find(
                  (item) => item.id === slot.clinicId,
                );

                const isAvailable = slot.status === "available";

                return (
                  <article
                    key={slot.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
                  >
                    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full border px-3 py-1 text-xs font-semibold capitalize ${getSlotStatusClass(
                              slot.status,
                            )}`}
                          >
                            {slot.status.replaceAll("_", " ")}
                          </span>

                          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium capitalize text-slate-600">
                            {slot.mode.replaceAll("_", " ")}
                          </span>
                        </div>

                        <div className="mt-5 flex items-start gap-3">
                          <CalendarDays className="mt-0.5 size-5 shrink-0 text-teal-600" />

                          <div>
                            <p className="font-semibold text-slate-900">
                              {formatDate(slot.startAt)}
                            </p>

                            <p className="mt-1 text-sm text-slate-500">
                              <Clock className="mr-1 inline size-3.5" />
                              {formatTime(slot.startAt, slot.endAt)}
                              {" · Asia/Dhaka"}
                            </p>
                          </div>
                        </div>

                        {slot.mode === "online" ? (
                          <p className="mt-4 flex items-center gap-2 text-sm text-slate-500">
                            <Video size={16} className="text-teal-600" />
                            Online consultation
                          </p>
                        ) : (
                          <p className="mt-4 flex items-center gap-2 text-sm text-slate-500">
                            <MapPin size={16} className="text-teal-600" />
                            {clinic?.name ?? "Affiliated clinic"}
                            {clinic?.city ? `, ${clinic.city}` : ""}
                          </p>
                        )}

                        {slot.note && (
                          <p className="mt-3 text-sm leading-6 text-slate-600">
                            {slot.note}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-row items-center justify-between gap-4 border-t border-slate-100 pt-4 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
                        <p className="text-lg font-bold text-slate-900">
                          {formatFee(
                            slot.feeAmountMinor,
                            slot.currency,
                          )}
                        </p>

                        {isAvailable ? (
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => startEditing(slot)}
                              aria-label="Edit availability slot"
                              className="flex size-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700"
                            >
                              <Pencil size={17} />
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                setDeleteConfirmationId(slot.id)
                              }
                              aria-label="Delete availability slot"
                              className="flex size-10 items-center justify-center rounded-xl border border-red-200 text-red-600 hover:bg-red-50"
                            >
                              <Trash2 size={17} />
                            </button>
                          </div>
                        ) : (
                          <span className="text-xs text-slate-400">
                            Editing unavailable
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Inline delete confirmation */}
                    {deleteConfirmationId === slot.id && (
                      <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4">
                        <p className="text-sm font-semibold text-red-900">
                          Remove this availability slot?
                        </p>

                        <p className="mt-1 text-xs text-red-700">
                          This action cannot be undone.
                        </p>

                        <div className="mt-4 flex flex-wrap gap-3">
                          <button
                            type="button"
                            disabled={deletingSlotId === slot.id}
                            onClick={() => handleDeleteSlot(slot.id)}
                            className="inline-flex items-center gap-2 rounded-lg bg-red-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-red-800 disabled:opacity-60"
                          >
                            {deletingSlotId === slot.id ? (
                              <Loader2 size={14} className="animate-spin" />
                            ) : (
                              <Trash2 size={14} />
                            )}

                            Confirm Delete
                          </button>

                          <button
                            type="button"
                            disabled={deletingSlotId === slot.id}
                            onClick={() => setDeleteConfirmationId(null)}
                            className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                          >
                            Keep Slot
                          </button>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
              <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                <CalendarDays size={30} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                No Availability Slots Yet
              </h3>

              <p className="mx-auto mt-2 max-w-lg text-sm leading-7 text-slate-600">
                Create your first availability slot so patients can
                discover your consultation schedule.
              </p>

              <button
                type="button"
                onClick={startCreating}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700"
              >
                <Plus size={17} />
                Create First Slot
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}