import { BlockRenderer } from "@/components/BlockRenderer";
import type { PageDoc } from "@/lib/types";

// Shared by the live catch-all page route and the admin preview route,
// so preview always renders byte-for-byte what a visitor would see --
// never a separate re-implementation that could drift from it.
export default function PageDocBody({ page }: { page: PageDoc }) {
  return (
    <div>
      <h1 className="mb-8 text-3xl font-semibold text-ink">{page.title}</h1>
      <BlockRenderer blocks={page.blocks} />
    </div>
  );
}
