import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import AdminUsersClient from "./AdminUsersClient";

// Server wrapper so a non-owner never even receives the client bundle for
// this screen -- the API routes it calls are owner-only too (defense in
// depth, not reliant on this redirect alone).
export default function AdminUsersPage() {
  const user = getSessionUser();
  if (!user || user.role !== "owner") {
    redirect("/admin");
  }
  return <AdminUsersClient currentUserId={user.id} />;
}
