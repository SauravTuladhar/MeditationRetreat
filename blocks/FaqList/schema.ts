import { z } from "zod";
import type { FieldSpec } from "@/lib/types";

export const faqSchema = z.object({
  question: z.string().min(1),
  answer: z.string().optional().default(""),
});

export const faqListSchema = z.object({
  heading: z.string().optional().default("Frequently Asked Questions"),
  items: z.array(faqSchema).optional().default([]),
});

export type Faq = z.infer<typeof faqSchema>;
export type FaqListProps = z.infer<typeof faqListSchema>;

export const faqListFields: FieldSpec[] = [
  { name: "heading", label: "Heading", type: "text" },
  { name: "items", label: "Questions", type: "faqs" },
];
