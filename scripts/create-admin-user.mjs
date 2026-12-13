// Creates (or updates, if the email already exists) a row in admin_users.
// There's no other way to get the first account in -- the admin UI's own
// Users screen requires being logged in already.
//
// Usage (after running the admin_users SQL in supabase/schema.sql):
//   node --env-file=.env.local scripts/create-admin-user.mjs --email you@example.com --password 'something-long' --role owner

import { randomBytes, scryptSync } from "crypto";
import { createClient } from "@supabase/supabase-js";

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i += 2) {
    const key = argv[i]?.replace(/^--/, "");
    out[key] = argv[i + 1];
  }
  return out;
}

// Same format/algorithm as lib/auth/passwords.ts's hashPassword -- kept
// inline here since this script runs directly with plain Node, with no
// TypeScript build step.
function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

async function main() {
  const { email, password, role = "owner" } = parseArgs(process.argv.slice(2));
  if (!email || !password) {
    console.error("Usage: node --env-file=.env.local scripts/create-admin-user.mjs --email you@example.com --password '...' --role owner");
    process.exit(1);
  }
  if (password.length < 8) {
    console.error("Password must be at least 8 characters.");
    process.exit(1);
  }
  if (role !== "owner" && role !== "editor") {
    console.error('Role must be "owner" or "editor".');
    process.exit(1);
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.error("SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY are not set. Run with --env-file=.env.local.");
    process.exit(1);
  }
  const supabase = createClient(url, key, { auth: { persistSession: false } });

  const normalizedEmail = email.trim().toLowerCase();
  const { error } = await supabase
    .from("admin_users")
    .upsert({ email: normalizedEmail, password_hash: hashPassword(password), role }, { onConflict: "email" });
  if (error) throw error;

  console.log(`admin_users: upserted ${normalizedEmail} as ${role}.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
