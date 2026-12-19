import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogLayout from "@/bloglayout";
import { getPublishedPosts } from "@/lib/posts";
import { alternates, postUrl, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPublishedPosts()).map(({ slug }) => ({ slug }));
}

async function getPost({ params }: Props) {
  const { slug } = await params;
  const post = (await getPublishedPosts()).find((post) => post.slug === slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { title, description, slug, date } = await getPost(props);
  const url = postUrl(slug);
  return {
    title,
    description,
    alternates: alternates(url),
    openGraph: {
      type: "article",
      siteName: site.title,
      title,
      description,
      url,
      publishedTime: date.toISOString(),
    },
    twitter: { card: "summary", title, description },
  };
}

export default async function Page(props: Props) {
  return <BlogLayout post={await getPost(props)} />;
}
