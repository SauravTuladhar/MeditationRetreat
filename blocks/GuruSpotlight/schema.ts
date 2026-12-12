import { z } from "zod";
import type { FieldSpec } from "@/lib/types";

export const guruSpotlightSchema = z.object({
  name: z.string().min(1),
  title: z.string().optional().default(""),
  photo: z.string().optional().default(""),
  bio: z.string().optional().default(""),
  quote: z.string().optional().default(""),
});

export type GuruSpotlightProps = z.infer<typeof guruSpotlightSchema>;

export const guruSpotlightFields: FieldSpec[] = [
  { name: "name", label: "Name", type: "text" },
  { name: "title", label: "Title / lineage", type: "text", helpText: "e.g. Resident Teacher, Thich Nhat Hanh lineage" },
  { name: "photo", label: "Photo", type: "image" },
  { name: "bio", label: "Biography", type: "markdown" },
  { name: "quote", label: "Featured quote", type: "textarea" },
];
