import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/site-url";
import { getBlogPosts, getProjects } from "@/lib/queries";
export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteOrigin();
  const posts = await getBlogPosts().catch(() => []);
  const projects = await getProjects().catch(() => []);
  const statics = ["", "/about", "/research", "/publications", "/teaching", "/media", "/blogs", "/contact", "/news"].map((p) => ({ url: `${base}${p}`, lastModified: new Date() }));
  return [
    ...statics,
    ...projects.map((p) => ({ url: `${base}/research/${p.slug}`, lastModified: p.updatedAt ? new Date(p.updatedAt) : new Date() })),
    ...posts.filter((p) => !p.externalUrl).map((p) => ({ url: `${base}/blogs/${p.slug}`, lastModified: p.updatedAt ? new Date(p.updatedAt) : new Date() })),
  ];
}
