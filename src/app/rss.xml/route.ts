import { getPublishedPosts } from "@/lib/posts";
import { postUrl, site } from "@/lib/site";

export const dynamic = "force-static";

function escapeXml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

export async function GET() {
  const posts = await getPublishedPosts();
  const items = posts.map(({ title, description, date, slug }) => {
    const url = escapeXml(postUrl(slug));
    return `    <item>
      <title>${escapeXml(title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <description>${escapeXml(description)}</description>
      <pubDate>${date.toUTCString()}</pubDate>
    </item>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(site.title)}</title>
    <link>${escapeXml(site.url.href)}</link>
    <description>${escapeXml(site.description)}</description>
    <atom:link href="${escapeXml(new URL("/rss.xml", site.url).href)}" rel="self" type="application/rss+xml" />
${items.join("\n")}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
