import { getProfile, getEducation, getExperience, getReviewing, getResearchAreas } from "@/lib/queries";
import { renderMarkdown } from "@/lib/markdown";
import { yearRange } from "@/lib/text";
import PageBand from "@/components/PageBand";
import Picture from "@/components/Picture";
import ReviewingList from "@/components/ReviewingList";
import Directions from "@/components/Directions";
import { Button } from "@/components/ui/button";

export const metadata = { title: "About", description: "About Maxx Richard Rahman: biography, education, professional experience and reviewing.", alternates: { canonical: "/about" } };

export default async function AboutPage() {
  const [profile, edu, exp, reviewing, areas] = await Promise.all([getProfile(), getEducation(), getExperience(), getReviewing(), getResearchAreas()]);
  // The band opens with the one-sentence statement from the home page; the longer text reads in columns below it.
  const statement = (profile?.aboutMarkdown ?? "").split(/\n\s*\n/)[0] ?? "";
  const more = (profile?.aboutPageMarkdown ?? "").trim();
  const lead = more ? statement : (profile?.aboutMarkdown ?? "");
  const venues = new Set(reviewing.map((r) => r.venue)).size;
  const years = new Set(reviewing.map((r) => r.year)).size;
  return (
    <>
      <PageBand title="About me"
        aside={profile?.aboutPageImage ? <Picture className="frame aspect-[4/3]" src={profile.aboutPageImage} alt={`${profile.fullName} giving a talk`} width={640} height={480} eager /> : undefined}>
        <div className="about-intro mt-7" dangerouslySetInnerHTML={{ __html: renderMarkdown(lead) }} />
        {profile?.cvUrl && <div className="mt-8"><Button asChild><a href={profile.cvUrl} target="_blank" rel="noreferrer">Curriculum vitae</a></Button></div>}
      </PageBand>

      {more && (
        <section className="section" aria-label="Background, methods and applications">
          <div className="wrap">
            <div className="bio-columns" data-reveal dangerouslySetInnerHTML={{ __html: renderMarkdown(more, { headingOffset: 0 }) }} />
          </div>
        </section>
      )}

      {areas.length > 0 && (
        <section className="section section--surface" aria-labelledby="dir-h">
          <div className="wrap">
            <h2 id="dir-h" className="t-h2" style={{ marginBottom: "var(--head-gap)" }} data-reveal>Research directions</h2>
            <Directions areas={areas} />
          </div>
        </section>
      )}

      {exp.length > 0 && (
        <section className="section" aria-labelledby="exp-h">
          <div className="wrap grid12">
            <h2 id="exp-h" className="t-h2 split-head" data-reveal>Experience</h2>
            <ol className="split-body timeline">
              {exp.map((x) => (
                <li className="timeline-item" key={x.id} data-reveal>
                  <p className="t-small t-gold nums font-medium">{yearRange(x.startDate, x.endDate)}</p>
                  <h3 className="t-h3 mt-1 !text-[clamp(19px,1.45vw,23px)] max-sm:!text-[15px]">{x.role}</h3>
                  <p className="mt-1.5">{x.organizationUrl ? <a className="link" href={x.organizationUrl} target="_blank" rel="noreferrer">{x.organization}</a> : x.organization}{x.location ? `, ${x.location}` : ""}</p>
                  {x.description && <p className="t-muted mt-2 max-w-[64ch] text-[length:var(--t-desc)]">{x.description}</p>}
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
                  <p className="t-small t-gold nums font-medium">{yearRange(e.startYear, e.endYear)}</p>
                  <h3 className="t-h3 mt-1 !text-[clamp(19px,1.45vw,23px)] max-sm:!text-[15px]">{e.degree}</h3>
                  <p className="mt-1.5">{e.institution}{e.location ? `, ${e.location}` : ""}</p>
                  {e.thesis && (
                    <p className="t-muted mt-2 max-w-[64ch] text-[length:var(--t-desc)]">
                      Thesis: {e.thesisUrl ? <a className="link" href={e.thesisUrl} target="_blank" rel="noreferrer">{e.thesis}</a> : e.thesis}
                      {e.codeUrl && <> · <a className="link" href={e.codeUrl} target="_blank" rel="noreferrer">Code</a></>}
                    </p>
                  )}
                  {e.coursework && <p className="t-muted mt-2 max-w-[64ch] text-[length:var(--t-desc)]">Coursework: {e.coursework}</p>}
                  {e.description && <p className="t-muted mt-2 max-w-[64ch] text-[length:var(--t-desc)]">{e.description}</p>}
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
              <p className="t-muted mt-5 max-w-[34ch]">Peer review for {venues} {venues === 1 ? "venue" : "venues"} over {years} {years === 1 ? "year" : "years"}. Select a venue to see every year it appears.</p>
            </div>
            <div className="split-body" data-reveal>
              <ReviewingList entries={reviewing.map((r) => ({ year: r.year, venue: r.venue, role: r.role, url: r.url }))} />
            </div>
          </div>
        </section>
      )}
    </>
  );
}
