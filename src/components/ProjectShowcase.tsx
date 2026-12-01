"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Arrow } from "@/components/ui/button";

export type ShowcaseProject = { slug: string; title: string; category: string; status: string; summary: string; image: string | null };

/**
 * The home page's project index. The row under the pointer (or keyboard focus) drives the
 * picture and the summary beside it; every row opens that project's page. On small screens
 * each row carries its own thumbnail instead.
 */
export default function ProjectShowcase({ projects }: { projects: ShowcaseProject[] }) {
  const [active, setActive] = useState(projects[0]?.slug);
  const [failed, setFailed] = useState<string[]>([]);
  const root = useRef<HTMLDivElement>(null);
  // A file that failed before hydration never fires onError, so check once on mount.
  useEffect(() => {
    const broken = [...(root.current?.querySelectorAll<HTMLImageElement>("img[data-slug]") ?? [])].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.dataset.slug!);
    if (broken.length) setFailed((f) => [...new Set([...f, ...broken])]);
  }, []);
  const current = projects.find((p) => p.slug === active) ?? projects[0];
  const ok = (p: ShowcaseProject) => p.image && !failed.includes(p.slug);

  return (
    <div className="showcase" ref={root}>
      <ol className="rows">
        {projects.map((p) => (
          <li className="row" key={p.slug}>
            <Link href={`/research/${p.slug}`} className="showcase-row" data-active={p.slug === active}
              onMouseEnter={() => setActive(p.slug)} onFocus={() => setActive(p.slug)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {ok(p) ? <img className="thumb" src={p.image!} alt="" data-slug={p.slug} onError={() => setFailed((f) => [...f, p.slug])} /> : <span className="thumb thumb--name" aria-hidden="true">{p.title.slice(0, 2)}</span>}
              <span className="min-w-0">
                <span className="showcase-title block">{p.title}</span>
                <span className="t-small mt-1.5 block">{p.category}{p.status ? ` · ${p.status}` : ""}</span>
              </span>
              <span className="go" aria-hidden="true"><Arrow /></span>
            </Link>
          </li>
        ))}
      </ol>
      {current && (
        <div className="showcase-pane" aria-hidden="true">
          <div className="showcase-stage">
            {projects.filter(ok).map((p) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p.slug} src={p.image!} alt="" data-slug={p.slug} data-active={p.slug === current.slug} onError={() => setFailed((f) => [...f, p.slug])} />
            ))}
            {!ok(current) && <span key={current.slug} className="project-card-name dark animate-in fade-in duration-300">{current.title}</span>}
          </div>
          <p key={current.slug} className="t-muted mt-5 line-clamp-4 animate-in fade-in duration-300">{current.summary}</p>
        </div>
      )}
    </div>
  );
}
