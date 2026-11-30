"use client";
import { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Arrow } from "@/components/ui/button";
import Reveal from "@/components/Reveal";

export type Pick = { id: number; title: string; authorsHtml: string; year: number; venue: string; venueTag: string | null; href: string; external: boolean; image: string | null };

/**
 * Selected publications: a list on the right, and on wide screens the figure of the
 * paper under the pointer (or keyboard focus) on the left. Every row leads to its paper.
 */
export default function HomePicks({ picks, children }: { picks: Pick[]; children: React.ReactNode }) {
  const [active, setActive] = useState(picks.find((p) => p.image)?.id ?? null);
  const [failed, setFailed] = useState<number[]>([]);
  const withImage = picks.filter((p) => p.image && !failed.includes(p.id));

  return (
    <div className="wrap grid12 picks">
      <div className="picks-aside">
        {children}
        {withImage.length > 0 && (
          <Reveal className="picks-figure" aria-hidden>
            {withImage.map((p) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p.id} src={p.image!} alt="" loading="lazy" data-active={active === p.id || withImage.length === 1} onError={() => setFailed((f) => [...f, p.id])} />
            ))}
          </Reveal>
        )}
      </div>
      <ol className="picks-list rows">
        {picks.map((p) => {
          const body = (
            <>
              <span className="min-w-0">
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  {p.venueTag && <Badge variant="secondary">{p.venueTag}</Badge>}
                  <span className="t-small t-muted nums">{p.year}</span>
                </span>
                <span className="pick-title t-h3 mt-2 block font-display tracking-[-0.018em]">{p.title}</span>
                <span className="authors t-small mt-2 block" dangerouslySetInnerHTML={{ __html: p.authorsHtml }} />
                <span className="t-venue t-muted mt-1 block text-[16px]">{p.venue.replace(/\.$/, "")}</span>
              </span>
              <Arrow className="pick-arrow" />
            </>
          );
          const props = { className: "pick", onMouseEnter: () => p.image && setActive(p.id), onFocus: () => p.image && setActive(p.id) };
          return (
            <li key={p.id} className="row">
              {p.external
                ? <a href={p.href} target="_blank" rel="noreferrer" {...props}>{body}</a>
                : <Link href={p.href} {...props}>{body}</Link>}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
