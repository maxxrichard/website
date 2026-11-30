import Link from "next/link";
import { getProfile, getSocialLinks, getPublications, getNews, getProjects, getTeaching, getResearchAreas, getReviewing } from "@/lib/queries";
import { renderMarkdown, renderAuthors, formatDateDots } from "@/lib/markdown";
import { initials } from "@/lib/text";
import SocialIcons from "@/components/SocialIcons";
import HeroMedia from "@/components/HeroMedia";
import CountUp from "@/components/CountUp";
import Picture from "@/components/Picture";
import HomePicks, { type Pick } from "@/components/HomePicks";
import ProjectShowcase from "@/components/ProjectShowcase";
import { areaIcons } from "@/components/Icons";
import { Button, Arrow } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const metadata = { alternates: { canonical: "/" } };

const HOME_NEWS = 5;

export default async function HomePage() {
  const [profile, socials, pubs, news, projects, teaching, areas, reviewing] = await Promise.all([
    getProfile(), getSocialLinks(), getPublications(), getNews({ publishedOnly: true }), getProjects(), getTeaching(), getResearchAreas(), getReviewing(),
  ]);
  if (!profile) return null;

  const poster = profile.heroImage ?? "/images/site/hero-poster.jpg";
  const firstYear = Math.min(...pubs.map((p) => p.year), new Date().getFullYear());
  const stats = [
    { label: "Publications", value: pubs.length, href: "/publications" },
    { label: "Research projects", value: projects.length, href: "/research" },
    { label: "Courses taught", value: teaching.length, href: "/teaching" },
    { label: "Years of research", value: Math.max(1, new Date().getFullYear() - firstYear + 1), suffix: "+", href: "/about" },
  ];
  const picks: Pick[] = pubs.filter((p) => p.highlight).slice(0, 3).map((p) => {
    const doi = p.doi ? (p.doi.startsWith("http") ? p.doi : `https://doi.org/${p.doi}`) : null;
    const paper = p.paperUrl ?? p.pdfUrl ?? doi;
    return { id: p.id, title: p.title, authorsHtml: renderAuthors(p.authors), year: p.year, venue: p.venue, venueTag: p.venueTag, href: paper ?? `/publications#pub-${p.id}`, external: Boolean(paper), image: p.image };
  });
  // Venues published at or reviewed for, without the year and without repository labels.
  const venues = Array.from(new Set([
    ...pubs.map((p) => p.venueTag?.replace(/\s*(19|20)\d{2}$/, "").trim() ?? ""),
    ...reviewing.map((r) => r.venue),
  ].filter((v) => v && !/^(arxiv|phd thesis|thesis|preprint)$/i.test(v))));
  const latest = news[0];
  const nameLen = profile.fullName.length;

  return (
    <>
      <section className="hero dark">
        <HeroMedia video={profile.heroVideo} poster={poster} />
        <div className="wrap hero-inner">
          <div className="hero-text enter">
            <h1 className="hero-name t-mega" data-long={nameLen > 44 ? 2 : nameLen > 26 ? 1 : 0}>{profile.fullName}</h1>
            <p className="hero-role t-lead">{profile.heroSubtitle ?? profile.jobTitle}</p>
            {profile.heroTagline && <p className="hero-tagline">{profile.heroTagline}</p>}
            {profile.heroText && <p className="hero-copy">{profile.heroText}</p>}
            <div className="hero-actions">
              <Button asChild size="lg"><Link href="/publications">Read the publications <Arrow /></Link></Button>
              <Button asChild size="lg" variant="secondary"><Link href="/research">Explore the research</Link></Button>
            </div>
            <div className="hero-social"><SocialIcons socials={socials} /></div>
          </div>
          {latest && (
            <div className="fact-card enter-late">
              <p className="t-label t-muted flex items-center gap-2"><span className="dot" aria-hidden="true" />Latest news · <time dateTime={latest.date} className="nums">{formatDateDots(latest.date)}</time></p>
              <p className="mt-1.5 line-clamp-3 text-[15px] leading-[1.4] font-semibold">
                {latest.url ? <a className="link-quiet" href={latest.url} target="_blank" rel="noreferrer">{latest.title}</a> : <Link className="link-quiet" href="/news">{latest.title}</Link>}
              </p>
            </div>
          )}
        </div>
        <div className="wrap">
          <dl className="hero-stats enter-late">
            {stats.map((s) => (
              <div className="hero-stat flex flex-col-reverse" key={s.label}>
                <dt><Link className="link-quiet" href={s.href}>{s.label}</Link></dt>
                <dd><CountUp value={s.value} suffix={s.suffix} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {venues.length > 2 && (
        <section className="dark pb-[clamp(40px,5vw,72px)] pt-10" aria-labelledby="venues-h">
          <div className="wrap" data-reveal>
            <h2 id="venues-h" className="t-small t-muted mb-4 !font-sans !font-normal !tracking-normal">Published at and reviewing for</h2>
            <ul className="venues">{venues.map((v) => <li className="venue" key={v}>{v}</li>)}</ul>
          </div>
        </section>
      )}

      <section className="section" aria-labelledby="about-h">
        <div className="wrap grid12 items-center gap-y-12">
          <div className="col-span-12 min-w-0 lg:col-span-6" data-reveal>
            <h2 id="about-h" className="t-h2">About me</h2>
            <div className="prose prose--lead mt-8" dangerouslySetInnerHTML={{ __html: renderMarkdown(profile.aboutMarkdown) }} />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild><Link href="/about">More about me <Arrow /></Link></Button>
              {profile.cvUrl && <Button asChild variant="secondary"><a href={profile.cvUrl} target="_blank" rel="noreferrer">Curriculum vitae</a></Button>}
            </div>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8" data-reveal="clip">
            <Picture className="frame aspect-square w-full max-w-[460px] lg:ml-auto" src={profile.avatar ?? "/images/site/portrait.jpg"} alt={profile.fullName} width={460} height={460}
              fallback={<span className="frame-initials" aria-hidden="true">{initials(profile.fullName)}</span>} />
          </div>
        </div>
        {areas.length > 0 && (
          <div className="wrap mt-[clamp(56px,7vw,96px)]">
            <h3 className="t-h3 mb-6" data-reveal>Research focus</h3>
            <ul className="areas">
              {areas.map((a) => {
                const Icon = areaIcons[a.icon] ?? areaIcons.flask;
                return (
                  <li className="area" key={a.id} data-reveal>
                    <Icon aria-hidden="true" />
                    <p className="t-h3 mt-5 font-display font-semibold">{a.title}</p>
                    <p className="t-muted mt-2 text-[16px] leading-[1.55]">{a.description}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </section>

      {projects.length > 0 && (
        <section className="section dark" aria-labelledby="projects-h">
          <div className="wrap">
            <div className="section-head" data-reveal>
              <h2 id="projects-h" className="t-h2">Research projects</h2>
              <Button asChild variant="secondary"><Link href="/research">All projects <Arrow /></Link></Button>
            </div>
            <div data-reveal>
              <ProjectShowcase projects={projects.map((p) => ({ slug: p.slug, title: p.title, category: p.category, status: p.status, summary: p.summary, image: p.image }))} />
            </div>
          </div>
        </section>
      )}

      {picks.length > 0 && (
        <section className="section section--surface" aria-labelledby="pubs-h">
          <HomePicks picks={picks}>
            <h2 id="pubs-h" className="t-h2">Recent publications</h2>
            <div className="mt-6"><Button asChild><Link href="/publications">Explore all publications <Arrow /></Link></Button></div>
          </HomePicks>
        </section>
      )}

      {news.length > 0 && (
        <section className="section" aria-labelledby="news-h">
          <div className="wrap grid12">
            <div className="split-head" data-reveal>
              <h2 id="news-h" className="t-h2">News</h2>
              <div className="mt-6"><Button asChild variant="secondary"><Link href="/news">All news <Arrow /></Link></Button></div>
            </div>
            <ul className="split-body rows">
              {news.slice(0, HOME_NEWS).map((n) => (
                <li className="row ledger-row" key={n.id} data-reveal>
                  <time dateTime={n.date} className="nums">{formatDateDots(n.date)}</time>
                  <div className="min-w-0">
                    <p className="text-[19px] leading-[1.4] font-medium">{n.url ? <a className="link-quiet" href={n.url} target="_blank" rel="noreferrer">{n.title}</a> : n.title}</p>
                    {n.category && <Badge variant="secondary" className="mt-2">{n.category}</Badge>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
