import { z } from "zod";
import type { FieldSpec } from "@/lib/types";

export const dailyTimetableSchema = z.object({
  heading: z.string().optional().default("Daily Practice Timetable"),
});

export type DailyTimetableProps = z.infer<typeof dailyTimetableSchema>;

export const dailyTimetableFields: FieldSpec[] = [{ name: "heading", label: "Heading", type: "text" }];
