import Link from "next/link";
import type { ResearchArea } from "@/db/schema";
import { Arrow } from "@/components/ui/button";

const GROUPS: [string, string][] = [["method", "Methods"], ["domain", "Domains"]];

/**
 * Research directions in two groups side by side: the computer-science methods and the
 * domains they are applied to. An entry with a link opens its project page.
 */
export default function Directions({ areas }: { areas: ResearchArea[] }) {
  if (areas.length === 0) return null;
  const kindOf = (a: ResearchArea) => (a.kind === "domain" ? "domain" : "method");
  return (
    <div className="directions">
      {GROUPS.map(([kind, label]) => {
        const items = areas.filter((a) => kindOf(a) === kind);
        if (items.length === 0) return null;
        return (
          <section key={kind} aria-label={label} data-reveal>
            <h3 className="direction-group">{label}</h3>
            <ul className="rows">
              {items.map((a) => {
                const body = (
                  <>
                    <span className="min-w-0">
                      <span className="direction-title">{a.title}</span>
                      {a.description && <span className="direction-desc">{a.description}</span>}
                    </span>
                    {a.url && <span className="go" aria-hidden="true"><Arrow /></span>}
                  </>
                );
                return (
                  <li className="row" key={a.id}>
                    {a.url
                      ? (a.url.startsWith("/") ? <Link href={a.url} className="direction arrow-row">{body}</Link> : <a href={a.url} target="_blank" rel="noreferrer" className="direction arrow-row">{body}</a>)
                      : <div className="direction">{body}</div>}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
