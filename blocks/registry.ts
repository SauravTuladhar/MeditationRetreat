import type { ComponentType } from "react";
import { blockMetaRegistry, type BlockMeta } from "./meta";

import { default as HeroComponent } from "./Hero/Hero";
import { default as TextImageSplitComponent } from "./TextImageSplit/TextImageSplit";
import { default as GuruSpotlightComponent } from "./GuruSpotlight/GuruSpotlight";
import { default as UpcomingRetreatsComponent } from "./UpcomingRetreats/UpcomingRetreats";
import { default as DailyTimetableComponent } from "./DailyTimetable/DailyTimetable";
import { default as DharmaMediaComponent } from "./DharmaMedia/DharmaMedia";
import { default as CardGridComponent } from "./CardGrid/CardGrid";
import { default as GalleryGridComponent } from "./GalleryGrid/GalleryGrid";
import { default as QuoteCalloutComponent } from "./QuoteCallout/QuoteCallout";
import { default as DonationBlockComponent } from "./DonationBlock/DonationBlock";
import { default as ContactBlockComponent } from "./ContactBlock/ContactBlock";
import { default as FaqListComponent } from "./FaqList/FaqList";

export interface BlockDefinition extends BlockMeta {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Component: ComponentType<any>;
}

/**
 * Server-only registry: maps a block "type" string to its metadata PLUS
 * its rendering component. Several components here read live data via
 * lib/storage/collections (Node's `fs`), so this file must never be
 * imported from a Client Component -- use blocks/meta.ts (schema/fields
 * only) from client code such as the admin Page Builder.
 */
export const blockRegistry: Record<string, BlockDefinition> = {
  Hero: { ...blockMetaRegistry.Hero, Component: HeroComponent },
  TextImageSplit: { ...blockMetaRegistry.TextImageSplit, Component: TextImageSplitComponent },
  GuruSpotlight: { ...blockMetaRegistry.GuruSpotlight, Component: GuruSpotlightComponent },
  UpcomingRetreats: { ...blockMetaRegistry.UpcomingRetreats, Component: UpcomingRetreatsComponent },
  DailyTimetable: { ...blockMetaRegistry.DailyTimetable, Component: DailyTimetableComponent },
  DharmaMedia: { ...blockMetaRegistry.DharmaMedia, Component: DharmaMediaComponent },
  CardGrid: { ...blockMetaRegistry.CardGrid, Component: CardGridComponent },
  GalleryGrid: { ...blockMetaRegistry.GalleryGrid, Component: GalleryGridComponent },
  QuoteCallout: { ...blockMetaRegistry.QuoteCallout, Component: QuoteCalloutComponent },
  DonationBlock: { ...blockMetaRegistry.DonationBlock, Component: DonationBlockComponent },
  ContactBlock: { ...blockMetaRegistry.ContactBlock, Component: ContactBlockComponent },
  FaqList: { ...blockMetaRegistry.FaqList, Component: FaqListComponent },
};

export { blockTypeNames, layoutPresets } from "./meta";
