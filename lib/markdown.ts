/**
 * Deliberately tiny "markdown-lite" renderer instead of a full Markdown
 * library or WYSIWYG editor. Admins type plain paragraphs with a handful
 * of light-touch conventions (blank line = new paragraph, **bold**,
 * *italic*, [text](url) links, "# " headings). Keeping this hand-rolled
 * and dependency-free means one center's malformed input can't pull in a
 * parser edge case that breaks every other client's build.
 *
 * Output is escaped first, then a small set of safe tags are
 * reintroduced -- it never interprets raw HTML from the admin, which
 * keeps the renderer immune to markup injection.
 */
function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderInline(line: string): string {
  let out = escapeHtml(line);
  out = out.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/\*(.+?)\*/g, "<em>$1</em>");
  out = out.replace(
    /\[(.+?)\]\((https?:\/\/[^\s)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>',
  );
  return out;
}

export function renderMarkdownLite(source: string): string {
  const blocks = source.replace(/\r\n/g, "\n").split(/\n{2,}/);
  return blocks
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return "";
      if (trimmed.startsWith("### ")) return `<h3>${renderInline(trimmed.slice(4))}</h3>`;
      if (trimmed.startsWith("## ")) return `<h2>${renderInline(trimmed.slice(3))}</h2>`;
      if (trimmed.startsWith("# ")) return `<h2>${renderInline(trimmed.slice(2))}</h2>`;
      const lines = trimmed.split("\n").map(renderInline);
      return `<p>${lines.join("<br />")}</p>`;
    })
    .filter(Boolean)
    .join("\n");
}
