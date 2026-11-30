import Link from "next/link";
import { getProfile, getBlogPosts } from "@/lib/queries";
import { renderMarkdown, formatDateDots } from "@/lib/markdown";
import { Button, Arrow } from "@/components/ui/button";
import Picture from "@/components/Picture";

export const metadata = { title: "Blogs", description: "Blog posts by Maxx Richard Rahman.", alternates: { canonical: "/blogs" } };

export default async function BlogsPage() {
  const [profile, posts] = await Promise.all([getProfile(), getBlogPosts()]);
  return (
    <section className="section section--first">
      <div className="wrap">
        <h1 className="t-h1">Blog posts</h1>
        {profile?.blogIntro && <div className="prose prose--lead mt-6" dangerouslySetInnerHTML={{ __html: renderMarkdown(profile.blogIntro) }} />}
        <div className="rows" style={{ marginTop: "var(--head-gap)" }}>
          {posts.map((p) => {
            const href = p.externalUrl ?? `/blogs/${p.slug}`;
            const external = Boolean(p.externalUrl);
            const linkProps = external ? { href, target: "_blank", rel: "noreferrer" } : { href };
            const A = external ? "a" : Link;
            return (
              <article className="row grid12 media-row media-row--narrow" key={p.id}>
                <div className="media-visual">
                  {p.coverImage && <Picture className="frame" imgClassName="!h-auto" src={p.coverImage} alt="" width={520} height={325} />}
                </div>
                <div className="media-text">
                  <p className="t-small t-muted">{p.source ?? "Blog"} · <time dateTime={p.publishedAt} className="nums">{formatDateDots(p.publishedAt)}</time>{p.readingMinutes ? ` · ${p.readingMinutes} min read` : ""}</p>
                  <h2 className="t-h2 mt-2"><A {...linkProps} className="link-quiet">{p.title}</A></h2>
                  {p.excerpt && <p className="measure mt-4">{p.excerpt}</p>}
                  <div className="mt-6">
                    <Button asChild variant="secondary" className="h-auto min-h-11 whitespace-normal py-2.5 text-left leading-[1.3]"><A {...linkProps}>{external ? `Read on ${p.source ?? "the original site"}` : "Read the post"} <Arrow /></A></Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        {posts.length === 0 && <p className="t-muted mt-8">No posts yet.</p>}
      </div>
    </section>
  );
}
