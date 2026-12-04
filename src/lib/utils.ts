export function cn(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

/** "Title | text" list entries used by editable content. */
export function splitPair(s: string): [string, string] {
  const i = s.indexOf("|");
  return i === -1 ? [s.trim(), ""] : [s.slice(0, i).trim(), s.slice(i + 1).trim()];
}

export function paragraphs(s: string | undefined) {
  return (s || "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
}

/** Resolves stored image URLs, mapping legacy /uploads paths and falling back when empty. */
export function resolveImage(url: string | undefined, fallback: string) {
  if (!url) return fallback;
  if (url.startsWith("/uploads/")) return "/api" + url;
  return url;
}

export function slugify(s: string) {
  return s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_-]+/g, "-").slice(0, 80);
}

export function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

/** Converts lean Mongo docs to plain serialisable objects. */
export function plain<T>(doc: unknown): T {
  return JSON.parse(JSON.stringify(doc)) as T;
}
