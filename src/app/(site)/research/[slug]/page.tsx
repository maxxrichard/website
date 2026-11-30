import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProjectBySlug, getProjects, getPublicationsByProject } from "@/lib/queries";
import { renderMarkdown, renderAuthors } from "@/lib/markdown";
import { yearRange } from "@/lib/text";
import PageBand from "@/components/PageBand";
import Picture from "@/components/Picture";
import PublicationEntry from "@/components/PublicationEntry";
import { Button, Arrow } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProjectBySlug(slug).catch(() => null);
  if (!p) return { title: "Project not found" };
  const description = p.summary ? p.summary.slice(0, 180) : undefined;
  return { title: p.title, description, alternates: { canonical: `/research/${p.slug}` }, openGraph: { title: p.title, description, images: p.image ? [p.image] : undefined } };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProjectBySlug(slug);
  if (!p) notFound();
  const [all, pubs] = await Promise.all([getProjects(), getPublicationsByProject(p.slug)]);
  const i = all.findIndex((x) => x.slug === p.slug);
  const prev = i > 0 ? all[i - 1] : null;
  const next = i >= 0 && i < all.length - 1 ? all[i + 1] : null;
  const period = yearRange(p.startYear, p.endYear);
  const facts = [
    p.status && { label: "Status", value: <span className="status" data-status={p.status}>{p.status}</span> },
    period && { label: "Period", value: <span className="nums">{period}</span> },
    p.category && { label: "Research area", value: p.category },
    p.partners && { label: "Partners and funding", value: p.partners },
    pubs.length > 0 && { label: "Publications", value: <a className="link-quiet" href="#publications">{pubs.length}</a> },
  ].filter(Boolean) as { label: string; value: React.ReactNode }[];

  return (
    <>
      <PageBand title={p.title}
        before={<p className="mb-6"><Link href="/research" className="link-quiet t-small inline-flex min-h-11 items-center gap-2"><Arrow className="rotate-180" /> All projects</Link></p>}>
        {p.category && <p className="mt-6"><Badge variant="secondary" className="!text-[14px]">{p.category}</Badge></p>}
        {facts.length > 0 && (
          <dl className="meta-list mt-8">
            {facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
          </dl>
        )}
      </PageBand>

      <section className="section">
        <div className="wrap grid12 items-start gap-y-10">
          <div className="col-span-12 min-w-0 lg:col-span-7" data-reveal>
            {p.summary && <p className="t-lead">{p.summary}</p>}
            {p.contentMarkdown && <div className="prose mt-8" dangerouslySetInnerHTML={{ __html: renderMarkdown(p.contentMarkdown) }} />}
            {(p.url || p.codeUrl) && (
              <div className="mt-8 flex flex-wrap gap-3">
                {p.url && <Button asChild className="h-auto min-h-12 whitespace-normal py-2.5 text-left leading-[1.3]"><a href={p.url} target="_blank" rel="noreferrer">More about the project <Arrow /></a></Button>}
                {p.codeUrl && <Button asChild variant="secondary"><a href={p.codeUrl} target="_blank" rel="noreferrer">Code</a></Button>}
              </div>
            )}
          </div>
          {p.image && (
            <div className="col-span-12 lg:sticky lg:top-[calc(var(--nav)+32px)] lg:col-span-5" data-reveal="clip">
              <Picture className="frame aspect-[4/3]" src={p.image} alt="" width={640} height={480} eager />
            </div>
          )}
        </div>
      </section>

      {pubs.length > 0 && (
        <section className="section section--surface" id="publications" aria-labelledby="project-pubs-h">
          <div className="wrap grid12">
            <div className="split-head" data-reveal>
              <h2 id="project-pubs-h" className="t-h2">Publications from this project</h2>
              <div className="mt-6"><Button asChild variant="secondary"><Link href="/publications">All publications <Arrow /></Link></Button></div>
            </div>
            <div className="split-body rows">
              {pubs.map((x) => <PublicationEntry key={x.id} pub={{ ...x, authorsHtml: renderAuthors(x.authors) }} showYear />)}
            </div>
          </div>
        </section>
      )}

      {(prev || next) && (
        <section className="section !py-[clamp(48px,6vw,80px)]" aria-label="More projects">
          <nav className="wrap pager" aria-label="Projects">
            {prev ? <Link href={`/research/${prev.slug}`} data-dir="prev"><span className="t-small t-muted">Previous project</span><span className="t-h3 font-display font-semibold">{prev.title}</span></Link> : <span />}
            {next && <Link href={`/research/${next.slug}`} data-dir="next"><span className="t-small t-muted">Next project</span><span className="t-h3 font-display font-semibold">{next.title}</span></Link>}
          </nav>
        </section>
      )}
    </>
  );
}
