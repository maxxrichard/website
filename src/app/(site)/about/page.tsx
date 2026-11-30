import { getProfile, getEducation, getExperience, getReviewing } from "@/lib/queries";
import { renderMarkdown } from "@/lib/markdown";
import { yearRange } from "@/lib/text";
import PageBand from "@/components/PageBand";
import Picture from "@/components/Picture";
import ReviewingMatrix from "@/components/ReviewingMatrix";
import { Button } from "@/components/ui/button";

export const metadata = { title: "About", description: "About Maxx Richard Rahman: biography, education, professional experience and reviewing.", alternates: { canonical: "/about" } };

export default async function AboutPage() {
  const [profile, edu, exp, reviewing] = await Promise.all([getProfile(), getEducation(), getExperience(), getReviewing()]);
  const venues = new Set(reviewing.map((r) => r.venue)).size;
  const years = new Set(reviewing.map((r) => r.year)).size;
  return (
    <>
      <PageBand title="About me"
        aside={profile?.aboutPageImage ? <Picture className="frame aspect-[4/3]" src={profile.aboutPageImage} alt={`${profile.fullName} giving a talk`} width={640} height={480} eager /> : undefined}>
        <div className="prose prose--lead mt-8" dangerouslySetInnerHTML={{ __html: renderMarkdown(profile?.aboutPageMarkdown ?? profile?.aboutMarkdown) }} />
        {profile?.cvUrl && <div className="mt-8"><Button asChild><a href={profile.cvUrl} target="_blank" rel="noreferrer">Curriculum vitae</a></Button></div>}
      </PageBand>

      {exp.length > 0 && (
        <section className="section" aria-labelledby="exp-h">
          <div className="wrap grid12">
            <h2 id="exp-h" className="t-h2 split-head" data-reveal>Experience</h2>
            <ol className="split-body timeline">
              {exp.map((x) => (
                <li className="timeline-item" key={x.id} data-reveal>
                  <p className="t-small t-gold nums font-semibold">{yearRange(x.startDate, x.endDate)}</p>
                  <h3 className="t-h3 mt-1 !text-[clamp(22px,1.9vw,30px)]">{x.role}</h3>
                  <p className="mt-1.5">{x.organizationUrl ? <a className="link" href={x.organizationUrl} target="_blank" rel="noreferrer">{x.organization}</a> : x.organization}{x.location ? `, ${x.location}` : ""}</p>
                  {x.description && <p className="t-muted mt-2 max-w-[64ch] text-[16px]">{x.description}</p>}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {edu.length > 0 && (
        <section className="section section--surface" aria-labelledby="edu-h">
          <div className="wrap grid12">
            <h2 id="edu-h" className="t-h2 split-head" data-reveal>Education</h2>
            <ol className="split-body timeline">
              {edu.map((e) => (
                <li className="timeline-item" key={e.id} data-reveal>
                  <p className="t-small t-gold nums font-semibold">{yearRange(e.startYear, e.endYear)}</p>
                  <h3 className="t-h3 mt-1 !text-[clamp(22px,1.9vw,30px)]">{e.degree}</h3>
                  <p className="mt-1.5">{e.institution}{e.location ? `, ${e.location}` : ""}</p>
                  {e.thesis && (
                    <p className="t-muted mt-2 max-w-[64ch] text-[16px]">
                      Thesis: {e.thesis}
                      {e.thesisUrl && <> · <a className="link" href={e.thesisUrl} target="_blank" rel="noreferrer">Paper</a></>}
                      {e.codeUrl && <> · <a className="link" href={e.codeUrl} target="_blank" rel="noreferrer">Code</a></>}
                    </p>
                  )}
                  {e.coursework && <p className="t-muted mt-2 max-w-[64ch] text-[16px]">Coursework: {e.coursework}</p>}
                  {e.description && <p className="t-muted mt-2 max-w-[64ch] text-[16px]">{e.description}</p>}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {reviewing.length > 0 && (
        <section className="section" id="reviewing" aria-labelledby="rev-h">
          <div className="wrap grid12">
            <div className="split-head" data-reveal>
              <h2 id="rev-h" className="t-h2">Reviewing</h2>
              <p className="t-muted mt-5 max-w-[34ch]">Peer review for {venues} {venues === 1 ? "venue" : "venues"} over {years} {years === 1 ? "year" : "years"}. Pick a year to see where.</p>
            </div>
            <div className="split-body" data-reveal>
              <ReviewingMatrix entries={reviewing.map((r) => ({ year: r.year, venue: r.venue, role: r.role, url: r.url }))} />
            </div>
          </div>
        </section>
      )}
    </>
  );
}
