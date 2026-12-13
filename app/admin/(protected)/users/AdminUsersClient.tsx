"use client";

import { useEffect, useState, type FormEvent } from "react";
import type { AdminUser, AdminRole } from "@/lib/storage/adminUsers";
import { inputClass, labelClass, buttonPrimaryClass, buttonSecondaryClass, buttonDangerClass } from "@/components/admin/formStyles";

export default function AdminUsersClient({ currentUserId }: { currentUserId: string }) {
  const [users, setUsers] = useState<AdminUser[] | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<AdminRole>("editor");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function load() {
    const res = await fetch("/api/admin/users");
    setUsers(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  async function handleAdd(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Failed to add user.");
        return;
      }
      setEmail("");
      setPassword("");
      setRole("editor");
      load();
    } finally {
      setSubmitting(false);
    }
  }

  async function changeRole(user: AdminUser, newRole: AdminRole) {
    setError(null);
    const res = await fetch(`/api/admin/users/${user.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: newRole }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data.error || "Failed to change role.");
      return;
    }
    load();
  }

  async function resetPassword(user: AdminUser) {
    const newPassword = prompt(`New password for ${user.email} (min 8 characters):`);
    if (!newPassword) return;
    const res = await fetch(`/api/admin/users/${user.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: newPassword }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data.error || "Failed to reset password.");
      return;
    }
    alert(`Password updated for ${user.email}.`);
  }

  async function remove(user: AdminUser) {
    if (!confirm(`Delete the account for ${user.email}? This can't be undone.`)) return;
    setError(null);
    const res = await fetch(`/api/admin/users/${user.id}`, { method: "DELETE" });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data.error || "Failed to delete user.");
      return;
    }
    load();
  }

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-semibold text-ink">Users</h1>
      <p className="mt-2 text-sm text-muted">
        Owners can do everything, including managing other users. Editors can use every other admin screen. Anyone can change their own
        password from <a href="/admin/account" className="underline">My Account</a>.
      </p>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-700">
          {error}
        </p>
      )}

      {!users ? (
        <p className="mt-6 text-muted">Loading…</p>
      ) : (
        <ul className="mt-6 divide-y divide-border rounded-card border border-border bg-white/40">
          {users.map((user) => (
            <li key={user.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <p className="font-medium text-ink">
                  {user.email} {user.id === currentUserId && <span className="text-xs text-muted">(you)</span>}
                </p>
                <p className="text-xs text-muted">
                  {user.role} · added {new Date(user.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => changeRole(user, user.role === "owner" ? "editor" : "owner")}
                  className={buttonSecondaryClass}
                >
                  Make {user.role === "owner" ? "Editor" : "Owner"}
                </button>
                <button type="button" onClick={() => resetPassword(user)} className={buttonSecondaryClass}>
                  Reset Password
                </button>
                <button type="button" onClick={() => remove(user)} className={buttonDangerClass}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={handleAdd} className="mt-8 max-w-sm space-y-4 rounded-card border border-border bg-white/40 p-6">
        <h2 className="text-lg font-semibold text-ink">Add User</h2>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="password" className={labelClass}>
            Temporary password
          </label>
          <input
            id="password"
            type="text"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="role" className={labelClass}>
            Role
          </label>
          <select id="role" value={role} onChange={(e) => setRole(e.target.value as AdminRole)} className={inputClass}>
            <option value="editor">Editor</option>
            <option value="owner">Owner</option>
          </select>
        </div>
        <button type="submit" disabled={submitting} className={buttonPrimaryClass}>
          {submitting ? "Adding…" : "Add User"}
        </button>
      </form>
    </div>
  );
}
