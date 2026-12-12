import { timetableStore } from "@/lib/storage/collections";
import type { DailyTimetableProps } from "./schema";

export default async function DailyTimetable({ heading }: DailyTimetableProps) {
  const rows = (await timetableStore.list()).sort((a, b) => a.order - b.order);

  return (
    <section>
      <h2 className="text-2xl font-semibold text-ink sm:text-3xl">{heading}</h2>
      {rows.length === 0 ? (
        <p className="mt-4 text-muted">The daily schedule has not been published yet.</p>
      ) : (
        <table className="mt-6 w-full border-collapse overflow-hidden rounded-card border border-border text-left">
          <caption className="sr-only">Daily practice timetable</caption>
          <thead>
            <tr className="bg-primary text-on-primary">
              <th scope="col" className="px-4 py-3 font-medium">
                Time
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Activity
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Note
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.id} className={i % 2 === 0 ? "bg-white/40" : "bg-white/10"}>
                <td className="px-4 py-3 font-medium text-ink">{row.time}</td>
                <td className="px-4 py-3 text-ink">{row.activity}</td>
                <td className="px-4 py-3 text-muted">{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
