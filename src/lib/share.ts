import type { Metadata } from "next";
import type { Locale } from "./i18n/config";

// Projects with a picture in public/share. Any other project uses its own screenshot.
const projectImages = new Set(["birthday-funland", "casfyre", "casmine", "crops-vs-creeps", "flappy-vhs", "hi-stranger", "invert-nest", "jeopardy", "kanto", "plus-one-speed-per-second", "snaibo", "the-last-customer", "vaikusruum"]);
const ogLocale: Record<Locale, string> = { en: "en_GB", et: "et_EE", de: "de_DE" };

// Width and height let apps show the large picture the first time a link is shared.
export type ShareImage = { url: string; alt: string; width?: number; height?: number };
export const shareImage = (url: string, alt: string): ShareImage => ({ url, alt, width: 1200, height: 630 });

export function projectShareImage(project: { slug: string; title: string; thumbnail_url: string | null; thumbnail_alt: string }): ShareImage {
  const alt = project.thumbnail_alt || project.title;
  if (projectImages.has(project.slug)) return shareImage(`/share/project-${project.slug}.jpg`, alt);
  return project.thumbnail_url ? { url: project.thumbnail_url, alt } : shareImage("/share/projects.jpg", project.title);
}

// What a link to the page looks like in chats and on social media. Next.js replaces a parent's openGraph
// instead of merging it, so every page passes the full set.
export function shareTags({ title, description, image, locale, publishedAt }: { title: string; description: string; image: ShareImage; locale: Locale; publishedAt?: string | null }): Pick<Metadata, "openGraph" | "twitter"> {
  const shared = { siteName: "Axel", locale: ogLocale[locale], title, description, images: [image] };
  return {
    openGraph: publishedAt ? { ...shared, type: "article", publishedTime: publishedAt } : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
