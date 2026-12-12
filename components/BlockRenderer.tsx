import { blockRegistry } from "@/blocks/registry";
import { BlockErrorBoundary } from "./BlockErrorBoundary";
import type { BlockInstance } from "@/lib/types";

/**
 * Renders a page's block list. Each block's props are validated against
 * its own Zod schema before rendering; a malformed block (bad field,
 * removed block type, hand-edited JSON) shows an inline placeholder
 * instead of crashing the page, and is still wrapped in
 * BlockErrorBoundary as a second line of defense against runtime errors
 * that validation can't catch (e.g. a bad image URL during render).
 */
export function BlockRenderer({ blocks }: { blocks: BlockInstance[] }) {
  return (
    <div className="space-y-12">
      {blocks.map((block) => {
        const definition = blockRegistry[block.type];
        if (!definition) {
          return (
            <div key={block.id} role="note" className="rounded-card border border-dashed border-border p-4 text-sm text-muted">
              Unknown block type &ldquo;{block.type}&rdquo;.
            </div>
          );
        }
        const parsed = definition.schema.safeParse(block.props);
        if (!parsed.success) {
          return (
            <div key={block.id} role="note" className="rounded-card border border-dashed border-border p-4 text-sm text-muted">
              The &ldquo;{definition.label}&rdquo; section has missing or invalid content and was skipped.
            </div>
          );
        }
        const BlockComponent = definition.Component;
        return (
          <BlockErrorBoundary key={block.id} blockType={definition.label}>
            <BlockComponent {...parsed.data} />
          </BlockErrorBoundary>
        );
      })}
    </div>
  );
}
