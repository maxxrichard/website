import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPostBySlug } from "@/lib/queries";
import { renderMarkdown, formatDateDots } from "@/lib/markdown";
import type { Metadata } from "next";
import { Button, Arrow } from "@/components/ui/button";
import Picture from "@/components/Picture";
import PageBand from "@/components/PageBand";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await getBlogPostBySlug(slug).catch(() => null);
  if (!p) return { title: "Post not found" };
  const description = p.excerpt || undefined;
  return {
    title: p.title,
    description,
    alternates: { canonical: `/blogs/${p.slug}` },
    openGraph: { type: "article", title: p.title, description, publishedTime: p.publishedAt, images: p.coverImage ? [p.coverImage] : undefined },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getBlogPostBySlug(slug);
  if (!p) notFound();
  return (
    <article>
      <PageBand title={p.title}
        before={<p className="mb-6"><Link href="/blogs" className="link-quiet t-small inline-flex min-h-11 items-center gap-2"><Arrow className="rotate-180" /> All posts</Link></p>}>
        <p className="t-small t-muted mt-6"><span className="t-gold font-medium">{p.source ?? "Blog"}</span> · <time dateTime={p.publishedAt} className="nums">{formatDateDots(p.publishedAt)}</time>{p.readingMinutes ? ` · ${p.readingMinutes} min read` : ""}</p>
      </PageBand>
      <div className="section">
        <div className="wrap">
          <div className="mx-auto max-w-[720px]" data-reveal>
            {p.coverImage && <Picture className="frame mb-10" imgClassName="!h-auto" src={p.coverImage} alt="" width={720} height={405} eager />}
            <div className="prose text-[length:var(--t-read)]" dangerouslySetInnerHTML={{ __html: renderMarkdown(p.contentMarkdown, { headingOffset: 1 }) }} />
            {p.externalUrl && <div className="mt-10"><Button asChild className="h-auto min-h-12 whitespace-normal py-2.5 text-left leading-[1.3]"><a href={p.externalUrl} target="_blank" rel="noreferrer">Read on {p.source ?? "the original site"} <Arrow /></a></Button></div>}
          </div>
        </div>
      </div>
    </article>
  );
}
