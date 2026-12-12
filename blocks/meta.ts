import type { ZodSchema } from "zod";
import type { FieldSpec } from "@/lib/types";

// Deliberately imports ONLY each block's schema.ts (never its component
// file) so this module stays safe to import from Client Components
// (the admin Page Builder). Several block components -- UpcomingRetreats,
// DailyTimetable, DonationBlock, GalleryGrid -- read live data via
// lib/storage/collections, which uses Node's `fs` and cannot be bundled
// for the browser. blocks/registry.ts (which DOES import the components)
// is for server-only rendering in components/BlockRenderer.tsx.
import { heroSchema, heroFields } from "./Hero/schema";
import { textImageSplitSchema, textImageSplitFields } from "./TextImageSplit/schema";
import { guruSpotlightSchema, guruSpotlightFields } from "./GuruSpotlight/schema";
import { upcomingRetreatsSchema, upcomingRetreatsFields } from "./UpcomingRetreats/schema";
import { dailyTimetableSchema, dailyTimetableFields } from "./DailyTimetable/schema";
import { dharmaMediaSchema, dharmaMediaFields } from "./DharmaMedia/schema";
import { cardGridSchema, cardGridFields } from "./CardGrid/schema";
import { galleryGridSchema, galleryGridFields } from "./GalleryGrid/schema";
import { quoteCalloutSchema, quoteCalloutFields } from "./QuoteCallout/schema";
import { donationBlockSchema, donationBlockFields } from "./DonationBlock/schema";
import { contactBlockSchema, contactBlockFields } from "./ContactBlock/schema";
import { faqListSchema, faqListFields } from "./FaqList/schema";

export interface BlockMeta {
  label: string;
  schema: ZodSchema;
  fields: FieldSpec[];
}

export const blockMetaRegistry: Record<string, BlockMeta> = {
  Hero: { label: "Hero Banner", schema: heroSchema, fields: heroFields },
  TextImageSplit: { label: "Text + Image Split", schema: textImageSplitSchema, fields: textImageSplitFields },
  GuruSpotlight: { label: "Guru Spotlight", schema: guruSpotlightSchema, fields: guruSpotlightFields },
  UpcomingRetreats: { label: "Upcoming Retreats & Sessions", schema: upcomingRetreatsSchema, fields: upcomingRetreatsFields },
  DailyTimetable: { label: "Daily Timetable", schema: dailyTimetableSchema, fields: dailyTimetableFields },
  DharmaMedia: { label: "Dharma Audio/Video Media", schema: dharmaMediaSchema, fields: dharmaMediaFields },
  CardGrid: { label: "Card Grid", schema: cardGridSchema, fields: cardGridFields },
  GalleryGrid: { label: "Gallery Grid", schema: galleryGridSchema, fields: galleryGridFields },
  QuoteCallout: { label: "Quote / Teaching Callout", schema: quoteCalloutSchema, fields: quoteCalloutFields },
  DonationBlock: { label: "Donation Block", schema: donationBlockSchema, fields: donationBlockFields },
  ContactBlock: { label: "Contact / Location Block", schema: contactBlockSchema, fields: contactBlockFields },
  FaqList: { label: "FAQ / Schedule List", schema: faqListSchema, fields: faqListFields },
};

export const blockTypeNames = Object.keys(blockMetaRegistry);

/** Named starting points offered when an admin creates a new page in the
 * Page Builder -- plain arrays of {type, props}, not a new abstraction. */
export const layoutPresets: Record<string, { label: string; blocks: { type: string; props: Record<string, unknown> }[] }> = {
  blank: { label: "Blank page", blocks: [] },
  landing: {
    label: "Simple landing page",
    blocks: [
      { type: "Hero", props: { heading: "Welcome", subheading: "", backgroundImage: "", ctaText: "", ctaLink: "" } },
      { type: "TextImageSplit", props: { heading: "About this page", body: "", image: "", imageAlt: "", imagePosition: "right" } },
    ],
  },
  teachingPage: {
    label: "Teaching / teacher spotlight",
    blocks: [
      { type: "GuruSpotlight", props: { name: "", title: "", photo: "", bio: "", quote: "" } },
      { type: "QuoteCallout", props: { quote: "", attribution: "" } },
    ],
  },
};
