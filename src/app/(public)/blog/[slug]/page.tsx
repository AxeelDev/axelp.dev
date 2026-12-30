import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPost } from "@/features/content/repository";
import { Markdown } from "@/components/Markdown";
import { formatDate, readingTime } from "@/lib/format";
import { getDictionary, getLocale } from "@/lib/i18n/server";
import { shareImage, shareTags } from "@/lib/share";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [post, locale] = await Promise.all([getPost((await params).slug), getLocale()]);
  if (!post) return { title: (await getDictionary()).meta.postNotFound };
  const image = post.cover_url ? { url: post.cover_url, alt: post.cover_alt || post.title } : shareImage("/share/writing.jpg", post.title);
  return { title: post.title, description: post.excerpt, ...shareTags({ title: post.title, description: post.excerpt, image, locale, publishedAt: post.published_at }) };
}
export default async function PostPage({ params }: Props) {
  const [post, t, locale] = await Promise.all([getPost((await params).slug), getDictionary(), getLocale()]); if (!post) notFound();
  return <article>
    <header className="page-intro margin-grid"><h1>{post.title}</h1><div><p className="lead">{post.excerpt}</p></div></header>
    <div className="detail margin-grid">
      {post.cover_url && <img className="article-cover margin-content" src={post.cover_url} alt={post.cover_alt} />}
      <div className="facts"><span>{formatDate(post.published_at, locale, t.blog.draft)}</span><span>{readingTime(post.body, t.blog.readingTime)}</span>{post.tags.length > 0 && <span>{post.tags.join(", ")}</span>}</div>
      <div><Markdown>{post.body}</Markdown></div>
    </div>
  </article>;
}
