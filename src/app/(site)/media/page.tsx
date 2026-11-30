import { getProfile, getPress } from "@/lib/queries";
import { renderMarkdown, formatDateDots, toYouTubeEmbed } from "@/lib/markdown";
import Picture from "@/components/Picture";

export const metadata = { title: "Media", description: "Media coverage, talks and interviews featuring Maxx Richard Rahman.", alternates: { canonical: "/media" } };

export default async function MediaPage() {
  const [profile, items] = await Promise.all([getProfile(), getPress()]);
  return (
    <section className="section section--first">
      <div className="wrap">
        <h1 className="t-h1">Media coverage</h1>
        {profile?.mediaIntro && <div className="prose prose--lead mt-6" dangerouslySetInnerHTML={{ __html: renderMarkdown(profile.mediaIntro) }} />}
        <div className="rows" style={{ marginTop: "var(--head-gap)" }}>
          {items.map((m) => {
            const embed = toYouTubeEmbed(m.videoUrl);
            return (
              <article className="row grid12 media-row" key={m.id}>
                <div className="media-visual">
                  {embed ? (
                    <div className="embed"><iframe src={embed} title={m.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /></div>
                  ) : m.image ? (
                    <Picture className="frame aspect-video" src={m.image} alt="" width={720} height={405} />
                  ) : null}
                </div>
                <div className="media-text">
                  <p className="t-small t-muted">{m.outlet} · <time dateTime={m.date} className="nums">{formatDateDots(m.date)}</time></p>
                  <h2 className="t-h3 mt-2">{m.url ? <a className="link-quiet" href={m.url} target="_blank" rel="noreferrer">{m.title}</a> : m.title}</h2>
                  {m.description && <p className="mt-4 text-[16px] leading-[1.65]">{m.description}</p>}
                  {m.url && <p className="mt-4"><a className="link" href={m.url} target="_blank" rel="noreferrer">Open at {m.outlet}</a></p>}
                </div>
              </article>
            );
          })}
        </div>
        {items.length === 0 && <p className="t-muted mt-8">No coverage has been listed yet.</p>}
      </div>
    </section>
  );
}
