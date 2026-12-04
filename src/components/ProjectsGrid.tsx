"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Arrow } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import Picture from "@/components/Picture";

export type GridProject = { slug: string; title: string; category: string; status: string; period: string; partners: string | null; summary: string; image: string | null; publications: number };

/** The research overview: one card per project, filterable by area, each opening its own page. */
export default function ProjectsGrid({ projects }: { projects: GridProject[] }) {
  const [cat, setCat] = useState("All");
  const cats = useMemo(() => ["All", ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean)))], [projects]);
  const shown = projects.filter((p) => cat === "All" || p.category === cat);

  return (
    <>
      {cats.length > 2 && (
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <ToggleGroup type="single" variant="outline" spacing={1.5} value={cat} onValueChange={(v) => setCat(v || "All")} className="chip-rail w-auto max-w-full" aria-label="Research area">
            {cats.map((c) => <ToggleGroupItem key={c} value={c}>{c}</ToggleGroupItem>)}
          </ToggleGroup>
          <p className="t-small t-muted nums" aria-live="polite">{shown.length} of {projects.length} projects</p>
        </div>
      )}
      <div className="project-grid">
        {shown.map((p) => (
          <div key={p.slug} data-reveal>
            <article className="project-card h-full">
              <Picture className="project-card-media" src={p.image ?? ""} alt="" width={880} height={495}
                fallback={<span className="project-card-name dark" aria-hidden="true">{p.title}</span>} />
              <span className="go" aria-hidden="true"><Arrow /></span>
              <div className="project-card-body">
                <p className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  {p.category && <Badge variant="secondary">{p.category}</Badge>}
                  {p.status && <span className="status t-small" data-status={p.status}>{p.status}</span>}
                  {p.period && <span className="t-small t-muted nums">{p.period}</span>}
                </p>
                <h2 className="t-h2 !text-[clamp(20px,1.7vw,26px)] max-sm:!text-[16.5px]"><Link href={`/research/${p.slug}`}>{p.title}</Link></h2>
                {p.summary && <p className="line-clamp-3 text-[length:var(--t-desc)] leading-[1.6] text-[var(--ink-2)]">{p.summary}</p>}
                <p className="t-small t-muted mt-auto pt-2">
                  {p.publications > 0 ? `${p.publications} related ${p.publications === 1 ? "publication" : "publications"}` : "Open the project"}
                  {p.partners ? ` · ${p.partners}` : ""}
                </p>
              </div>
            </article>
          </div>
        ))}
      </div>
      {shown.length === 0 && <p className="t-muted py-10">No projects have been published yet.</p>}
    </>
  );
}
