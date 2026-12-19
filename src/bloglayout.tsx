import Link from "next/link";
import PostDate from "./post-date";
import type { Post } from "./lib/posts";

export default function BlogLayout({ post }: { post: Post }) {
  const { date, title, description, Content } = post;
  return (
    <article>
      <Link className="back" href="/">← All posts</Link>
      <header>
        <PostDate date={date} />
        <h1>{title}</h1>
        <p>{description}</p>
      </header>
      <div className="post-body"><Content /></div>
    </article>
  );
}
