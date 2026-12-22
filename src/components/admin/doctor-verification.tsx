
"use client";

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  CheckCircle2,
  XCircle,
  Clock,
  ShieldCheck,
  FileText,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Ban,
  RotateCcw,
} from "lucide-react";

import { toast } from "sonner";

import {
  getDoctorApplications,
  reviewDoctorApplication,
  type AdminDoctorStatus,
} from "@/lib/admin-doctor.service";

import {
  getDepartments,
  type DepartmentOption,
  type DoctorProfile,
} from "@/lib/doctor.service";

// ========================================
// Types
// ========================================

interface ReviewAction {
  profileId: string;
  doctorName: string;
  status: "approved" | "rejected" | "suspended";
}

const statuses: AdminDoctorStatus[] = [
  "pending",
  "approved",
  "rejected",
  "suspended",
];

// ========================================
// Status Badge
// ========================================

function StatusBadge({
  status,
}: {
  status: AdminDoctorStatus;
}) {
  const styles: Record<AdminDoctorStatus, string> = {
    pending: "bg-amber-100 text-amber-800",
    approved: "bg-emerald-100 text-emerald-800",
    rejected: "bg-red-100 text-red-800",
    suspended: "bg-slate-200 text-slate-700",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${styles[status]}`}
    >
      {status}
    </span>
  );
}

// ========================================
// Main Component
// ========================================

export default function DoctorVerification() {
  const [status, setStatus] =
    useState<AdminDoctorStatus>("pending");

  const [page, setPage] = useState(1);

  const [profiles, setProfiles] = useState<
    DoctorProfile[]
  >([]);

  const [departments, setDepartments] = useState<
    DepartmentOption[]
  >([]);

  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [reviewTarget, setReviewTarget] =
    useState<ReviewAction | null>(null);

  const [reason, setReason] = useState("");

  const [refreshKey, setRefreshKey] = useState(0);

  // ========================================
  // Load Applications
  // ========================================

  const loadApplications = useCallback(async () => {
    try {
      setLoading(true);

      const [result, catalog] = await Promise.all([
        getDoctorApplications(status, page, 10),
        getDepartments(),
      ]);

      setProfiles(result.data.profiles);

      setTotal(result.data.pagination.total);

      setTotalPages(
        Math.max(1, result.data.pagination.totalPages)
      );

      setDepartments(catalog.data.departments);

    } catch (error) {
      console.error(
        "Failed to load doctor applications:",
        error
      );

      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to load doctor applications."
      );

    } finally {
      setLoading(false);
    }
  }, [status, page]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void loadApplications();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [loadApplications, refreshKey]);

  // ========================================
  // Open Review Dialog
  // ========================================

  function openReview(
    profile: DoctorProfile,
    nextStatus: "approved" | "rejected" | "suspended"
  ) {
    setReviewTarget({
      profileId: profile._id,
      doctorName:
        profile.doctorName ?? profile.professionalTitle,
      status: nextStatus,
    });

    setReason("");
  }

  // ========================================
  // Submit Admin Decision
  // ========================================

  async function handleReview() {
    if (!reviewTarget) return;

    const needsReason =
      reviewTarget.status === "rejected" ||
      reviewTarget.status === "suspended";

    if (needsReason && !reason.trim()) {
      toast.error("Please provide a reason.");
      return;
    }

    try {
      setSubmitting(true);

      const result = await reviewDoctorApplication(
        reviewTarget.profileId,
        reviewTarget.status,
        reason.trim() || undefined
      );

      toast.success(result.message);

      setReviewTarget(null);
      setReason("");

      setRefreshKey((previous) => previous + 1);

    } catch (error) {
      console.error(
        "Doctor review action failed:",
        error
      );

      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to update doctor verification."
      );

    } finally {
      setSubmitting(false);
    }
  }

  // ========================================
  // Department Name Helper
  // ========================================

  function getDepartmentName(id: string) {
    return (
      departments.find(
        (department) => department._id === id
      )?.name ?? id
    );
  }

  // ========================================
  // Render
  // ========================================

  return (
    <div className="space-y-6">

      {/* Header */}

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <p className="text-sm font-semibold text-teal-600">
            ADMINISTRATION
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Doctor Verification
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Review medical credentials and manage specialist accounts.
          </p>
        </div>

        <div className="rounded-xl border bg-white px-5 py-3">
          <p className="text-xs text-slate-500">
            Applications
          </p>

          <p className="text-2xl font-bold text-slate-900">
            {total}
          </p>
        </div>

      </div>

      {/* Status Filter */}

      <div className="flex flex-wrap items-center gap-2">

        {statuses.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              setStatus(item);
              setPage(1);
              setReviewTarget(null);
            }}
            className={`rounded-full border px-4 py-2 text-sm font-medium capitalize transition ${
              status === item
                ? "border-teal-600 bg-teal-600 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-teal-300"
            }`}
          >
            {item}
          </button>
        ))}

      </div>

      {/* Application List */}

      {loading ? (
        <div className="flex min-h-60 items-center justify-center">
          <Loader2 className="size-8 animate-spin text-teal-600" />
        </div>

      ) : profiles.length === 0 ? (

        <div className="rounded-2xl border bg-white px-6 py-16 text-center">

          <Clock className="mx-auto size-10 text-slate-300" />

          <h2 className="mt-4 text-lg font-semibold text-slate-900">
            No {status} applications
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Doctor applications in this status will appear here.
          </p>

        </div>

      ) : (

        <div className="space-y-5">

          {profiles.map((profile) => (

            <article
              key={profile._id}
              className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
            >

              {/* Doctor Header */}

              <div className="flex flex-wrap items-start justify-between gap-4">

                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {profile.doctorName ||
                      profile.professionalTitle}
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    {profile.doctorEmail ||
                      `User ID: ${profile.userId}`}
                  </p>

                  <p className="mt-2 text-sm font-medium text-teal-700">
                    {profile.professionalTitle}
                  </p>
                </div>

                <StatusBadge status={profile.verificationStatus} />

              </div>

              {/* Professional Information */}

              <div className="grid gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-2 lg:grid-cols-3">

                <div>
                  <p className="text-xs text-slate-500">
                    License Number
                  </p>

                  <p className="mt-1 font-semibold text-slate-800">
                    {profile.licenseNumber}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">
                    Issuing Authority
                  </p>

                  <p className="mt-1 font-semibold text-slate-800">
                    {profile.licenseIssuingAuthority}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">
                    Experience
                  </p>

                  <p className="mt-1 font-semibold text-slate-800">
                    {profile.experienceYears} years
                  </p>
                </div>

              </div>

              {/* Biography */}

              <div>
                <h3 className="text-sm font-semibold text-slate-800">
                  Professional Biography
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {profile.bio}
                </p>
              </div>

              {/* Specialties */}

              <div>
                <h3 className="text-sm font-semibold text-slate-800">
                  Specialties
                </h3>

                <div className="mt-2 flex flex-wrap gap-2">

                  {profile.specialtyIds.map((id) => (
                    <span
                      key={id}
                      className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700"
                    >
                      {getDepartmentName(id)}
                    </span>
                  ))}

                </div>
              </div>

              {/* Qualifications */}

              <div>
                <h3 className="text-sm font-semibold text-slate-800">
                  Qualifications
                </h3>

                <div className="mt-2 space-y-2">

                  {profile.qualifications.map((item, index) => (
                    <div
                      key={`${item.degree}-${index}`}
                      className="flex flex-wrap justify-between gap-2 rounded-lg border p-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {item.degree}
                        </p>

                        <p className="text-xs text-slate-500">
                          {item.institution}
                        </p>
                      </div>

                      {item.passingYear && (
                        <p className="text-xs text-slate-500">
                          {item.passingYear}
                        </p>
                      )}
                    </div>
                  ))}

                </div>
              </div>

              {/* License Documents */}

              <div>
                <h3 className="text-sm font-semibold text-slate-800">
                  Submitted Documents
                </h3>

                <div className="mt-2 space-y-2">

                  {profile.licenseDocumentUrls.map((url, index) => (
                    <a
                      key={`${url}-${index}`}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-teal-700 hover:underline"
                    >
                      <FileText className="size-4" />
                      View submitted document {index + 1}
                    </a>
                  ))}

                </div>
              </div>

              {/* Previous Decision Reason */}

              {profile.rejectionReason && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                  Previous rejection: {profile.rejectionReason}
                </p>
              )}

              {profile.suspensionReason && (
                <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
                  Suspension reason: {profile.suspensionReason}
                </p>
              )}

              {/* Admin Actions */}

              <div className="flex flex-wrap justify-end gap-3 border-t pt-5">

                {(status === "pending" ||
                  status === "rejected" ||
                  status === "suspended") && (
                  <button
                    type="button"
                    onClick={() =>
                      openReview(profile, "approved")
                    }
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-emerald-600 px-4 text-sm font-semibold text-white hover:bg-emerald-700"
                  >
                    <CheckCircle2 className="size-4" />

                    {status === "suspended"
                      ? "Reactivate"
                      : "Approve"}
                  </button>
                )}

                {status === "pending" && (
                  <button
                    type="button"
                    onClick={() =>
                      openReview(profile, "rejected")
                    }
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-red-200 px-4 text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    <XCircle className="size-4" />
                    Reject
                  </button>
                )}

                {status === "approved" && (
                  <button
                    type="button"
                    onClick={() =>
                      openReview(profile, "suspended")
                    }
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-red-200 px-4 text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    <Ban className="size-4" />
                    Suspend
                  </button>
                )}

              </div>

            </article>

          ))}

        </div>
      )}

      {/* Pagination */}

      {!loading && profiles.length > 0 && (
        <div className="flex items-center justify-between gap-4">

          <p className="text-sm text-slate-500">
            Page {page} of {totalPages}
          </p>

          <div className="flex gap-2">

            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((previous) => previous - 1)}
              className="rounded-lg border p-2 disabled:opacity-40"
              aria-label="Previous page"
            >
              <ChevronLeft className="size-5" />
            </button>

            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((previous) => previous + 1)}
              className="rounded-lg border p-2 disabled:opacity-40"
              aria-label="Next page"
            >
              <ChevronRight className="size-5" />
            </button>

          </div>

        </div>
      )}

      {/* Review Confirmation Dialog */}

      {reviewTarget && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
          role="presentation"
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-title"
            className="w-full max-w-md space-y-5 rounded-2xl bg-white p-6 shadow-2xl"
          >

            <div>
              <h2
                id="review-title"
                className="text-xl font-bold text-slate-900"
              >
                Confirm {reviewTarget.status}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                You are about to {reviewTarget.status} the
                professional profile of{" "}
                <strong>{reviewTarget.doctorName}</strong>.
              </p>
            </div>

            {(reviewTarget.status === "rejected" ||
              reviewTarget.status === "suspended") && (
              <div className="space-y-2">

                <label
                  htmlFor="review-reason"
                  className="text-sm font-medium text-slate-700"
                >
                  Reason *
                </label>

                <textarea
                  id="review-reason"
                  required
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  maxLength={1000}
                  rows={4}
                  placeholder="Explain the decision..."
                  className="w-full rounded-lg border p-3 text-sm"
                />

              </div>
            )}

            <div className="flex justify-end gap-3">

              <button
                type="button"
                disabled={submitting}
                onClick={() => setReviewTarget(null)}
                className="h-10 rounded-lg border px-4 text-sm font-medium"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={
                  submitting ||
                  ((reviewTarget.status === "rejected" ||
                    reviewTarget.status === "suspended") &&
                    !reason.trim())
                }
                onClick={() => void handleReview()}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-teal-600 px-4 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-50"
              >
                {submitting && (
                  <Loader2 className="size-4 animate-spin" />
                )}

                Confirm
              </button>

            </div>

          </section>
        </div>
      )}

    </div>
  );
}
