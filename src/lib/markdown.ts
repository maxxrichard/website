import { marked } from "marked";

marked.setOptions({ gfm: true, breaks: false });

/**
 * Render trusted (admin-authored) markdown to HTML. Headings are shifted down one level by
 * default (# becomes h2), because every page that embeds markdown already has its own h1.
 */
export function renderMarkdown(md: string | null | undefined, opts: { headingOffset?: number } = {}): string {
  if (!md) return "";
  const offset = opts.headingOffset ?? 1;
  if (!offset) return marked.parse(md) as string;
  return marked.parse(md, { walkTokens: (t) => { if (t.type === "heading") t.depth = Math.min(6, t.depth + offset); } }) as string;
}

/** Turn **Name** author markup into <b>Name</b> and escape everything else. */
export function renderAuthors(authors: string): string {
  const escaped = authors
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return escaped.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function toYouTubeEmbed(url: string | null | undefined): string | null {
  if (!url) return null;
  const m =
    url.match(/youtube\.com\/embed\/([\w-]+)/) ||
    url.match(/youtu\.be\/([\w-]+)/) ||
    url.match(/[?&]v=([\w-]+)/);
  return m ? `https://www.youtube.com/embed/${m[1]}` : null;
}

export function formatDate(iso: string | null | undefined, opts: Intl.DateTimeFormatOptions = { year: "numeric", month: "short", day: "2-digit" }): string {
  if (!iso) return "";
  const d = new Date(iso.length === 10 ? `${iso}T00:00:00` : iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", opts);
}

/** 2026-06-05 → 05.06.2026 */
export function formatDateDots(iso: string | null | undefined): string {
  if (!iso) return "";
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? `${m[3]}.${m[2]}.${m[1]}` : iso;
}
