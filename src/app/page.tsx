import fs from "fs";
import Link from "next/link";
import PostDate, { parsePostDate } from "@/post-date";
import Flight from "./flight";

interface Post {
  title: string;
  description: string;
  date: Date;
  slug: string;
}

export default async function Home() {
  const posts: Post[] = [];
  for (const file of fs.readdirSync("src/content")) {
    const { metadata } = await import(`@/content/${file}`);
    if (!metadata.hide) {
      posts.push({ ...metadata, date: parsePostDate(metadata.published) });
    }
  }
  posts.sort((a, b) => b.date.valueOf() - a.date.valueOf());

  return (
    <>
      <header className="masthead">
        <h1>Blog<span>.</span></h1>
        <Flight />
      </header>
      <ul className="posts">
        {posts.slice(0, 10).map((post) => (
          <li key={post.slug}>
            <Link href={`/${post.slug}`}>
              <PostDate date={post.date} />
              <h2>{post.title}</h2>
              <p>{post.description}</p>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 19 19 5M6 5h13v13" />
              </svg>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
