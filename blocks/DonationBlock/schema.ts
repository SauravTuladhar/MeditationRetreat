import { z } from "zod";
import type { FieldSpec } from "@/lib/types";

export const donationBlockSchema = z.object({
  heading: z.string().optional().default("Support This Space"),
  subtext: z.string().optional().default(""),
});

export type DonationBlockProps = z.infer<typeof donationBlockSchema>;

export const donationBlockFields: FieldSpec[] = [
  { name: "heading", label: "Heading", type: "text" },
  { name: "subtext", label: "Subtext", type: "textarea" },
];
