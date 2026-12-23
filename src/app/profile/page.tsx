import type { Metadata } from "next";

import { ProfileSettingsForm } from "@/components/profile/profile-settings-form";

export const metadata: Metadata = {
  title: "My Profile | MediBridge",
  description: "Manage your MediBridge account and profile information.",
};

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-9">
          <span className="text-sm font-semibold uppercase tracking-wider text-teal-600">
            Account Settings
          </span>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            My Profile
          </h1>

          <p className="mt-3 leading-7 text-slate-600">
            Update your personal information, contact details,
            and profile picture.
          </p>
        </div>

        <ProfileSettingsForm />
      </div>
    </main>
  );
}