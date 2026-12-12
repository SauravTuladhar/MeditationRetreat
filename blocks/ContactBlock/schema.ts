import { z } from "zod";
import type { FieldSpec } from "@/lib/types";

export const contactBlockSchema = z.object({
  heading: z.string().optional().default("Visit Us"),
  address: z.string().optional().default(""),
  hours: z.string().optional().default(""),
  phone: z.string().optional().default(""),
  email: z.string().optional().default(""),
  mapNote: z.string().optional().default(""),
});

export type ContactBlockProps = z.infer<typeof contactBlockSchema>;

export const contactBlockFields: FieldSpec[] = [
  { name: "heading", label: "Heading", type: "text" },
  { name: "address", label: "Address", type: "textarea" },
  { name: "hours", label: "Visiting hours", type: "textarea" },
  { name: "phone", label: "Phone", type: "text" },
  { name: "email", label: "Email", type: "text" },
  { name: "mapNote", label: "Map / directions note", type: "textarea", helpText: "Shown inside the map placeholder block." },
];
