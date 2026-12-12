import { z } from "zod";
import type { FieldSpec } from "@/lib/types";

export const quoteCalloutSchema = z.object({
  quote: z.string().min(1),
  attribution: z.string().optional().default(""),
});

export type QuoteCalloutProps = z.infer<typeof quoteCalloutSchema>;

export const quoteCalloutFields: FieldSpec[] = [
  { name: "quote", label: "Quote", type: "textarea" },
  { name: "attribution", label: "Attribution", type: "text" },
];
