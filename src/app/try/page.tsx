import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { ThemeToggle } from "@/components/ThemeToggle";
import { getProjects } from "@/features/content/repository";
import { ProjectShot } from "@/features/projects/ProjectShot";
import { canOpen, isSteam } from "@/features/projects/openable";
import { fill } from "@/lib/i18n/config";
import { getDictionary, getLocale } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = (await getDictionary()).try;
  const images = [{ url: "/try-preview.jpg", width: 1200, height: 630, alt: title }];
  return { title, description, alternates: { canonical: "/try" }, openGraph: { type: "website", url: "/try", title, description, images }, twitter: { card: "summary_large_image", title, description, images } };
}

// A page to share on its own, so it leaves out the site's navigation, forest and contact form.
export default async function TryPage() {
  const [projects, t, locale] = await Promise.all([getProjects(), getDictionary(), getLocale()]);
  const open = projects.filter(canOpen), closed = projects.filter((project) => !canOpen(project));
  return <div className="try">
    <header className="try-header">
      <Link className="wordmark" href="/" aria-label={t.nav.home}>ax<span>.</span></Link>
      <div className="header-tools"><LanguageSwitcher locale={locale} label={t.nav.language} /><ThemeToggle labels={t.theme} /></div>
    </header>
    <main>
      <h1>{t.try.title}<span>.</span></h1>
      <p className="try-intro">{t.try.intro}</p>
      {open.length ? <ul className="try-open">{open.map((project, index) => <li key={project.id}>
        <a className="try-shot" href={project.website_url!} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true"><ProjectShot project={project} placeholderLabel={t.projects.placeholderArt} priority={index < 2} /></a>
        <h2>{project.title}</h2>
        <p>{project.summary}</p>
        <div className="try-actions">
          <a className="button button-primary" href={project.website_url!} target="_blank" rel="noreferrer">{isSteam(project.website_url!) ? t.try.steam : fill(t.try.open, { title: project.title })}<ArrowUpRight size={15} aria-hidden="true" /></a>
          <Link className="text-link" href={`/projects/${project.slug}`} aria-label={`${t.try.about}: ${project.title}`}>{t.try.about}</Link>
        </div>
      </li>)}</ul> : <p className="empty-note">{t.try.empty}</p>}
      {closed.length > 0 && <section aria-labelledby="closed-title">
        <h2 id="closed-title">{t.try.closed}</h2>
        <p className="try-intro">{t.try.closedIntro}</p>
        <ul className="try-closed">{closed.map((project) => <li key={project.id}><Link href={`/projects/${project.slug}`}>
          <span className="index-thumb" aria-hidden="true">{project.thumbnail_url ? <img src={project.thumbnail_url} alt="" loading="lazy" decoding="async" /> : <span>{project.title.slice(0, 1)}</span>}</span>
          <span><strong>{project.title}</strong><span>{project.category} · {t.try.states[project.status]}</span></span>
        </Link></li>)}</ul>
      </section>}
    </main>
    <footer><Link href="/">{t.try.home}</Link><Link href="/#contact">{t.try.say}</Link></footer>
  </div>;
}
