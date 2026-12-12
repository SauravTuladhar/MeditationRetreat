import { z } from "zod";
import type { FieldSpec } from "@/lib/types";

export const upcomingRetreatsSchema = z.object({
  heading: z.string().optional().default("Upcoming Retreats & Sessions"),
  limit: z.coerce.number().int().positive().max(50).optional().default(4),
});

export type UpcomingRetreatsProps = z.infer<typeof upcomingRetreatsSchema>;

export const upcomingRetreatsFields: FieldSpec[] = [
  { name: "heading", label: "Heading", type: "text" },
  { name: "limit", label: "Number to show", type: "number" },
];
