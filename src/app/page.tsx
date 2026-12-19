import { alternates } from "@/lib/site";
import { getPublishedPosts } from "@/lib/posts";
import Link from "next/link";
import PostDate from "@/post-date";
import Flight from "./flight";

export const metadata = { alternates: alternates("/") };

export default async function Home() {
  const posts = await getPublishedPosts();

  return (
    <>
      <header className="masthead">
        <h1>Blog<span>.</span></h1>
        <Flight />
      </header>
      <ul className="posts">
        {posts.slice(0, 10).map((post) => (
          <li key={post.slug}>
            <Link href={`/${encodeURIComponent(post.slug)}`}>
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
