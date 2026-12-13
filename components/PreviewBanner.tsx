export default function PreviewBanner({ status }: { status: "draft" | "published" }) {
  return (
    <p role="status" className="mb-8 rounded-card border border-dashed border-primary bg-primary/10 px-4 py-2 text-sm text-primary">
      Preview — this {status === "draft" ? "draft is not published yet" : "content is already live"}. Only visible to signed-in staff.
    </p>
  );
}
