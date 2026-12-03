"use client";
import { useState } from "react";
import type { Publication } from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import Picture from "@/components/Picture";

export type PubItem = Publication & { authorsHtml: string };

export default function PublicationEntry({ pub, showYear = false }: { pub: PubItem; showYear?: boolean }) {
  const [open, setOpen] = useState(false);
  const [copy, setCopy] = useState<"idle" | "done" | "failed">("idle");
  const [bib, setBib] = useState<"idle" | "done" | "failed">("idle");
  const doiUrl = pub.doi ? (pub.doi.startsWith("http") ? pub.doi : `https://doi.org/${pub.doi}`) : null;
  const paper = pub.paperUrl ?? pub.pdfUrl ?? doiUrl;
  const citation = `${pub.authors.replace(/\*\*/g, "")} (${pub.year}). ${pub.title}. ${pub.venue.replace(/\.$/, "")}.${doiUrl ? ` ${doiUrl}` : ""}`;
  const cite = async () => {
    try { await navigator.clipboard.writeText(citation); setCopy("done"); } catch { setCopy("failed"); }
    setTimeout(() => setCopy("idle"), 2400);
  };
  const copyBib = async () => {
    try { await navigator.clipboard.writeText(pub.bibtex ?? ""); setBib("done"); } catch { setBib("failed"); }
    setTimeout(() => setBib("idle"), 2400);
  };
  const links: [string, string | null][] = [
    ["Paper", paper], ["PDF", pub.pdfUrl && pub.paperUrl ? pub.pdfUrl : null], ["Code", pub.codeUrl],
    ["Poster", pub.posterUrl], ["Slides", pub.slidesUrl], ["Video", pub.videoUrl],
  ];

  return (
    <Collapsible asChild open={open} onOpenChange={setOpen}>
      <article className="pub row" id={`pub-${pub.id}`} data-reveal>
        <div className="min-w-0">
          {(pub.venueTag || pub.award || showYear || pub.status !== "Published") && (
            <p className="mb-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
              {pub.venueTag && <Badge variant="secondary">{pub.venueTag}</Badge>}
              {showYear && <span className="t-small t-muted nums">{pub.year}</span>}
              {pub.status !== "Published" && <Badge variant="outline">{pub.status}</Badge>}
              {pub.award && <span className="t-label t-gold">★ {pub.award}</span>}
            </p>
          )}
          <h3 className="t-h3">{paper ? <a className="link-quiet" href={paper} target="_blank" rel="noreferrer">{pub.title}</a> : pub.title}</h3>
          <p className="authors mt-2 text-[length:var(--t-desc)] leading-[1.5]" dangerouslySetInnerHTML={{ __html: pub.authorsHtml }} />
          <p className="t-venue mt-1">{pub.venue}</p>
          <div className="pub-actions">
            {pub.abstract && (
              <CollapsibleTrigger asChild>
                <Button type="button" variant="secondary" size="sm">
                  Abstract
                  <svg aria-hidden="true" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={`size-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`}><path d="m2.5 4.5 3.5 3.5 3.5-3.5" /></svg>
                </Button>
              </CollapsibleTrigger>
            )}
            {links.map(([label, href]) => href && (
              <Button asChild variant="secondary" size="sm" key={label}><a href={href} target="_blank" rel="noreferrer">{label}</a></Button>
            ))}
            <Button type="button" variant="ghost" size="sm" onClick={cite}>
              {copy === "done" ? "Citation copied" : copy === "failed" ? "Copy failed" : "Copy citation"}
            </Button>
            {pub.bibtex && (
              <Button type="button" variant="ghost" size="sm" onClick={copyBib}>
                {bib === "done" ? "BibTeX copied" : bib === "failed" ? "Copy failed" : "Copy BibTeX"}
              </Button>
            )}
            <span className="sr-only" role="status">{bib === "done" ? "BibTeX copied to the clipboard" : ""}</span>
            <span className="sr-only" role="status">{copy === "done" ? "Citation copied to the clipboard" : copy === "failed" ? "The citation could not be copied" : ""}</span>
          </div>
          {pub.abstract && (
            <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down">
              <p className="pub-abstract">{pub.abstract}</p>
            </CollapsibleContent>
          )}
        </div>
        {pub.image && <Picture className="pub-figure" href={paper ?? pub.image} src={pub.image} alt="" width={220} height={147} />}
      </article>
    </Collapsible>
  );
}
