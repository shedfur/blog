export const site = {
  url: new URL(process.env.SITE_URL || "https://blog-omega-sooty-52.vercel.app"),
  title: "Blog",
  description: "just a blog",
};

export function postUrl(slug: string) {
  return new URL(`/${encodeURIComponent(slug)}`, site.url).href;
}

export function alternates(canonical: string) {
  return { canonical, types: { "application/rss+xml": "/rss.xml" } };
}
