import { getProfile, getTeaching } from "@/lib/queries";
import { renderMarkdown } from "@/lib/markdown";
import PageBand from "@/components/PageBand";
import Picture from "@/components/Picture";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata = { title: "Teaching", description: "Courses and seminars taught by Maxx Richard Rahman.", alternates: { canonical: "/teaching" } };

export default async function TeachingPage() {
  const [profile, items] = await Promise.all([getProfile(), getTeaching()]);
  const termsOf = (t: (typeof items)[number]) => (t.terms ?? t.term ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  const allTerms = new Set(items.flatMap(termsOf));
  const stats = [
    { label: items.length === 1 ? "Course" : "Courses and seminars", value: items.length },
    { label: "Terms taught", value: allTerms.size },
  ].filter((s) => s.value > 0);
  return (
    <>
      <PageBand title="Teaching" stats={stats}>
        {profile?.teachingIntro && <div className="prose prose--lead mt-6" dangerouslySetInnerHTML={{ __html: renderMarkdown(profile.teachingIntro) }} />}
      </PageBand>
      <section className="section section--surface">
        <div className="wrap">
          <div className="card-grid">
            {items.map((t) => {
              const terms = termsOf(t);
              return (
                <div key={t.id} data-reveal>
                  <Card className="lift h-full bg-background">
                    {t.image && <Picture className="aspect-[4/3] overflow-hidden bg-surface-2" imgClassName="lift-img size-full object-cover" src={t.image} alt="" width={420} height={315} />}
                    <CardHeader>
                      <CardTitle><h2>{t.url ? <a className="link-quiet" href={t.url} target="_blank" rel="noreferrer">{t.course}</a> : t.course}</h2></CardTitle>
                      {(t.role || t.institution) && <p className="t-small t-muted">{[t.role, t.institution].filter(Boolean).join(" · ")}</p>}
                    </CardHeader>
                    <CardContent className="flex flex-1 flex-col gap-5">
                      {t.description && <p className="text-[length:var(--t-desc)] leading-[1.6]">{t.description}</p>}
                      {terms.length > 0 && (
                        <ul className="mt-auto flex flex-wrap gap-1.5" aria-label="Terms taught">
                          {terms.map((term) => <li key={term}><Badge variant="outline" className="nums">{term}</Badge></li>)}
                        </ul>
                      )}
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>
          {items.length === 0 && <p className="t-muted">No courses have been listed yet.</p>}
        </div>
      </section>
    </>
  );
}
