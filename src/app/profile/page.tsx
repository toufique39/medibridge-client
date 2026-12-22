import RoleGuard from "@/components/auth/role-guard";

export default function ProfilePage() {
  return (
    <RoleGuard>
      <main className="min-h-screen bg-slate-50 p-8">
        <div className="mx-auto max-w-5xl rounded-2xl border bg-white p-8">
          <h1 className="text-2xl font-bold text-slate-900">
            Profile Settings
          </h1>

          <p className="mt-3 text-slate-500">
            Manage your personal information and account preferences.
          </p>
        </div>
      </main>
    </RoleGuard>
  );
}