## This is my own private domicile and I will not be harassed... Bitch!

## Publishing a post

Add a file like `src/content/my-post.mdx`. Its filename sets the URL (`/my-post`).
Use a lowercase, hyphenated filename and start with this metadata.

```mdx
export const metadata = {
  title: "My post",
  description: "A short summary for readers and feed subscribers.",
  published: "11/07/2025",
  hide: true,
};

Write the article here.
```

Use MM/DD/YYYY for the publication date. Remove `hide: true` to publish on
the next build. A future date does not schedule publication. Hidden posts
are excluded from public routes, RSS, and the sitemap. Their source remains
in Git, so keep private material out of a public repository.

The article template adds the heading, date, summary, and back link.
Import interactive components directly in MDX when needed.

## Site URLs

Set `SITE_URL` to the public origin before running `npm run build` if the
domain changes. The default is `https://blog-omega-sooty-52.vercel.app`.
The build generates canonical links, social metadata, the summary feed at
`/rss.xml`, and the sitemap at `/sitemap.xml`.
