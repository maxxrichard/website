import type { Metadata } from "next";
import { Bricolage_Grotesque, Schibsted_Grotesk } from "next/font/google";
import { getProfile } from "@/lib/queries";
import { siteUrl } from "@/lib/site-url";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const schibsted = Schibsted_Grotesk({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-schibsted", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const p = await getProfile().catch(() => null);
  const name = p?.fullName ?? "Maxx Richard Rahman";
  const title = p?.siteTitle ?? name;
  const description = p?.siteDescription ?? p?.tagline ?? `${name} — ${p?.jobTitle ?? "personal academic website"}`;
  const image = p?.avatar ?? "/images/site/portrait.jpg";
  // Google Search Console "HTML tag" verification (optional). Set GOOGLE_SITE_VERIFICATION
  // to the content value Search Console shows, e.g. "AbC123…".
  const google = process.env.GOOGLE_SITE_VERIFICATION?.trim();
  return {
    title: { default: title, template: `%s | ${name}` },
    description,
    metadataBase: siteUrl(),
    // Favicon set generated from the site logo (public/icon-*.png, favicon.ico). Google shows the
    // 48x48+ icon next to search results; keep these square and at least 48x48.
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "48x48" },
        { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
        { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
      ],
      apple: "/apple-touch-icon.png",
    },
    // Explicitly allow indexing; admin pages opt out individually.
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: { type: "website", siteName: name, title, description, images: [image], locale: "en_US" },
    twitter: { card: "summary", title, description, images: [image] },
    ...(google ? { verification: { google } } : {}),
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${schibsted.variable}`}>
      <body>{children}</body>
    </html>
  );
}
