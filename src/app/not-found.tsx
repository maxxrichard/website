import Link from "next/link";
import { connection } from "next/server";
import "./site.css";
import SiteShell from "@/components/SiteShell";
import PageBand from "@/components/PageBand";
import { Button, Arrow } from "@/components/ui/button";

export const metadata = { title: "Page not found" };

export default async function NotFound() {
  await connection(); // render per request, so the header and footer always show current content
  return (
    <SiteShell>
      <PageBand title="This page is not here.">
        <p className="t-lead measure mt-6 text-[var(--ink-2)]">The address may have changed, or the page was removed. The publications and the home page are the two best places to start again.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild><Link href="/">Go to the home page <Arrow /></Link></Button>
          <Button asChild variant="secondary"><Link href="/publications">Browse publications</Link></Button>
        </div>
      </PageBand>
    </SiteShell>
  );
}
