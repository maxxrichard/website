import Link from "next/link";
import { getProfile, getBlogPosts } from "@/lib/queries";
import { renderMarkdown, formatDateDots } from "@/lib/markdown";
import PageBand from "@/components/PageBand";
import Picture from "@/components/Picture";
import { Button, Arrow } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const metadata = { title: "Blogs", description: "Blog posts by Maxx Richard Rahman.", alternates: { canonical: "/blogs" } };

export default async function BlogsPage() {
  const [profile, posts] = await Promise.all([getProfile(), getBlogPosts()]);
  return (
    <>
      <PageBand title="Blog posts">
        {profile?.blogIntro && <div className="prose prose--lead mt-6" dangerouslySetInnerHTML={{ __html: renderMarkdown(profile.blogIntro) }} />}
      </PageBand>
      <section className="section !pt-[clamp(24px,3vw,48px)]">
        <div className="wrap">
          {posts.map((p) => {
            const href = p.externalUrl ?? `/blogs/${p.slug}`;
            const external = Boolean(p.externalUrl);
            const linkProps = external ? { href, target: "_blank", rel: "noreferrer" } : { href };
            const A = external ? "a" : Link;
            const tags = (p.tags ?? "").split(",").map((t) => t.trim()).filter(Boolean);
            return (
              <article className="row grid12 media-row media-row--narrow" key={p.id} data-reveal>
                <div className="media-visual">
                  {p.coverImage && <Picture className="frame" imgClassName="!h-auto" src={p.coverImage} alt="" width={520} height={325} />}
                </div>
                <div className="media-text">
                  <p className="t-small t-muted"><span className="t-gold font-semibold">{p.source ?? "Blog"}</span> · <time dateTime={p.publishedAt} className="nums">{formatDateDots(p.publishedAt)}</time>{p.readingMinutes ? ` · ${p.readingMinutes} min read` : ""}</p>
                  <h2 className="t-h2 mt-3"><A {...linkProps} className="link-quiet">{p.title}</A></h2>
                  {p.excerpt && <p className="measure mt-4">{p.excerpt}</p>}
                  {tags.length > 0 && <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Topics">{tags.map((t) => <li key={t}><Badge variant="outline">{t}</Badge></li>)}</ul>}
                  <div className="mt-6">
                    <Button asChild className="h-auto min-h-12 whitespace-normal py-2.5 text-left leading-[1.3]"><A {...linkProps}>{external ? `Read on ${p.source ?? "the original site"}` : "Read the post"} <Arrow /></A></Button>
                  </div>
                </div>
              </article>
            );
          })}
          {posts.length === 0 && <p className="t-muted mt-8">No posts yet.</p>}
        </div>
      </section>
    </>
  );
}
