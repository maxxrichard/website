"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { ResearchArea } from "@/db/schema";
import { Arrow } from "@/components/ui/button";
import DirectionGlyph from "@/components/DirectionGlyph";

const GROUPS: [string, string][] = [["method", "Methods"], ["domain", "Domains"]];

/**
 * Research directions as two rows of keywords: the computer-science methods and the domains
 * they are applied to. One keyword per row is selected (pointing at it, focusing it or tapping
 * it selects it) and its description, with the link to its project, shows underneath. Every
 * description stays in the page, stacked in one cell, so the row never changes height.
 */
export default function Directions({ areas }: { areas: ResearchArea[] }) {
  if (areas.length === 0) return null;
  const kindOf = (a: ResearchArea) => (a.kind === "domain" ? "domain" : "method");
  return (
    <div className="directions" data-reveal>
      {GROUPS.map(([kind, label]) => {
        const items = areas.filter((a) => kindOf(a) === kind);
        return items.length > 0 ? <Group key={kind} label={label} items={items} /> : null;
      })}
    </div>
  );
}

function Group({ label, items }: { label: string; items: ResearchArea[] }) {
  const [active, setActive] = useState(0);
  const uid = useId();
  const hasDetails = items.some((a) => a.description || a.url);
  return (
    <section className="dir-row" aria-label={label}>
      <h3 className="dir-label">{label}</h3>
      <div className="min-w-0">
        <ul className="dir-words">
          {items.map((a, i) => (
            <li key={a.id}>
              <button
                type="button"
                className="dir-word"
                aria-pressed={i === active}
                aria-describedby={a.description ? `${uid}-${i}` : undefined}
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                onPointerEnter={(e) => { if (e.pointerType === "mouse") setActive(i); }}
              >
                {a.title}
              </button>
            </li>
          ))}
        </ul>
        <div className="dir-foot">
        {hasDetails && (
          <div className="dir-details">
            {items.map((a, i) => (
              <p className="dir-detail" key={a.id} data-active={i === active}>
                {a.description && <span id={`${uid}-${i}`}>{a.description}</span>}
                {a.url && (a.url.startsWith("/")
                  ? <Link href={a.url} className="dir-link">View the project <Arrow /></Link>
                  : <a href={a.url} target="_blank" rel="noreferrer" className="dir-link">View the project <Arrow /></a>)}
              </p>
            ))}
          </div>
        )}
          <div className="dir-glyphs" aria-hidden="true">
            {items.map((a, i) => <span key={a.id} data-active={i === active}><DirectionGlyph name={a.icon} /></span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
