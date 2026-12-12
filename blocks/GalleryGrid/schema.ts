import { z } from "zod";
import type { FieldSpec } from "@/lib/types";

export const galleryGridSchema = z.object({
  heading: z.string().optional().default(""),
  albumId: z.string().optional().default("all"),
});

export type GalleryGridProps = z.infer<typeof galleryGridSchema>;

export const galleryGridFields: FieldSpec[] = [
  { name: "heading", label: "Heading", type: "text" },
  { name: "albumId", label: "Album ID (or \"all\")", type: "text", helpText: "Find album IDs on the Gallery admin page. Use \"all\" to show every album." },
];
