import Link from "@/components/InstantLink";
import type { Post } from "@/features/content/types";
import { formatDate } from "@/lib/format";
import { getDictionary, getLocale } from "@/lib/i18n/server";

export async function PostList({ posts, heading: Heading = "h2" }: { posts: Post[]; heading?: "h2" | "h3" }) {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  if (!posts.length) return <p className="empty-note">{t.blog.empty}</p>;
  return <div className="post-list">{posts.map((post) => <article key={post.id}>
    <Heading><Link href={`/blog/${post.slug}`}>{post.title}</Link></Heading>
    <time dateTime={post.published_at ?? undefined}>{formatDate(post.published_at, locale, t.blog.draft)}</time>
    <p>{post.excerpt}</p>
  </article>)}</div>;
}
