import { z } from "zod";
import type { FieldSpec } from "@/lib/types";

export const dharmaMediaSchema = z.object({
  heading: z.string().optional().default(""),
  mediaUrl: z.string().optional().default(""),
  mediaType: z.enum(["audio", "video"]).optional().default("audio"),
  description: z.string().optional().default(""),
});

export type DharmaMediaProps = z.infer<typeof dharmaMediaSchema>;

export const dharmaMediaFields: FieldSpec[] = [
  { name: "heading", label: "Heading", type: "text" },
  { name: "mediaUrl", label: "Audio/video URL", type: "url", helpText: "Direct link to an audio/video file, or an embeddable video URL." },
  { name: "mediaType", label: "Media type", type: "select", options: ["audio", "video"] },
  { name: "description", label: "Description", type: "markdown" },
];
