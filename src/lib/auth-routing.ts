
export function getDashboardPath(
  role: unknown
): string | null {
  switch (role) {
    case "patient":
      return "/dashboard/patient";

    case "operator":
      return "/dashboard/operator";

    case "admin":
      return "/dashboard/admin";

    default:
      return null;
  }
}
