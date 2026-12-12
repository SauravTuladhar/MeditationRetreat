import { redirect } from "next/navigation";
import { hasValidSessionCookie } from "@/lib/auth/session";
import AdminShell from "@/components/admin/AdminShell";

export default function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  if (!hasValidSessionCookie()) {
    redirect("/admin/login");
  }
  return <AdminShell>{children}</AdminShell>;
}
