
import DoctorOnboardingForm from "@/components/doctor/doctor-onboarding-form";

export default function DoctorVerificationPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10">
      <div className="mx-auto max-w-4xl space-y-8">

        <div>
          <p className="text-sm font-semibold text-teal-600">
            DOCTOR ONBOARDING
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Professional Verification
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
            Complete your professional information and submit
            your medical credentials for administrator review.
          </p>
        </div>

        <DoctorOnboardingForm />

      </div>
    </main>
  );
}
