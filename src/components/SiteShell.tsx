import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import RevealManager from "@/components/RevealManager";
import BackToTop from "@/components/BackToTop";
import { getProfile, getSocialLinks } from "@/lib/queries";

/** Header, main and footer shared by every public page and by the 404 page. */
export default async function SiteShell({ children }: { children: React.ReactNode }) {
  const [profile, socials] = await Promise.all([getProfile(), getSocialLinks()]);
  if (!profile) {
    return (
      <main className="wrap section">
        <h1 className="t-h2">Site not initialised</h1>
        <p className="mt-4">Run <code>npm run setup</code> to create and seed the database, then reload.</p>
      </main>
    );
  }
  return (
    <>
      <JsonLd profile={profile} socials={socials} />
      <div className="scroll-progress" aria-hidden="true" />
      <Header logo={profile.logo} name={profile.fullName} />
      <main id="content">{children}</main>
      <Footer profile={profile} socials={socials} />
      <BackToTop />
      <RevealManager />
    </>
  );
}
