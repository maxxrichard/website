import { getNews } from "@/lib/queries";
import { formatDateDots, renderMarkdown } from "@/lib/markdown";
import { Badge } from "@/components/ui/badge";

export const metadata = { title: "News", description: "News and updates from Maxx Richard Rahman.", alternates: { canonical: "/news" } };

export default async function NewsPage() {
  const items = await getNews({ publishedOnly: true });
  return (
    <section className="section section--first">
      <div className="wrap grid12">
        <h1 className="t-h1 split-head">News</h1>
        <ul className="split-body rows">
          {items.map((n) => (
            <li className="row ledger-row" key={n.id}>
              <time dateTime={n.date} className="nums">{formatDateDots(n.date)}</time>
              <div className="min-w-0">
                <p className="text-[18px] leading-[1.45]">{n.url ? <a className="link-quiet" href={n.url} target="_blank" rel="noreferrer">{n.title}</a> : n.title}</p>
                {n.category && <Badge variant="outline" className="mt-2">{n.category}</Badge>}
                {n.bodyMarkdown && <div className="prose mt-3 text-[16px]" dangerouslySetInnerHTML={{ __html: renderMarkdown(n.bodyMarkdown, { headingOffset: 2 }) }} />}
              </div>
            </li>
          ))}
          {items.length === 0 && <li className="t-muted py-6">No news yet.</li>}
        </ul>
      </div>
    </section>
  );
}
