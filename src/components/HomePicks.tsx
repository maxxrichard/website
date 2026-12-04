import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Arrow } from "@/components/ui/button";

export type Pick = { id: number; title: string; authorsHtml: string; year: number; venue: string; venueTag: string | null; href: string; external: boolean };

/** Selected publications: the heading on the left, the list on the right. Every row leads to its paper. */
export default function HomePicks({ picks, children }: { picks: Pick[]; children: React.ReactNode }) {
  return (
    <div className="wrap grid12 picks">
      <div className="picks-aside" data-reveal>{children}</div>
      <ol className="picks-list rows">
        {picks.map((p) => {
          const body = (
            <>
              <span className="min-w-0">
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  {p.venueTag && <Badge variant="secondary">{p.venueTag}</Badge>}
                  <span className="t-small t-muted nums">{p.year}</span>
                </span>
                <span className="pick-title t-h3 mt-2 block font-display">{p.title}</span>
                <span className="authors t-small mt-2 block" dangerouslySetInnerHTML={{ __html: p.authorsHtml }} />
                <span className="t-venue t-small mt-1 block">{p.venue.replace(/\.$/, "")}</span>
              </span>
              <span className="go" aria-hidden="true"><Arrow /></span>
            </>
          );
          return (
            <li key={p.id} className="row" data-reveal>
              {p.external
                ? <a href={p.href} target="_blank" rel="noreferrer" className="pick">{body}</a>
                : <Link href={p.href} className="pick">{body}</Link>}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
