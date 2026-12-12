"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();
  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  }
  return (
    <button type="button" onClick={handleLogout} className="rounded-full border border-border px-3 py-1 text-sm hover:bg-primary/10">
      Log out
    </button>
  );
}
