import Link from "next/link";
import type { Profile, SocialLink } from "@/db/schema";
import SocialIcons from "./SocialIcons";
import FooterContact from "./FooterContact";
import { NAV_ITEMS } from "@/lib/nav";

export default function Footer({ profile, socials }: { profile: Profile; socials: SocialLink[] }) {
  const tel = profile.phone?.replace(/[^+\d]/g, "");
  return (
    <footer className="site-footer closing" id="contact">
      <div className="wrap">
        <div className="grid12 gap-y-8">
          <FooterContact>
            <h2 className="t-h2 col-span-12">Contact information</h2>
            <address className="contents not-italic">
              <div className="col-span-12 min-w-0 md:col-span-4">
                {profile.affiliation && (
                  <p className="font-medium">
                    {profile.affiliationUrl ? <a className="link-quiet" href={profile.affiliationUrl} target="_blank" rel="noreferrer">{profile.affiliation}</a> : profile.affiliation}
                  </p>
                )}
                {(profile.addressLine1 || profile.addressLine2) && <p className="t-muted mt-1">{profile.addressLine1}{profile.addressLine1 && profile.addressLine2 && <br />}{profile.addressLine2}</p>}
              </div>
              <div className="col-span-12 min-w-0 md:col-span-4">
                {profile.email && <p><a className="link break-all" href={`mailto:${profile.email}`}>{profile.email}</a></p>}
                {profile.phone && <p className="mt-1"><a className="link-quiet nums" href={`tel:${tel}`}>{profile.phone}</a></p>}
                <SocialIcons socials={socials} className="mt-3" />
              </div>
            </address>
          </FooterContact>
          <nav className="footer-nav col-span-12 md:col-span-4 md:col-start-9" aria-label="Footer">
            {NAV_ITEMS.map((i) => <Link key={i.href} href={i.href}>{i.label}</Link>)}
          </nav>
        </div>
        <div className="grid12 footer-base">
          <Link href="/" className="brand col-span-12 md:col-span-6" aria-label={`${profile.fullName}, home`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {profile.logo && <img src={profile.logo} alt="" width={44} height={36} loading="lazy" />}
            <span className="brand-name">{profile.fullName}</span>
          </Link>
          <p className="t-small t-muted col-span-12 md:col-span-6">{profile.footerText ?? `©${new Date().getFullYear()} ${profile.fullName}. All rights reserved.`}</p>
        </div>
      </div>
    </footer>
  );
}
