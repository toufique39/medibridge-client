
import RoleGuard from "@/components/auth/role-guard";

export default function OperatorDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <RoleGuard requiredRole="operator">
      {children}
    </RoleGuard>
  );
}
