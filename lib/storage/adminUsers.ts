import { getSupabaseClient } from "./supabaseClient";

export type AdminRole = "owner" | "editor";

export interface AdminUser {
  id: string;
  email: string;
  role: AdminRole;
  createdAt: string;
}

interface AdminUserRow {
  id: string;
  email: string;
  password_hash: string;
  role: AdminRole;
  created_at: string;
}

function toAdminUser(row: AdminUserRow): AdminUser {
  return { id: row.id, email: row.email, role: row.role, createdAt: row.created_at };
}

/** Thin data access for the admin_users table. This has real columns
 * (not jsonb), unlike the generic Store<T>/SettingsStore<T> used for CMS
 * content in lib/storage/collections.ts, so it talks to Supabase directly. */
export async function listAdminUsers(): Promise<AdminUser[]> {
  const { data, error } = await getSupabaseClient().from("admin_users").select("*").order("created_at", { ascending: true });
  if (error) throw error;
  return (data as AdminUserRow[]).map(toAdminUser);
}

export async function getAdminUserByEmail(email: string): Promise<(AdminUser & { passwordHash: string }) | null> {
  const { data, error } = await getSupabaseClient().from("admin_users").select("*").eq("email", email).maybeSingle();
  if (error) throw error;
  if (!data) return null;
  const row = data as AdminUserRow;
  return { ...toAdminUser(row), passwordHash: row.password_hash };
}

export async function getAdminUserById(id: string): Promise<AdminUser | null> {
  const { data, error } = await getSupabaseClient().from("admin_users").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data ? toAdminUser(data as AdminUserRow) : null;
}

export async function createAdminUser(input: { email: string; passwordHash: string; role: AdminRole }): Promise<AdminUser> {
  const { data, error } = await getSupabaseClient()
    .from("admin_users")
    .insert({ email: input.email, password_hash: input.passwordHash, role: input.role })
    .select("*")
    .single();
  if (error) throw error;
  return toAdminUser(data as AdminUserRow);
}

export async function updateAdminUserPassword(id: string, passwordHash: string): Promise<void> {
  const { error } = await getSupabaseClient().from("admin_users").update({ password_hash: passwordHash }).eq("id", id);
  if (error) throw error;
}

export async function updateAdminUserRole(id: string, role: AdminRole): Promise<void> {
  const { error } = await getSupabaseClient().from("admin_users").update({ role }).eq("id", id);
  if (error) throw error;
}

export async function deleteAdminUser(id: string): Promise<void> {
  const { error } = await getSupabaseClient().from("admin_users").delete().eq("id", id);
  if (error) throw error;
}

export async function countOwners(): Promise<number> {
  const { count, error } = await getSupabaseClient().from("admin_users").select("*", { count: "exact", head: true }).eq("role", "owner");
  if (error) throw error;
  return count ?? 0;
}
