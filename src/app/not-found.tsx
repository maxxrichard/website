import Link from "next/link";
import { connection } from "next/server";
import "./site.css";
import SiteShell from "@/components/SiteShell";
import { Button, Arrow } from "@/components/ui/button";

export const metadata = { title: "Page not found" };

export default async function NotFound() {
  await connection(); // render per request, so the header and footer always show current content
  return (
    <SiteShell>
      <section className="section section--first">
        <div className="wrap">
          <p className="t-venue t-muted">Error 404</p>
          <h1 className="t-h1 mt-3 max-w-[14ch]">This page is not here.</h1>
          <p className="t-lead measure mt-6">The address may have changed, or the page was removed. The publications and the home page are the two best places to start again.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild><Link href="/">Go to the home page <Arrow /></Link></Button>
            <Button asChild variant="secondary"><Link href="/publications">Browse publications</Link></Button>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
