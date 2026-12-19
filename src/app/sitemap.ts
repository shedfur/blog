import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/posts";
import { postUrl, site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts();
  return [
    { url: site.url.href },
    ...posts.map(({ slug }) => ({ url: postUrl(slug) })),
  ];
}
