/** Client-safe id generator for new block instances created in the Page
 * Builder before they're saved. Falls back to a timestamp+random string
 * if crypto.randomUUID isn't available (older browsers). */
export function randomId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
