// One-time migration: pushes the existing data/*.json seed content into
// the Supabase tables created by supabase/schema.sql, so swapping
// collections.ts over to Supabase-backed storage doesn't lose anything.
//
// Usage (after running supabase/schema.sql in the Supabase SQL editor):
//   node --env-file=.env.local scripts/migrate-to-supabase.mjs

import { readFile } from "fs/promises";
import path from "path";
import { createClient } from "@supabase/supabase-js";

const DATA_DIR = path.join(process.cwd(), "data");

const COLLECTIONS = [
  ["posts.json", "posts"],
  ["retreats.json", "retreats"],
  ["timetable.json", "timetable"],
  ["gallery-images.json", "gallery-images"],
  ["gallery-albums.json", "gallery-albums"],
  ["pages.json", "pages"],
  ["inquiries.json", "inquiries"],
];

const SETTINGS = [
  ["donations.json", "donations"],
  ["theme.json", "theme"],
  ["locale-en.json", "locale-en"],
];

async function readJson(fileName) {
  const raw = await readFile(path.join(DATA_DIR, fileName), "utf-8");
  return JSON.parse(raw);
}

async function main() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.error("SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY are not set. Run with --env-file=.env.local.");
    process.exit(1);
  }
  const supabase = createClient(url, key, { auth: { persistSession: false } });

  for (const [fileName, collection] of COLLECTIONS) {
    const items = await readJson(fileName);
    if (items.length === 0) {
      console.log(`${fileName} -> ${collection}: 0 rows, skipping`);
      continue;
    }
    const rows = items.map((item) => ({ collection, id: item.id, data: item }));
    const { error } = await supabase.from("cms_collections").upsert(rows, { onConflict: "collection,id" });
    if (error) throw new Error(`${fileName}: ${error.message}`);
    console.log(`${fileName} -> ${collection}: ${rows.length} rows`);
  }

  for (const [fileName, key_] of SETTINGS) {
    const data = await readJson(fileName);
    const { error } = await supabase.from("cms_settings").upsert({ key: key_, data }, { onConflict: "key" });
    if (error) throw new Error(`${fileName}: ${error.message}`);
    console.log(`${fileName} -> ${key_}: settings doc written`);
  }

  console.log("Migration complete.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
