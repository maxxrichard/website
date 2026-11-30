import { getProfile, getProjects } from "@/lib/queries";
import { renderMarkdown } from "@/lib/markdown";
import ResearchNav from "@/components/ResearchNav";
import Picture from "@/components/Picture";
import { Button, Arrow } from "@/components/ui/button";

export const metadata = { title: "Research", description: "Research projects of Maxx Richard Rahman: anomaly detection, LLMs, anti-doping and healthcare analytics.", alternates: { canonical: "/research" } };

export default async function ResearchPage() {
  const [profile, projects] = await Promise.all([getProfile(), getProjects()]);
  return (
    <section className="section section--first">
      <div className="wrap grid12">
        <aside className="research-aside">
          <h1 className="t-h1">Research projects</h1>
          {profile?.researchIntro && <div className="prose mt-6" dangerouslySetInnerHTML={{ __html: renderMarkdown(profile.researchIntro) }} />}
          <ResearchNav items={projects.map((p) => ({ slug: p.slug, title: p.title }))} />
        </aside>
        <div className="research-main">
          {projects.map((p) => (
            <article className="project" key={p.id} id={p.slug}>
              <h2 className="t-h2">{p.title}</h2>
              {p.summary && <p className="t-lead measure mt-5">{p.summary}</p>}
              {p.contentMarkdown && <div className="prose mt-5" dangerouslySetInnerHTML={{ __html: renderMarkdown(p.contentMarkdown, { headingOffset: 2 }) }} />}
              {p.url && <div className="mt-6"><Button asChild variant="secondary" className="h-auto min-h-11 whitespace-normal py-2.5 text-left leading-[1.3]"><a href={p.url} target="_blank" rel="noreferrer">More info <Arrow /></a></Button></div>}
              {p.image && (
                <Picture className="frame mt-8 aspect-[2/1]" src={p.image} alt="" width={760} height={380} />
              )}
            </article>
          ))}
          {projects.length === 0 && <p className="t-muted">No projects have been published yet.</p>}
        </div>
      </div>
    </section>
  );
}
