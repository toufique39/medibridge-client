
"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

import { Loader2, HeartPulse } from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { getDashboardPath } from "@/lib/auth-routing";

type UserRole = "patient" | "operator" | "admin";

interface RoleGuardProps {
  children: React.ReactNode;
  requiredRole?: UserRole;
}

interface SessionUser {
  id: string;
  role?: unknown;
}

export default function RoleGuard({
  children,
  requiredRole,
}: RoleGuardProps) {
  const router = useRouter();
  const pathname = usePathname();

  const {
    data: session,
    isPending,
  } = authClient.useSession();

  const user = session?.user as
    | SessionUser
    | undefined;

  const role = user?.role;

  const isValidRole =
    role === "patient" ||
    role === "operator" ||
    role === "admin";

  const isAuthorized =
    Boolean(user) &&
    isValidRole &&
    (!requiredRole || role === requiredRole);

  useEffect(() => {
    if (isPending) return;

    // User is not authenticated
    if (!user) {
      const callbackUrl = encodeURIComponent(pathname);

      router.replace(`/login?callbackUrl=${callbackUrl}`);
      return;
    }

    // Invalid or unsupported role
    if (!isValidRole) {
      router.replace("/");
      return;
    }

    // Authenticated but trying to access another role's dashboard
    if (requiredRole && role !== requiredRole) {
      const dashboardPath = getDashboardPath(role);

      router.replace(dashboardPath ?? "/");
    }
  }, [
    isPending,
    user?.id,
    isValidRole,
    role,
    requiredRole,
    pathname,
    router,
  ]);

  // Loading state or unauthorized state
  if (isPending || !isAuthorized) {
    return (
      <main className="flex min-h-[65vh] items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4 text-center">

          <div className="flex size-14 items-center justify-center rounded-2xl bg-teal-50">
            <HeartPulse className="size-8 text-teal-600" />
          </div>

          <Loader2 className="size-6 animate-spin text-teal-600" />

          <div>
            <h2 className="font-semibold text-slate-900">
              Verifying your session
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Please wait while we securely verify your access.
            </p>
          </div>

        </div>
      </main>
    );
  }

  return <>{children}</>;
}
