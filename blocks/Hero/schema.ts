import { z } from "zod";
import type { FieldSpec } from "@/lib/types";

export const heroSchema = z.object({
  heading: z.string().min(1),
  subheading: z.string().optional().default(""),
  backgroundImage: z.string().optional().default(""),
  ctaText: z.string().optional().default(""),
  ctaLink: z.string().optional().default(""),
});

export type HeroProps = z.infer<typeof heroSchema>;

export const heroFields: FieldSpec[] = [
  { name: "heading", label: "Heading", type: "text" },
  { name: "subheading", label: "Subheading", type: "textarea" },
  { name: "backgroundImage", label: "Background image", type: "image" },
  { name: "ctaText", label: "Button text", type: "text" },
  { name: "ctaLink", label: "Button link", type: "url" },
];
