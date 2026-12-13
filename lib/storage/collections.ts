import { SupabaseStore, SupabaseSettingsStore } from "./supabaseStore";
import type {
  BlogPost,
  Retreat,
  TimetableRow,
  GalleryImage,
  GalleryAlbum,
  PageDoc,
  DonationSettings,
  ThemeSettings,
  LocaleStrings,
  Inquiry,
  SiteIdentitySettings,
} from "@/lib/types";
import { DEFAULT_THEME } from "@/lib/theme/defaultTheme";

// One typed Store/SettingsStore per collection. This file is the ONLY
// place that knows storage is Supabase-backed -- swapping to a different
// database later means rewriting SupabaseStore/SupabaseSettingsStore
// usages here against the same Store<T>/SettingsStore<T> interfaces
// (lib/storage/types.ts), with zero changes anywhere else in the app.
export const postsStore = new SupabaseStore<BlogPost>("posts");
export const retreatsStore = new SupabaseStore<Retreat>("retreats");
export const timetableStore = new SupabaseStore<TimetableRow>("timetable");
export const galleryImagesStore = new SupabaseStore<GalleryImage>("gallery-images");
export const galleryAlbumsStore = new SupabaseStore<GalleryAlbum>("gallery-albums");
export const pagesStore = new SupabaseStore<PageDoc>("pages");
export const inquiriesStore = new SupabaseStore<Inquiry>("inquiries");

export const donationsSettingsStore = new SupabaseSettingsStore<DonationSettings>("donations", {
  intro: "",
  bank: { accountName: "", bankName: "", accountNumber: "" },
});

export const themeSettingsStore = new SupabaseSettingsStore<ThemeSettings>("theme", DEFAULT_THEME);

export const siteIdentityStore = new SupabaseSettingsStore<SiteIdentitySettings>("site-identity", {
  name: "Serene Mountain Sangha",
});

export const localeStore = new SupabaseSettingsStore<LocaleStrings>("locale-en", {});
