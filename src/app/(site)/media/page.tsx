import { getProfile, getPress } from "@/lib/queries";
import { renderMarkdown, formatDateDots, toYouTubeEmbed } from "@/lib/markdown";
import PageBand from "@/components/PageBand";
import Picture from "@/components/Picture";

export const metadata = { title: "Media", description: "Media coverage, talks and interviews featuring Maxx Richard Rahman.", alternates: { canonical: "/media" } };

export default async function MediaPage() {
  const [profile, items] = await Promise.all([getProfile(), getPress()]);
  const outlets = new Set(items.map((m) => m.outlet)).size;
  const stats = [{ label: "Features", value: items.length }, { label: outlets === 1 ? "Outlet" : "Outlets", value: outlets }].filter((s) => s.value > 0);
  return (
    <>
      <PageBand title="Media coverage" stats={stats}>
        {profile?.mediaIntro && <div className="prose prose--lead mt-6" dangerouslySetInnerHTML={{ __html: renderMarkdown(profile.mediaIntro) }} />}
      </PageBand>
      <section className="section !pt-[clamp(24px,3vw,48px)]">
        <div className="wrap">
          {items.map((m) => {
            const embed = toYouTubeEmbed(m.videoUrl);
            return (
              <article className="row grid12 media-row" key={m.id} data-reveal>
                <div className="media-visual">
                  {embed ? (
                    <div className="embed"><iframe src={embed} title={m.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /></div>
                  ) : m.image ? <Picture className="frame aspect-video" src={m.image} alt="" width={720} height={405} /> : null}
                </div>
                <div className="media-text">
                  <p className="t-small t-muted"><span className="t-gold font-medium">{m.outlet}</span> · <time dateTime={m.date} className="nums">{formatDateDots(m.date)}</time>{m.language ? ` · ${m.language}` : ""}</p>
                  <h2 className="t-h2 mt-3 !text-[clamp(20px,1.7vw,26px)] max-sm:!text-[16.5px]">{m.url ? <a className="link-quiet" href={m.url} target="_blank" rel="noreferrer">{m.title}</a> : m.title}</h2>
                  {m.description && <p className="mt-4 text-[length:var(--t-desc)] leading-[1.65]">{m.description}</p>}
                  {m.url && <p className="mt-5"><a className="link" href={m.url} target="_blank" rel="noreferrer">Open at {m.outlet}</a></p>}
                </div>
              </article>
            );
          })}
          {items.length === 0 && <p className="t-muted mt-8">No coverage has been listed yet.</p>}
        </div>
      </section>
    </>
  );
}
