import { z } from "zod";
import type { FieldSpec } from "@/lib/types";

export const heroSchema = z.object({
  heading: z.string().min(1),
  subheading: z.string().optional().default(""),
  backgroundImage: z.string().optional().default(""),
  backgroundVideo: z.string().optional().default(""),
  ctaText: z.string().optional().default(""),
  ctaLink: z.string().optional().default(""),
});

export type HeroProps = z.infer<typeof heroSchema>;

export const heroFields: FieldSpec[] = [
  { name: "heading", label: "Heading", type: "text" },
  { name: "subheading", label: "Subheading", type: "textarea" },
  { name: "backgroundImage", label: "Background image", type: "image" },
  {
    name: "backgroundVideo",
    label: "Background video URL (optional)",
    type: "url",
    helpText: "A direct link to an MP4/WebM video. Falls back to the background image above if left blank, if it fails to load, or if the visitor has motion reduced.",
  },
  { name: "ctaText", label: "Button text", type: "text" },
  { name: "ctaLink", label: "Button link", type: "url" },
];
