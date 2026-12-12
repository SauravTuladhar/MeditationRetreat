import { z } from "zod";
import type { FieldSpec } from "@/lib/types";

export const cardSchema = z.object({
  title: z.string().min(1),
  text: z.string().optional().default(""),
  image: z.string().optional().default(""),
  link: z.string().optional().default(""),
});

export const cardGridSchema = z.object({
  heading: z.string().optional().default(""),
  cards: z.array(cardSchema).optional().default([]),
});

export type Card = z.infer<typeof cardSchema>;
export type CardGridProps = z.infer<typeof cardGridSchema>;

export const cardGridFields: FieldSpec[] = [
  { name: "heading", label: "Heading", type: "text" },
  { name: "cards", label: "Cards", type: "cards" },
];
