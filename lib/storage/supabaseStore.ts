import { randomUUID } from "crypto";
import { getSupabaseClient } from "./supabaseClient";
import type { Store, SettingsStore } from "./types";

/**
 * Supabase-backed implementation of Store<T>, against the generic
 * cms_collections table (one row per item, keyed by collection+id,
 * the rest of the item stored as jsonb). Same shape as JsonStore in
 * jsonStore.ts so it's a drop-in replacement in collections.ts.
 */
export class SupabaseStore<T extends { id: string }> implements Store<T> {
  constructor(private collection: string) {}

  async list(): Promise<T[]> {
    const { data, error } = await getSupabaseClient().from("cms_collections").select("data").eq("collection", this.collection);
    if (error) throw error;
    return (data ?? []).map((row) => row.data as T);
  }

  async get(id: string): Promise<T | null> {
    const { data, error } = await getSupabaseClient()
      .from("cms_collections")
      .select("data")
      .eq("collection", this.collection)
      .eq("id", id)
      .maybeSingle();
    if (error) throw error;
    return (data?.data as T) ?? null;
  }

  async create(data: Omit<T, "id"> & { id?: string }): Promise<T> {
    const record = { ...data, id: data.id ?? randomUUID() } as T;
    const { error } = await getSupabaseClient()
      .from("cms_collections")
      .insert({ collection: this.collection, id: record.id, data: record });
    if (error) throw error;
    return record;
  }

  async update(id: string, patch: Partial<T>): Promise<T | null> {
    const existing = await this.get(id);
    if (!existing) return null;
    const next = { ...existing, ...patch, id } as T;
    const { error } = await getSupabaseClient()
      .from("cms_collections")
      .update({ data: next, updated_at: new Date().toISOString() })
      .eq("collection", this.collection)
      .eq("id", id);
    if (error) throw error;
    return next;
  }

  async remove(id: string): Promise<boolean> {
    const { error, count } = await getSupabaseClient()
      .from("cms_collections")
      .delete({ count: "exact" })
      .eq("collection", this.collection)
      .eq("id", id);
    if (error) throw error;
    return (count ?? 0) > 0;
  }
}

/** Supabase-backed implementation of SettingsStore<T>, against the
 * generic cms_settings table (one row per settings doc, keyed by key). */
export class SupabaseSettingsStore<T> implements SettingsStore<T> {
  constructor(
    private key: string,
    private defaultValue: T,
  ) {}

  async read(): Promise<T> {
    const { data, error } = await getSupabaseClient().from("cms_settings").select("data").eq("key", this.key).maybeSingle();
    if (error) throw error;
    return (data?.data as T) ?? this.defaultValue;
  }

  async write(value: T): Promise<T> {
    const { error } = await getSupabaseClient()
      .from("cms_settings")
      .upsert({ key: this.key, data: value, updated_at: new Date().toISOString() });
    if (error) throw error;
    return value;
  }
}
