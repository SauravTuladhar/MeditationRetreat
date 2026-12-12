import { retreatsStore } from "@/lib/storage/collections";
import type { UpcomingRetreatsProps } from "./schema";

// Reads the retreats collection live rather than storing a copy in block
// props, so every placement of this block (home page, a future "events"
// page, etc.) always reflects the current schedule after an admin edit --
// there is exactly one source of truth for retreat data.
export default async function UpcomingRetreats({ heading, limit }: UpcomingRetreatsProps) {
  const all = await retreatsStore.list();
  const upcoming = all
    .filter((r) => !r.archived)
    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())
    .slice(0, limit);

  return (
    <section>
      <h2 className="text-2xl font-semibold text-ink sm:text-3xl">{heading}</h2>
      {upcoming.length === 0 ? (
        <p className="mt-4 text-muted">No upcoming retreats are scheduled right now. Please check back soon.</p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {upcoming.map((retreat) => (
            <li key={retreat.id} className="rounded-card border border-border bg-white/40 p-5">
              <p className="text-sm font-medium uppercase tracking-wide text-secondary">{retreat.format}</p>
              <h3 className="mt-1 text-lg font-semibold text-ink">{retreat.title}</h3>
              <p className="mt-1 text-sm text-muted">
                {formatDateRange(retreat.startDate, retreat.endDate)} · with {retreat.teacher}
              </p>
              {retreat.capacityNotes && <p className="mt-2 text-sm text-muted">{retreat.capacityNotes}</p>}
              {retreat.registrationLink && (
                <a href={retreat.registrationLink} className="motion-safe-transition mt-3 inline-block text-sm font-medium text-primary underline">
                  Register / Inquire
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function formatDateRange(start: string, end?: string): string {
  const startDate = new Date(start);
  const opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" };
  if (!end) return startDate.toLocaleDateString(undefined, opts);
  const endDate = new Date(end);
  return `${startDate.toLocaleDateString(undefined, opts)} – ${endDate.toLocaleDateString(undefined, opts)}`;
}
