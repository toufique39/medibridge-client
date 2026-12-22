
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { getCurrentSession } from "@/lib/auth.service";
import { getDashboardPath } from "@/lib/auth-routing";

export default function AuthCallbackPage() {
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;

    async function handleAuthCallback() {
      try {
        const result = await getCurrentSession();

        if (cancelled) return;

        if (result.error || !result.data?.user) {
          toast.error("Unable to retrieve your session.");
          router.replace("/login");
          return;
        }

        const user = result.data.user;

        const role = (
          user as typeof user & { role?: unknown }
        ).role;

        const dashboardPath = getDashboardPath(role);

        if (!dashboardPath) {
          toast.error("Your account has an invalid role.");
          router.replace("/login");
          return;
        }

        toast.success(`Welcome to MediBridge, ${user.name}!`);

        router.replace(dashboardPath);
        router.refresh();

      } catch (error) {
        console.error("OAuth callback error:", error);

        if (!cancelled) {
          toast.error("Authentication could not be completed.");
          router.replace("/login");
        }
      }
    }

    void handleAuthCallback();

    return () => {
      cancelled = true;
    };
  }, [router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-cyan-50 via-white to-sky-50 px-5">
      <div className="flex flex-col items-center gap-4 rounded-2xl bg-white p-10 text-center shadow-lg">
        <Loader2 className="size-10 animate-spin text-teal-600" />

        <h1 className="text-xl font-bold text-slate-900">
          Completing Sign In
        </h1>

        <p className="text-sm text-slate-500">
          Please wait while we prepare your MediBridge account.
        </p>
      </div>
    </main>
  );
}
