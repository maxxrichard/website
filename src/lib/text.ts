/** "2019 – Present", "2015", or "" — never a dash with nothing on one side. */
export function yearRange(start: string | null | undefined, end: string | null | undefined): string {
  const s = start?.trim();
  const e = end?.trim();
  if (s && e) return `${s} – ${e}`;
  if (s) return `${s} – Present`;
  return e ?? "";
}

const SUFFIXES = new Set(["jr", "jr.", "sr", "sr.", "ii", "iii", "iv", "phd", "ph.d.", "md", "msc"]);

/** Initials from the first and last word of a name, by grapheme, skipping suffixes such as "III". */
export function initials(name: string): string {
  const words = name.replace(/,/g, " ").trim().split(/\s+/).filter((w) => w && !SUFFIXES.has(w.toLowerCase()));
  if (words.length === 0) return "";
  const first = (w: string) => {
    const seg = typeof Intl !== "undefined" && "Segmenter" in Intl ? [...new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(w)][0]?.segment : Array.from(w)[0];
    return (seg ?? "").toLocaleUpperCase();
  };
  return words.length === 1 ? first(words[0]) : first(words[0]) + first(words[words.length - 1]);
}
