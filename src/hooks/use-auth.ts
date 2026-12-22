
"use client";

import { authClient } from "@/lib/auth-client";

export function useAuth() {
  const {
    data: session,
    isPending,
    error,
    refetch,
  } = authClient.useSession();

  const user = session?.user;

  const role = user?.role;

  const isAuthenticated = Boolean(user);

  const isAdmin = role === "admin";

  const isPatient = role === "patient";

  const isOperator = role === "operator";

  return {
    session,
    user,
    role,
    isPending,
    error,
    refetch,
    isAuthenticated,
    isAdmin,
    isPatient,
    isOperator,
  };
}


