import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

/**
 * Single shared server-side client, using the service_role key so it
 * bypasses RLS. Never import this from client components -- the key
 * must not reach the browser. Access control stays in the app's own
 * requireAdmin() checks, same boundary as the JSON-file storage this
 * replaces.
 */
export function getSupabaseClient(): SupabaseClient {
  if (client) return client;

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error("SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY are not set. Copy .env.example to .env.local and fill them in.");
  }

  client = createClient(url, key, {
    auth: { persistSession: false },
    // Next.js patches the global fetch to cache requests by default, even
    // on routes marked force-dynamic -- without this override, admin
    // writes (confirmed via the theme endpoint) succeed but reads kept
    // serving the stale cached response instead of the new value.
    global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }) },
  });
  return client;
}
