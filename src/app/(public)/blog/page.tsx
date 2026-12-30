import type { Metadata } from "next";
import Link from "next/link";
import { getPosts } from "@/features/content/repository";
import { PostList } from "@/features/blog/PostList";
import { pageNumber } from "@/lib/format";
import { getDictionary, getLocale } from "@/lib/i18n/server";
import { shareImage, shareTags } from "@/lib/share";
export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const description = t.blog.intro;
  return { title: t.meta.writing, description, ...shareTags({ title: t.blog.title, description, image: shareImage("/share/writing.jpg", t.blog.title), locale }) };
}
export default async function BlogPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const page = pageNumber((await searchParams).page), size = 8;
  const [posts, t] = await Promise.all([getPosts(page, size), getDictionary()]);
  return <><header className="page-intro margin-grid"><h1>{t.blog.title}<span>.</span></h1><div><p>{t.blog.intro}</p></div></header>
    <div className="page-section margin-grid"><div className="margin-content"><PostList posts={posts.items} /><nav className="pagination" aria-label={t.blog.pages}>{page > 1 && <Link prefetch href={`/blog?page=${page - 1}`}>{t.blog.newer}</Link>}{posts.total > page * size && <Link prefetch href={`/blog?page=${page + 1}`}>{t.blog.older}</Link>}</nav></div></div>
  </>;
}
