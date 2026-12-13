import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { inquiriesStore } from "@/lib/storage/collections";
import AdminShell from "@/components/admin/AdminShell";

export default async function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  const user = getSessionUser();
  if (!user) {
    redirect("/admin/login");
  }
  const unreadInquiries = (await inquiriesStore.list()).filter((i) => !i.read).length;
  return (
    <AdminShell user={user} unreadInquiries={unreadInquiries}>
      {children}
    </AdminShell>
  );
}
