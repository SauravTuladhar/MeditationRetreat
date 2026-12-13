import { notFound } from "next/navigation";
import { donationsSettingsStore } from "@/lib/storage/collections";
import { getPublishedPageBySlug } from "@/lib/pages";
import { buildMetadata } from "@/lib/seo";
import CopyButton from "@/components/CopyButton";

export async function generateMetadata() {
  const page = await getPublishedPageBySlug("donations");
  return buildMetadata({ title: page?.title ?? "Donations", path: "/donations" });
}

export default async function DonationsPage() {
  const page = await getPublishedPageBySlug("donations");
  if (!page) notFound();
  const donations = await donationsSettingsStore.read();
  const bankFields: [string, string | undefined][] = [
    ["Account name", donations.bank.accountName],
    ["Bank name", donations.bank.bankName],
    ["Account number / IBAN", donations.bank.accountNumber],
    ["Branch / SWIFT", donations.bank.branchOrSwift],
    ["Reference note", donations.bank.referenceNote],
  ];

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-semibold text-ink">{page.title}</h1>
      {donations.intro && <p className="mt-4 text-muted">{donations.intro}</p>}

      {donations.externalDonateLink && (
        <a
          href={donations.externalDonateLink}
          className="motion-safe-transition mt-6 inline-block rounded-full bg-primary px-6 py-3 font-medium text-on-primary hover:opacity-90"
        >
          Donate Online
        </a>
      )}

      <div className="mt-10 grid gap-8 sm:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold text-ink">Bank Transfer</h2>
          <dl className="mt-4 space-y-3">
            {bankFields
              .filter(([, value]) => value)
              .map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-3 rounded-card border border-border bg-white/40 p-3">
                  <div>
                    <dt className="text-xs uppercase tracking-wide text-secondary">{label}</dt>
                    <dd className="text-ink">{value}</dd>
                  </div>
                  <CopyButton value={value as string} label={label} />
                </div>
              ))}
          </dl>
        </div>

        {donations.qrCodeImage && (
          <div>
            <h2 className="text-xl font-semibold text-ink">Scan to Donate</h2>
            <img src={donations.qrCodeImage} alt="QR code for donations" className="mt-4 w-full max-w-xs rounded-card border border-border" />
          </div>
        )}
      </div>
    </div>
  );
}
