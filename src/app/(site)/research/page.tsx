import { getProfile, getProjects, getPublications } from "@/lib/queries";
import { renderMarkdown } from "@/lib/markdown";
import { yearRange } from "@/lib/text";
import PageBand from "@/components/PageBand";
import ProjectsGrid from "@/components/ProjectsGrid";

export const metadata = { title: "Research", description: "Research projects of Maxx Richard Rahman: anomaly detection, LLMs, anti-doping and healthcare analytics.", alternates: { canonical: "/research" } };

export default async function ResearchPage() {
  const [profile, projects, pubs] = await Promise.all([getProfile(), getProjects(), getPublications()]);
  const areas = new Set(projects.map((p) => p.category).filter(Boolean));
  const stats = [
    { label: projects.length === 1 ? "Project" : "Projects", value: projects.length },
    { label: "Ongoing", value: projects.filter((p) => p.status === "Ongoing").length },
    { label: areas.size === 1 ? "Research area" : "Research areas", value: areas.size },
  ].filter((s) => s.value > 0);
  return (
    <>
      <PageBand title="Research projects" stats={stats}>
        {profile?.researchIntro && <div className="prose prose--lead mt-6" dangerouslySetInnerHTML={{ __html: renderMarkdown(profile.researchIntro) }} />}
      </PageBand>
      <section className="section">
        <div className="wrap">
          <ProjectsGrid projects={projects.map((p) => ({
            slug: p.slug, title: p.title, category: p.category, status: p.status, period: yearRange(p.startYear, p.endYear), partners: p.partners,
            summary: p.summary, image: p.image, publications: pubs.filter((x) => x.projectSlug === p.slug).length,
          }))} />
        </div>
      </section>
    </>
  );
}
