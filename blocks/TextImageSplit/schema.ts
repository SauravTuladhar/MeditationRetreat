import { z } from "zod";
import type { FieldSpec } from "@/lib/types";

export const textImageSplitSchema = z.object({
  heading: z.string().min(1),
  body: z.string().optional().default(""),
  image: z.string().optional().default(""),
  imageAlt: z.string().optional().default(""),
  imagePosition: z.enum(["left", "right"]).optional().default("right"),
});

export type TextImageSplitProps = z.infer<typeof textImageSplitSchema>;

export const textImageSplitFields: FieldSpec[] = [
  { name: "heading", label: "Heading", type: "text" },
  { name: "body", label: "Body text", type: "markdown" },
  { name: "image", label: "Image", type: "image" },
  { name: "imageAlt", label: "Image alt text", type: "text", helpText: "Describe the image for screen readers." },
  { name: "imagePosition", label: "Image position", type: "select", options: ["left", "right"] },
];
