import { getProfile, getTeaching } from "@/lib/queries";
import { renderMarkdown } from "@/lib/markdown";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Picture from "@/components/Picture";

export const metadata = { title: "Teaching", description: "Courses and seminars taught by Maxx Richard Rahman.", alternates: { canonical: "/teaching" } };

export default async function TeachingPage() {
  const [profile, items] = await Promise.all([getProfile(), getTeaching()]);
  return (
    <section className="section section--first">
      <div className="wrap">
        <div className="grid12 items-start gap-y-6" style={{ marginBottom: "var(--head-gap)" }}>
          <h1 className="t-h1 col-span-12 lg:col-span-5">Teaching</h1>
          {profile?.teachingIntro && <div className="prose col-span-12 lg:col-span-6 lg:col-start-7" dangerouslySetInnerHTML={{ __html: renderMarkdown(profile.teachingIntro) }} />}
        </div>
        <div className="card-grid">
          {items.map((t) => {
            const terms = (t.terms ?? t.term ?? "").split(",").map((s) => s.trim()).filter(Boolean);
            return (
              <Card key={t.id} className="h-full">
                {t.image && <Picture className="aspect-[4/3] overflow-hidden bg-surface-2" imgClassName="size-full object-cover" src={t.image} alt="" width={400} height={300} />}
                <CardHeader>
                  <CardTitle>
                    <h2>{t.url ? <a className="link-quiet" href={t.url} target="_blank" rel="noreferrer">{t.course}</a> : t.course}</h2>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col gap-5">
                  {t.description && <p className="text-[16px] leading-[1.6]">{t.description}</p>}
                  {terms.length > 0 && (
                    <ul className="mt-auto flex flex-wrap gap-1.5" aria-label="Terms taught">
                      {terms.map((term) => <li key={term}><Badge variant="outline" className="nums">{term}</Badge></li>)}
                    </ul>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
        {items.length === 0 && <p className="t-muted">No courses have been listed yet.</p>}
      </div>
    </section>
  );
}
