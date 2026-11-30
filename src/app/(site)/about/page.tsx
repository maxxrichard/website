import { getProfile, getEducation, getExperience } from "@/lib/queries";
import { renderMarkdown } from "@/lib/markdown";
import { yearRange } from "@/lib/text";
import Picture from "@/components/Picture";

export const metadata = { title: "About", description: "About Maxx Richard Rahman: biography, education and professional experience.", alternates: { canonical: "/about" } };

export default async function AboutPage() {
  const [profile, edu, exp] = await Promise.all([getProfile(), getEducation(), getExperience()]);
  return (
    <>
      <section className="section section--first">
        <div className="wrap grid12 items-start gap-y-10">
          <div className="col-span-12 min-w-0 lg:col-span-6">
            <h1 className="t-h1">About me</h1>
            <div className="prose mt-8" dangerouslySetInnerHTML={{ __html: renderMarkdown(profile?.aboutPageMarkdown ?? profile?.aboutMarkdown) }} />
          </div>
          {profile?.aboutPageImage && (
            <Picture className="frame col-span-12 aspect-[4/3] lg:col-span-5 lg:col-start-8" src={profile.aboutPageImage} alt={`${profile.fullName} giving a talk`} width={640} height={480} eager />
          )}
        </div>
      </section>

      {edu.length > 0 && (
        <section className="section section--surface" aria-labelledby="edu-h">
          <div className="wrap grid12">
            <h2 id="edu-h" className="t-h2 split-head">Education</h2>
            <ol className="split-body rows">
              {edu.map((e) => (
                <li className="row ledger-row" key={e.id}>
                  <p className="nums">{yearRange(e.startYear, e.endYear)}</p>
                  <div className="min-w-0">
                    <h3 className="t-h3">{e.degree}</h3>
                    <p className="mt-1.5">{e.institution}{e.location ? `, ${e.location}` : ""}</p>
                    {e.thesis && (
                      <p className="t-small t-muted mt-2">
                        Thesis: {e.thesis}
                        {e.thesisUrl && <> · <a className="link" href={e.thesisUrl} target="_blank" rel="noreferrer">Paper</a></>}
                        {e.codeUrl && <> · <a className="link" href={e.codeUrl} target="_blank" rel="noreferrer">Code</a></>}
                      </p>
                    )}
                    {e.description && <p className="t-small t-muted mt-2">{e.description}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {exp.length > 0 && (
        <section className="section" aria-labelledby="exp-h">
          <div className="wrap grid12">
            <h2 id="exp-h" className="t-h2 split-head">Experience</h2>
            <ol className="split-body rows">
              {exp.map((x) => (
                <li className="row ledger-row" key={x.id}>
                  <p className="nums">{yearRange(x.startDate, x.endDate)}</p>
                  <div className="min-w-0">
                    <h3 className="t-h3">{x.role}</h3>
                    <p className="mt-1.5">{x.organizationUrl ? <a className="link" href={x.organizationUrl} target="_blank" rel="noreferrer">{x.organization}</a> : x.organization}{x.location ? `, ${x.location}` : ""}</p>
                    {x.description && <p className="t-small t-muted mt-2">{x.description}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
    </>
  );
}
