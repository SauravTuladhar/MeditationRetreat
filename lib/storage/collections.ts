import { JsonStore, JsonSettingsStore } from "./jsonStore";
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
} from "@/lib/types";
import { DEFAULT_THEME } from "@/lib/theme/defaultTheme";

// One typed Store/SettingsStore per collection. This file is the ONLY
// place that knows storage is JSON-file-backed -- swapping to a database
// later means rewriting JsonStore/JsonSettingsStore usages here against
// the same Store<T>/SettingsStore<T> interfaces (lib/storage/types.ts),
// with zero changes anywhere else in the app.
export const postsStore = new JsonStore<BlogPost>("posts.json");
export const retreatsStore = new JsonStore<Retreat>("retreats.json");
export const timetableStore = new JsonStore<TimetableRow>("timetable.json");
export const galleryImagesStore = new JsonStore<GalleryImage>("gallery-images.json");
export const galleryAlbumsStore = new JsonStore<GalleryAlbum>("gallery-albums.json");
export const pagesStore = new JsonStore<PageDoc>("pages.json");
export const inquiriesStore = new JsonStore<Inquiry>("inquiries.json");

export const donationsSettingsStore = new JsonSettingsStore<DonationSettings>("donations.json", {
  intro: "",
  bank: { accountName: "", bankName: "", accountNumber: "" },
});

export const themeSettingsStore = new JsonSettingsStore<ThemeSettings>("theme.json", DEFAULT_THEME);

export const localeStore = new JsonSettingsStore<LocaleStrings>("locale-en.json", {});
