// Shared domain types. These are intentionally plain data shapes (no class
// instances) so they serialize cleanly to/from JSON in the storage layer.

export type PublishStatus = "draft" | "published";

export type NavPlacement = "header" | "footer" | "both" | "hidden";

export type RetreatFormat = "Silent" | "Guided" | "Online" | "In-Person";

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  coverImage: string;
  summary: string;
  body: string; // markdown-lite, rendered via lib/markdown.ts
  mediaEmbed?: string; // optional audio/video Dharma talk URL
  tags: string[];
  status: PublishStatus;
  publishDate: string; // ISO date
}

export interface Retreat {
  id: string;
  title: string;
  startDate: string; // ISO date
  endDate?: string; // ISO date
  teacher: string;
  format: RetreatFormat;
  capacityNotes?: string;
  registrationLink?: string;
  archived: boolean;
  order: number; // manual sort order set by admin drag/reorder
}

export interface TimetableRow {
  id: string;
  time: string; // free text, e.g. "5:30 AM"
  activity: string;
  note?: string;
  order: number;
}

export interface GalleryImage {
  id: string;
  albumId: string;
  url: string;
  alt: string;
  caption?: string;
  order: number;
}

export interface GalleryAlbum {
  id: string;
  name: string;
  order: number;
}

export interface DonationSettings {
  intro: string;
  externalDonateLink?: string;
  qrCodeImage?: string;
  bank: {
    accountName: string;
    bankName: string;
    accountNumber: string;
    branchOrSwift?: string;
    referenceNote?: string;
  };
}

/** One placed block instance inside a page. `props` is validated against
 * the block's own Zod schema at render time (see components/BlockRenderer). */
export interface BlockInstance {
  id: string;
  type: string;
  props: Record<string, unknown>;
}

export interface PageDoc {
  id: string;
  slug: string; // "home" is reserved and maps to "/"
  title: string;
  status: PublishStatus;
  navPlacement: NavPlacement;
  navLabel?: string;
  blocks: BlockInstance[];
  updatedAt: string; // ISO datetime
  /** True for the 7 built-in pages (home/teachers/about/blog/gallery/contact/donations).
   * Locked pages can't be deleted or have their slug changed from the admin, since a
   * dedicated route file depends on that exact slug existing. */
  locked?: boolean;
  /** True for blog/gallery/donations, whose public route renders its own fixed
   * template instead of this page's `blocks` -- the Page Builder still edits their
   * title/status/nav placement, but hides the block editor for them. */
  usesFixedTemplate?: boolean;
}

export interface SiteIdentitySettings {
  name: string;
  logoUrl?: string;
}

export interface ThemeSettings {
  primaryColor: string;
  secondaryColor: string;
  surfaceColor: string;
  fontPreset: "serif" | "sans" | "classic";
}

export type LocaleStrings = Record<string, string>;

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  message: string;
  receivedAt: string; // ISO datetime
  read: boolean;
}

/**
 * Describes one editable field on a block's props, used by the generic
 * admin form (components/admin/BlockPropsForm.tsx) to render an editor
 * for ANY block without a bespoke form per block type. "cards" and
 * "faqs" are the only composite (list-of-object) field types; everything
 * else is scalar.
 */
export interface FieldSpec {
  name: string;
  label: string;
  type: "text" | "textarea" | "markdown" | "image" | "url" | "number" | "select" | "boolean" | "cards" | "faqs";
  options?: string[]; // for "select"
  helpText?: string;
}
