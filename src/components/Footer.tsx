import Link from "next/link";
import type { Profile, SocialLink } from "@/db/schema";
import SocialIcons from "./SocialIcons";
import FooterContact from "./FooterContact";
import { NAV_ITEMS } from "@/lib/nav";

export default function Footer({ profile, socials }: { profile: Profile; socials: SocialLink[] }) {
  const tel = profile.phone?.replace(/[^+\d]/g, "");
  return (
    <footer className="site-footer dark" id="contact">
      <div className="wrap">
        <div className="grid12 gap-y-12">
          <FooterContact>
            <div className="col-span-12 min-w-0 lg:col-span-8" data-reveal>
              <h2 className="t-h2">Contact information</h2>
                            <address className="mt-8 grid gap-x-[var(--gap)] gap-y-6 not-italic sm:grid-cols-2">
                <div className="min-w-0">
                  {profile.affiliation && (
                    <p className="font-medium">
                      {profile.affiliationUrl ? <a className="link-quiet" href={profile.affiliationUrl} target="_blank" rel="noreferrer">{profile.affiliation}</a> : profile.affiliation}
                    </p>
                  )}
                  {(profile.addressLine1 || profile.addressLine2) && <p className="t-muted mt-1">{profile.addressLine1}{profile.addressLine1 && profile.addressLine2 && <br />}{profile.addressLine2}</p>}
                </div>
                <div className="min-w-0">
                  {profile.email && <p><a className="footer-mail" href={`mailto:${profile.email}`}>{profile.email}</a></p>}
                  {profile.phone && <p><a className="link-quiet nums inline-flex min-h-11 items-center" href={`tel:${tel}`}>{profile.phone}</a></p>}
                  <SocialIcons socials={socials} className="mt-4" />
                </div>
              </address>
            </div>
          </FooterContact>
          <nav className="footer-nav col-span-12 lg:col-span-3 lg:col-start-10" aria-label="Footer">
            {NAV_ITEMS.map((i) => <Link key={i.href} href={i.href}>{i.label}</Link>)}
          </nav>
        </div>
        <div className="footer-base">
          <Link href="/" className="brand" aria-label={`${profile.fullName}, home`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {profile.logo && <img src={profile.logo} alt="" width={46} height={38} loading="lazy" />}
            <span className="brand-name">{profile.fullName}</span>
          </Link>
          <p className="t-small t-muted">{profile.footerText ?? `©${new Date().getFullYear()} ${profile.fullName}. All rights reserved.`}</p>
        </div>
      </div>
    </footer>
  );
}
