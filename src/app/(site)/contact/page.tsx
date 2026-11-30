import { getProfile, getSocialLinks } from "@/lib/queries";
import SocialIcons from "@/components/SocialIcons";
import ContactForm from "@/components/ContactForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = { title: "Contact", description: "Contact Maxx Richard Rahman: email, address and contact form.", alternates: { canonical: "/contact" } };

export default async function ContactPage() {
  const [profile, socials] = await Promise.all([getProfile(), getSocialLinks()]);
  if (!profile) return null;
  const tel = profile.phone?.replace(/[^+\d]/g, "");
  return (
    <section className="section section--first">
      <div className="wrap grid12 items-start gap-y-12">
        <div className="col-span-12 min-w-0 lg:col-span-6">
          <h1 className="t-h1">Contact information</h1>
          <address className="mt-8 grid gap-5 not-italic">
            <div>
              {profile.affiliation && <p className="t-lead font-medium">{profile.affiliationUrl ? <a className="link-quiet" href={profile.affiliationUrl} target="_blank" rel="noreferrer">{profile.affiliation}</a> : profile.affiliation}</p>}
              {(profile.addressLine1 || profile.addressLine2) && <p className="t-muted mt-1">{profile.addressLine1}{profile.addressLine1 && profile.addressLine2 && <br />}{profile.addressLine2}</p>}
            </div>
            <div>
              {profile.email && <p className="t-lead"><a className="link break-all" href={`mailto:${profile.email}`}>{profile.email}</a></p>}
              {profile.phone && <p className="mt-1"><a className="link-quiet nums" href={`tel:${tel}`}>{profile.phone}</a></p>}
            </div>
          </address>
          <SocialIcons socials={socials} className="mt-5" />
          {profile.mapEmbedUrl && <div className="map mt-8"><iframe src={profile.mapEmbedUrl} loading="lazy" title={`Map: ${profile.affiliation ?? profile.fullName}`} /></div>}
        </div>
        <Card className="col-span-12 lg:col-span-5 lg:col-start-8">
          <CardHeader><CardTitle><h2>Send a message</h2></CardTitle></CardHeader>
          <CardContent><ContactForm /></CardContent>
        </Card>
      </div>
    </section>
  );
}
