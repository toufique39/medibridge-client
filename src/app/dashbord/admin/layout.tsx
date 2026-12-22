
import RoleGuard from "@/components/auth/role-guard";

export default function AdminDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <RoleGuard requiredRole="admin">
      {children}
    </RoleGuard>
  );
}
