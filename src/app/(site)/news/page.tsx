import { getNews } from "@/lib/queries";
import { formatDateDots, renderMarkdown } from "@/lib/markdown";
import PageBand from "@/components/PageBand";
import { Badge } from "@/components/ui/badge";

export const metadata = { title: "News", description: "News and updates from Maxx Richard Rahman.", alternates: { canonical: "/news" } };

export default async function NewsPage() {
  const items = await getNews({ publishedOnly: true });
  const years = Array.from(new Set(items.map((n) => n.date.slice(0, 4)))).filter((y) => /^\d{4}$/.test(y));
  const stats = [{ label: "Updates", value: items.length }, { label: "Awards", value: items.filter((n) => n.category === "Award").length }].filter((s) => s.value > 0);
  return (
    <>
      <PageBand title="News" stats={stats} />
      <section className="section">
        <div className="wrap">
          {(years.length > 0 ? years : [""]).map((y) => (
            <div className="grid12 mb-14 last:mb-0" key={y || "all"}>
              <h2 className="t-h2 split-head nums t-muted" data-reveal>{y || "Undated"}</h2>
              <ul className="split-body rows">
                {items.filter((n) => (y ? n.date.startsWith(y) : true)).map((n) => (
                  <li className="row ledger-row" key={n.id} data-reveal>
                    <time dateTime={n.date} className="nums">{formatDateDots(n.date)}</time>
                    <div className="min-w-0">
                      <p className="text-[length:var(--t-row)] leading-[1.45]">{n.url ? <a className="link-quiet" href={n.url} target="_blank" rel="noreferrer">{n.title}</a> : n.title}</p>
                      {n.category && <Badge variant="secondary" className="mt-2">{n.category}</Badge>}
                      {n.bodyMarkdown && <div className="prose mt-3 text-[length:var(--t-desc)]" dangerouslySetInnerHTML={{ __html: renderMarkdown(n.bodyMarkdown, { headingOffset: 2 }) }} />}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {items.length === 0 && <p className="t-muted">No news yet.</p>}
        </div>
      </section>
    </>
  );
}
