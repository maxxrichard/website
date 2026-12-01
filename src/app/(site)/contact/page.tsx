import { getProfile, getSocialLinks } from "@/lib/queries";
import PageBand from "@/components/PageBand";
import SocialIcons from "@/components/SocialIcons";
import ContactForm from "@/components/ContactForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = { title: "Contact", description: "Contact Maxx Richard Rahman: email, address and contact form.", alternates: { canonical: "/contact" } };

export default async function ContactPage() {
  const [profile, socials] = await Promise.all([getProfile(), getSocialLinks()]);
  if (!profile) return null;
  const tel = profile.phone?.replace(/[^+\d]/g, "");
  return (
    <>
      <PageBand title="Contact information">
        {profile.email && <p className="mt-8"><a className="link t-lead break-all" href={`mailto:${profile.email}`}>{profile.email}</a></p>}
        {profile.secondaryEmail && <p className="mt-3"><a className="link-quiet break-all" href={`mailto:${profile.secondaryEmail}`}>{profile.secondaryEmail}</a></p>}
        <SocialIcons socials={socials} className="mt-8" />
      </PageBand>
      <section className="section section--surface">
        <div className="wrap grid12 items-start gap-y-12">
          <div className="col-span-12 min-w-0 lg:col-span-6" data-reveal>
            <h2 className="t-h2">Where to find me</h2>
            <address className="mt-8 grid gap-5 not-italic">
              <div>
                {profile.affiliation && <p className="t-lead font-medium">{profile.affiliationUrl ? <a className="link-quiet" href={profile.affiliationUrl} target="_blank" rel="noreferrer">{profile.affiliation}</a> : profile.affiliation}</p>}
                {(profile.addressLine1 || profile.addressLine2) && <p className="t-muted mt-1">{profile.addressLine1}{profile.addressLine1 && profile.addressLine2 && <br />}{profile.addressLine2}</p>}
              </div>
              {profile.phone && <p><a className="link-quiet nums" href={`tel:${tel}`}>{profile.phone}</a></p>}
            </address>
            {profile.mapEmbedUrl && <div className="map mt-8"><iframe src={profile.mapEmbedUrl} loading="lazy" title={`Map: ${profile.affiliation ?? profile.fullName}`} /></div>}
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8" data-reveal>
            <Card className="bg-background">
              <CardHeader><CardTitle><h2>Send a message</h2></CardTitle></CardHeader>
              <CardContent><ContactForm /></CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
