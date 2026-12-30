
"use client";

import { useEffect, useState, type FormEvent } from "react";

import { useRouter } from "next/navigation";

import {
  Loader2,
  Plus,
  Trash2,
  ShieldCheck,
  FileText,
  Stethoscope,
} from "lucide-react";

import { toast } from "sonner";

import {
  getDepartments,
  getClinics,
  getMyDoctorProfile,
  submitDoctorProfile,
  type DepartmentOption,
  type ClinicOption,
  type DoctorProfile,
  type DoctorQualificationInput,
} from "@/lib/doctor.service";

interface QualificationForm {
  degree: string;
  institution: string;
  passingYear: string;
}

const emptyQualification: QualificationForm = {
  degree: "",
  institution: "",
  passingYear: "",
};

export default function DoctorOnboardingForm() {
  const router = useRouter();

  // ========================================
  // Catalog Data
  // ========================================

  const [departments, setDepartments] = useState<
    DepartmentOption[]
  >([]);

  const [clinics, setClinics] = useState<
    ClinicOption[]
  >([]);

  const [catalogLoading, setCatalogLoading] =
    useState(true);

  // ========================================
  // Existing Profile
  // ========================================

  const [existingProfile, setExistingProfile] =
    useState<DoctorProfile | null>(null);

  // ========================================
  // Form State
  // ========================================

  const [professionalTitle, setProfessionalTitle] =
    useState("");

  const [bio, setBio] = useState("");

  const [licenseNumber, setLicenseNumber] =
    useState("");

  const [licenseIssuingAuthority, setLicenseIssuingAuthority] =
    useState("BMDC");

  const [documentUrls, setDocumentUrls] =
    useState<string[]>([""]);

  const [specialtyIds, setSpecialtyIds] =
    useState<string[]>([]);

  const [clinicIds, setClinicIds] =
    useState<string[]>([]);

  const [qualifications, setQualifications] =
    useState<QualificationForm[]>([
      emptyQualification,
    ]);

  const [experienceYears, setExperienceYears] =
    useState("0");

  const [languages, setLanguages] =
    useState("Bengali, English");

  const [submitting, setSubmitting] =
    useState(false);

  const [catalogError, setCatalogError] =
    useState("");

  // ========================================
  // Load Catalog and Existing Profile
  // ========================================

  useEffect(() => {
    let active = true;

    async function loadInitialData() {
      try {
        setCatalogLoading(true);

        const [departmentResult, clinicResult] =
          await Promise.all([
            getDepartments(),
            getClinics(),
          ]);

        if (!active) return;

        setDepartments(
          departmentResult.data.departments
        );

        setClinics(
          clinicResult.data.clinics
        );

        try {
          const profileResult =
            await getMyDoctorProfile();

          if (!active) return;

          const profile = profileResult.data.profile;

          setExistingProfile(profile);

          setProfessionalTitle(
            profile.professionalTitle
          );

          setBio(profile.bio);

          setLicenseNumber(
            profile.licenseNumber
          );

          setLicenseIssuingAuthority(
            profile.licenseIssuingAuthority
          );

          setDocumentUrls(
            profile.licenseDocumentUrls.length
              ? profile.licenseDocumentUrls
              : [""]
          );

          setSpecialtyIds(
            profile.specialtyIds
          );

          setClinicIds(
            profile.clinicIds
          );

          setQualifications(
            profile.qualifications.map((item) => ({
              degree: item.degree,
              institution: item.institution,
              passingYear:
                item.passingYear?.toString() ?? "",
            }))
          );

          setExperienceYears(
            profile.experienceYears.toString()
          );

          setLanguages(
            profile.languages.join(", ")
          );

        } catch (profileError) {
          if (
            profileError instanceof Error &&
            !profileError.message.includes(
              "not been submitted"
            )
          ) {
            console.warn(
              "Existing profile unavailable:",
              profileError.message
            );
          }
        }

      } catch (error) {
        console.error("Catalog loading failed:", error);

        if (active) {
          setCatalogError(
            error instanceof Error
              ? error.message
              : "Unable to load departments and clinics."
          );
        }

      } finally {
        if (active) {
          setCatalogLoading(false);
        }
      }
    }

    void loadInitialData();

    return () => {
      active = false;
    };
  }, []);

  // ========================================
  // Department Selection
  // ========================================

  function toggleDepartment(id: string) {
    setSpecialtyIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  // ========================================
  // Clinic Selection
  // ========================================

  function toggleClinic(id: string) {
    setClinicIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  // ========================================
  // Document URL Controls
  // ========================================

  function updateDocumentUrl(
    index: number,
    value: string
  ) {
    setDocumentUrls((previous) =>
      previous.map((url, i) =>
        i === index ? value : url
      )
    );
  }

  function addDocumentUrl() {
    setDocumentUrls((previous) => [
      ...previous,
      "",
    ]);
  }

  function removeDocumentUrl(index: number) {
    setDocumentUrls((previous) =>
      previous.filter((_, i) => i !== index)
    );
  }

  // ========================================
  // Qualification Controls
  // ========================================

  function updateQualification(
    index: number,
    field: keyof QualificationForm,
    value: string
  ) {
    setQualifications((previous) =>
      previous.map((item, i) =>
        i === index
          ? { ...item, [field]: value }
          : item
      )
    );
  }

  function addQualification() {
    setQualifications((previous) => [
      ...previous,
      { ...emptyQualification },
    ]);
  }

  function removeQualification(index: number) {
    setQualifications((previous) =>
      previous.filter((_, i) => i !== index)
    );
  }

  // ========================================
  // Submit Professional Profile
  // ========================================

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (catalogError) {
      toast.error(
        "Unable to load departments. Please retry."
      );
      return;
    }

    const documents = documentUrls
      .map((url) => url.trim())
      .filter(Boolean);

    if (!documents.length) {
      toast.error(
        "At least one license document URL is required."
      );
      return;
    }

    if (!specialtyIds.length) {
      toast.error(
        "Please select at least one medical department."
      );
      return;
    }

    if (
      qualifications.some(
        (item) =>
          !item.degree.trim() ||
          !item.institution.trim()
      )
    ) {
      toast.error(
        "Complete all qualification fields or remove empty entries."
      );
      return;
    }

    const normalizedQualifications: DoctorQualificationInput[] =
      qualifications.map((item) => ({
        degree: item.degree.trim(),
        institution: item.institution.trim(),

        ...(item.passingYear
          ? { passingYear: Number(item.passingYear) }
          : {}),
      }));

    const languageList = [
      ...new Set(
        languages
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      ),
    ];

    if (!languageList.length) {
      toast.error("Enter at least one language.");
      return;
    }

    try {
      setSubmitting(true);

      const result = await submitDoctorProfile({
        professionalTitle,
        bio,
        licenseNumber,
        licenseIssuingAuthority,
        licenseDocumentUrls: documents,
        specialtyIds,
        clinicIds,
        qualifications: normalizedQualifications,
        experienceYears: Number(experienceYears),
        languages: languageList,
      });

      setExistingProfile(
        result.data.profile
      );

      toast.success(
        result.message ||
          "Professional profile submitted successfully."
      );

      router.refresh();

    } catch (error) {
      console.error(
        "Doctor profile submission failed:",
        error
      );

      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to submit doctor profile."
      );

    } finally {
      setSubmitting(false);
    }
  }

  // ========================================
  // Status Display
  // ========================================

  if (
    existingProfile?.verificationStatus === "approved" ||
    existingProfile?.verificationStatus === "suspended"
  ) {
    return (
      <div className="rounded-2xl border bg-white p-6 shadow-sm">

        <ShieldCheck className="size-10 text-teal-600" />

        <h2 className="mt-4 text-xl font-bold text-slate-900">
          Professional Profile
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Current verification status:
          {" "}
          <strong>
            {existingProfile.verificationStatus}
          </strong>
        </p>

        {existingProfile.suspensionReason && (
          <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {existingProfile.suspensionReason}
          </p>
        )}

      </div>
    );
  }

  // ========================================
  // Loading
  // ========================================

  if (catalogLoading) {
    return (
      <div className="flex min-h-60 items-center justify-center">
        <Loader2 className="size-7 animate-spin text-teal-600" />
      </div>
    );
  }

  // ========================================
  // Render Form
  // ========================================

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8"
    >

      {catalogError && (
        <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {catalogError}
        </div>
      )}

      {/* Professional Information */}

      <section className="space-y-5 rounded-2xl border bg-white p-6">

        <div className="flex items-center gap-3">
          <Stethoscope className="size-6 text-teal-600" />

          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Professional Information
            </h2>

            <p className="text-sm text-slate-500">
              Tell us about your medical profession.
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">

          <div className="space-y-2">
            <label htmlFor="title" className="text-sm font-medium">
              Professional Title
            </label>

            <input
              id="title"
              required
              maxLength={120}
              value={professionalTitle}
              onChange={(e) => setProfessionalTitle(e.target.value)}
              placeholder="e.g. Consultant Cardiologist"
              className="h-11 w-full rounded-lg border px-3 text-sm"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="experience" className="text-sm font-medium">
              Years of Experience
            </label>

            <input
              id="experience"
              required
              type="number"
              min="0"
              max="70"
              value={experienceYears}
              onChange={(e) => setExperienceYears(e.target.value)}
              className="h-11 w-full rounded-lg border px-3 text-sm"
            />
          </div>

        </div>

        <div className="space-y-2">
          <label htmlFor="bio" className="text-sm font-medium">
            Professional Biography
          </label>

          <textarea
            id="bio"
            required
            minLength={30}
            maxLength={2000}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={5}
            placeholder="Describe your specialization and professional experience..."
            className="w-full rounded-lg border p-3 text-sm"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="languages" className="text-sm font-medium">
            Languages Spoken
          </label>

          <input
            id="languages"
            value={languages}
            onChange={(e) => setLanguages(e.target.value)}
            placeholder="Bengali, English"
            className="h-11 w-full rounded-lg border px-3 text-sm"
          />

          <p className="text-xs text-slate-500">
            Separate multiple languages using commas.
          </p>
        </div>

      </section>

      {/* Medical License */}

      <section className="space-y-5 rounded-2xl border bg-white p-6">

        <div className="flex items-center gap-3">
          <FileText className="size-6 text-teal-600" />

          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Medical License
            </h2>

            <p className="text-sm text-slate-500">
              Submit your professional registration details.
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">

          <div className="space-y-2">
            <label htmlFor="licenseNumber" className="text-sm font-medium">
              License / Registration Number
            </label>

            <input
              id="licenseNumber"
              required
              value={licenseNumber}
              onChange={(e) => setLicenseNumber(e.target.value)}
              className="h-11 w-full rounded-lg border px-3 text-sm"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="authority" className="text-sm font-medium">
              Issuing Authority
            </label>

            <input
              id="authority"
              required
              value={licenseIssuingAuthority}
              onChange={(e) => setLicenseIssuingAuthority(e.target.value)}
              className="h-11 w-full rounded-lg border px-3 text-sm"
            />
          </div>

        </div>

        <div className="space-y-3">

          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">
              License Documents
            </label>

            <button
              type="button"
              onClick={addDocumentUrl}
              className="flex items-center gap-1 text-sm font-medium text-teal-700"
            >
              <Plus className="size-4" />
              Add Document
            </button>
          </div>

          {documentUrls.map((url, index) => (
            <div
              key={index}
              className="flex gap-2"
            >
              <input
                type="url"
                required={index === 0}
                value={url}
                onChange={(e) =>
                  updateDocumentUrl(index, e.target.value)
                }
                placeholder="https://secure-storage.example.com/license.pdf"
                className="h-11 min-w-0 flex-1 rounded-lg border px-3 text-sm"
              />

              {documentUrls.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeDocumentUrl(index)}
                  aria-label="Remove document"
                  className="rounded-lg border px-3 text-red-600"
                >
                  <Trash2 className="size-4" />
                </button>
              )}
            </div>
          ))}

          <p className="text-xs leading-5 text-amber-700">
            Submit HTTPS document URLs from secure storage. Do not use public links for confidential medical credentials.
          </p>

        </div>

      </section>

      {/* Qualifications */}

      <section className="space-y-5 rounded-2xl border bg-white p-6">

        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">
            Education & Qualifications
          </h2>

          <button
            type="button"
            onClick={addQualification}
            className="flex items-center gap-1 text-sm font-semibold text-teal-700"
          >
            <Plus className="size-4" />
            Add Qualification
          </button>
        </div>

        {qualifications.map((item, index) => (
          <div
            key={index}
            className="grid gap-4 rounded-xl bg-slate-50 p-4 md:grid-cols-3"
          >

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Degree
              </label>

              <input
                required
                value={item.degree}
                onChange={(e) =>
                  updateQualification(
                    index,
                    "degree",
                    e.target.value
                  )
                }
                placeholder="MBBS"
                className="h-10 w-full rounded-lg border bg-white px-3 text-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Institution
              </label>

              <input
                required
                value={item.institution}
                onChange={(e) =>
                  updateQualification(
                    index,
                    "institution",
                    e.target.value
                  )
                }
                placeholder="University / Institution"
                className="h-10 w-full rounded-lg border bg-white px-3 text-sm"
              />
            </div>

            <div className="flex items-end gap-2">
              <div className="flex-1 space-y-2">
                <label className="text-sm font-medium">
                  Passing Year
                </label>

                <input
                  type="number"
                  min="1950"
                  max={new Date().getFullYear()}
                  value={item.passingYear}
                  onChange={(e) =>
                    updateQualification(
                      index,
                      "passingYear",
                      e.target.value
                    )
                  }
                  placeholder="2020"
                  className="h-10 w-full rounded-lg border bg-white px-3 text-sm"
                />
              </div>

              {qualifications.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeQualification(index)}
                  aria-label="Remove qualification"
                  className="h-10 rounded-lg border bg-white px-3 text-red-600"
                >
                  <Trash2 className="size-4" />
                </button>
              )}
            </div>

          </div>
        ))}

      </section>

      {/* Departments */}

      <section className="space-y-5 rounded-2xl border bg-white p-6">

        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Medical Specialties
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Select the departments relevant to your practice.
          </p>
        </div>

        {departments.length === 0 ? (
          <p className="text-sm text-slate-500">
            No active departments are available.
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">

            {departments.map((department) => (
              <label
                key={department._id}
                className="flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition hover:border-teal-400"
              >
                <input
                  type="checkbox"
                  checked={specialtyIds.includes(department._id)}
                  onChange={() => toggleDepartment(department._id)}
                  className="size-4 accent-teal-600"
                />

                <span className="text-sm font-medium text-slate-700">
                  {department.name}
                </span>
              </label>
            ))}

          </div>
        )}

      </section>

      {/* Clinics */}

      <section className="space-y-4 rounded-2xl border bg-white p-6">

        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Clinic Affiliation
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Select associated clinics, if applicable.
          </p>
        </div>

        {clinics.length === 0 ? (
          <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-500">
            No active partner clinics are currently listed. You can submit your profile without a clinic affiliation.
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">

            {clinics.map((clinic) => (
              <label
                key={clinic._id}
                className="flex cursor-pointer items-center gap-3 rounded-lg border p-3"
              >
                <input
                  type="checkbox"
                  checked={clinicIds.includes(clinic._id)}
                  onChange={() => toggleClinic(clinic._id)}
                  className="size-4 accent-teal-600"
                />

                <span className="text-sm">
                  <strong>{clinic.name}</strong>
                  <span className="block text-xs text-slate-500">
                    {clinic.address.city}
                  </span>
                </span>
              </label>
            ))}

          </div>
        )}

      </section>

      {/* Existing Verification Status */}

      {existingProfile?.verificationStatus === "rejected" && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4">
          <h3 className="font-semibold text-red-800">
            Previous Application Rejected
          </h3>

          <p className="mt-2 text-sm text-red-700">
            {existingProfile.rejectionReason ||
              "Please update your professional information and resubmit."}
          </p>
        </div>
      )}

      {/* Final Notice */}

      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <ShieldCheck className="mt-0.5 size-5 shrink-0 text-amber-700" />

        <p className="text-sm leading-6 text-amber-800">
          Your application will remain pending until an
          administrator reviews your submitted credentials.
          Submitting information does not automatically verify
          your medical qualifications.
        </p>
      </div>

      <button
        type="submit"
        disabled={submitting || !departments.length || !!catalogError}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal-600 font-semibold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="size-5 animate-spin" />
            Submitting Application...
          </>
        ) : (
          existingProfile?.verificationStatus === "rejected"
            ? "Resubmit Professional Profile"
            : "Submit for Verification"
        )}
      </button>

    </form>
  );
}
