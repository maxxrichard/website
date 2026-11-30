import { getPublications } from "@/lib/queries";
import { renderAuthors } from "@/lib/markdown";
import PageBand from "@/components/PageBand";
import PublicationsBrowser from "@/components/PublicationsBrowser";

export const metadata = { title: "Publications", description: "Publications by Maxx Richard Rahman: papers, theses, posters and code.", alternates: { canonical: "/publications" } };

export default async function PublicationsPage() {
  const pubs = await getPublications();
  const items = pubs.map((p) => ({ ...p, authorsHtml: renderAuthors(p.authors) }));
  const count = (type: string) => pubs.filter((p) => p.type === type).length;
  const stats = [
    { label: "Publications", value: pubs.length },
    { label: "Conference papers", value: count("Conference") },
    { label: "Journal articles", value: count("Journal") },
    { label: "Workshop papers", value: count("Workshop") },
    { label: "Awards", value: pubs.filter((p) => p.award).length },
  ].filter((s) => s.value > 0);
  return (
    <>
      <PageBand title="Publications" stats={stats}>
        <p className="t-lead measure mt-6 text-[var(--ink-2)]">Peer-reviewed papers, book chapters and theses. Filter by type or year, search, open abstracts, and copy a citation with one click.</p>
      </PageBand>
      <section className="section !pt-[clamp(40px,5vw,72px)]">
        <div className="wrap"><PublicationsBrowser items={items} /></div>
      </section>
    </>
  );
}
