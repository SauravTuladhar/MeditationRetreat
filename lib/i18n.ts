import defaultEnglishStrings from "@/locales/en.json";
import { localeStore } from "@/lib/storage/collections";
import type { LocaleStrings } from "@/lib/types";

/**
 * Multi-language-ready label system. `locales/en.json` ships the full set
 * of keys as the structural source of truth (every UI string the public
 * site/nav uses must have a key here). `data/locale-en.json` holds
 * per-client overrides edited from /admin/locales, merged on top at
 * request time -- so an admin can retitle "Teachings & Media" to
 * "Dharma Talks" without touching code, and a future locale (e.g. "es")
 * would ship as its own locales/es.json + data/locale-es.json pair using
 * the same merge strategy.
 */
export async function getStrings(): Promise<LocaleStrings> {
  const overrides = await localeStore.read();
  return { ...(defaultEnglishStrings as LocaleStrings), ...overrides };
}

export function getDefaultStrings(): LocaleStrings {
  return defaultEnglishStrings as LocaleStrings;
}
