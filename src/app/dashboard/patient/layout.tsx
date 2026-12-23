
import RoleGuard from "@/components/auth/role-guard";

export default function PatientDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <RoleGuard requiredRole="patient">
      {children}
    </RoleGuard>
  );
}
