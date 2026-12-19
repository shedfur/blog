import Link from "next/link";
import PostDate, { parsePostDate } from "./post-date";

interface PostMetadata {
  title: string;
  description: string;
  published: string;
}

export default function BlogLayout({ children, metadata }: {
  children: React.ReactNode;
  metadata: PostMetadata;
}) {
  return (
    <article>
      <Link className="back" href="/">← All posts</Link>
      <header>
        <PostDate date={parsePostDate(metadata.published)} />
        <h1>{metadata.title}</h1>
        <p>{metadata.description}</p>
      </header>
      <div className="post-body">{children}</div>
    </article>
  );
}
