import { readdir } from "node:fs/promises";
import { cache } from "react";
import type { MDXContent } from "mdx/types";

interface PostMetadata {
  title: string;
  description: string;
  published: string;
  hide?: boolean;
}

export interface Post {
  slug: string;
  title: string;
  description: string;
  date: Date;
  Content: MDXContent;
}

function parseDate(published: string, slug: string) {
  const [month, day, year] = published.split("/").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 ||
      date.getUTCDate() !== day || !/^\d{2}\/\d{2}\/\d{4}$/.test(published)) {
    throw new Error(`Invalid publication date in ${slug}.mdx. Expected MM/DD/YYYY.`);
  }
  return date;
}

export const getPublishedPosts = cache(async () => {
  const posts: Post[] = [];
  for (const file of await readdir("src/content")) {
    if (!file.endsWith(".mdx")) continue;
    const slug = file.slice(0, -4);
    const { metadata, default: Content }: { metadata: PostMetadata; default: MDXContent } =
      await import(`@/content/${slug}.mdx`);
    if (metadata.hide) continue;

    posts.push({
      slug,
      title: metadata.title.trim(),
      description: metadata.description.trim(),
      date: parseDate(metadata.published, slug),
      Content,
    });
  }
  return posts.sort((a, b) => b.date.getTime() - a.date.getTime());
});
