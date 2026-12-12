import { donationsSettingsStore } from "@/lib/storage/collections";
import type { DonationBlockProps } from "./schema";

// Bank/QR details always come live from the single donations settings
// document (not duplicated into block props), so an admin only ever
// updates payment details in one place regardless of how many pages
// embed this teaser block.
export default async function DonationBlock({ heading, subtext }: DonationBlockProps) {
  const donations = await donationsSettingsStore.read();

  return (
    <section className="rounded-card bg-secondary/15 p-6 text-center sm:p-10">
      <h2 className="text-2xl font-semibold text-ink sm:text-3xl">{heading}</h2>
      {subtext && <p className="mx-auto mt-3 max-w-xl text-muted">{subtext}</p>}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {donations.externalDonateLink && (
          <a
            href={donations.externalDonateLink}
            className="motion-safe-transition rounded-full bg-primary px-6 py-3 font-medium text-on-primary hover:opacity-90"
          >
            Donate Now
          </a>
        )}
        <a href="/donations" className="motion-safe-transition rounded-full border border-primary px-6 py-3 font-medium text-primary hover:bg-primary/10">
          Bank Transfer &amp; QR Code
        </a>
      </div>
    </section>
  );
}
