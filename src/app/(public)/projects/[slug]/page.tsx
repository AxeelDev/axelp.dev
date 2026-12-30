import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getProject, getProjects, getStackTools } from "@/features/content/repository";
import { ProjectShot } from "@/features/projects/ProjectShot";
import { ProjectGallery } from "@/features/projects/ProjectGallery";
import { getDictionary, getLocale } from "@/lib/i18n/server";
import { projectShareImage, shareTags } from "@/lib/share";
import { Markdown } from "@/components/Markdown";
type Props = { params: Promise<{ slug: string }> };
// The first sentence of a lesson reads as its headline.
function lessonParts(lesson: string) {
  const split = lesson.search(/[.!?]\s/);
  if (split < 0) return <strong>{lesson}</strong>;
  return <><strong>{lesson.slice(0, split + 1)}</strong> {lesson.slice(split + 2)}</>;
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [project, locale] = await Promise.all([getProject((await params).slug), getLocale()]);
  if (!project) return { title: (await getDictionary()).meta.projectNotFound };
  return { title: project.title, description: project.summary, ...shareTags({ title: project.title, description: project.summary, image: projectShareImage(project), locale }) };
}
export default async function ProjectPage({ params }: Props) {
  const slug = (await params).slug;
  const [project, projects, t] = await Promise.all([getProject(slug), getProjects(), getDictionary()]); if (!project) notFound();
  const tools = await getStackTools(project.stack);
  const index = projects.findIndex((item) => item.id === project.id);
  const lessons = project.lessons.split("\n").map((line) => line.trim()).filter(Boolean);
  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : null;
  const url = project.website_url;
  const visit = url && (/steampowered/.test(url) ? t.projects.onSteam : /youtube/.test(url) ? t.projects.watch : t.projects.visit);
  return <article>
    <header className="page-intro margin-grid"><h1>{project.title}<span>.</span></h1><div><p className="lead">{project.summary}</p>
      {(url || project.source_url) && <div className="actions">
        {url && <a className="button button-primary" href={url} target="_blank" rel="noreferrer">{visit}<ArrowUpRight size={15} aria-hidden="true" /></a>}
        {project.source_url && <a className="button" href={project.source_url} target="_blank" rel="noreferrer">{t.projects.source}<ArrowUpRight size={15} aria-hidden="true" /></a>}
      </div>}</div></header>
    <div className="detail margin-grid">
      <figure className="detail-figure margin-content"><ProjectGallery labels={t.gallery} main={<ProjectShot project={project} placeholderLabel={t.projects.placeholderArt} priority />} images={[...(project.thumbnail_url ? [{ src: project.thumbnail_url, alt: project.thumbnail_alt || project.title }] : []), ...project.gallery]} /></figure>
      <dl className="facts">
        <div><dt>{t.projects.whatItIs}</dt><dd>{project.category}</dd></div>
        {project.period && <div><dt>{t.projects.when}</dt><dd>{project.period}</dd></div>}
        <div><dt>{t.projects.status}</dt><dd>{t.projects.statuses[project.status]}</dd></div>
        {project.stack.length > 0 && <div><dt>{t.projects.builtWith}</dt><dd>{project.stack.map((item, i) => <Fragment key={item}>{i > 0 && ", "}{tools[item]?.url ? <a href={tools[item].url} target="_blank" rel="noreferrer">{item}</a> : item}</Fragment>)}</dd></div>}
      </dl>
      <div>
        <Markdown>{project.body}</Markdown>
        {lessons.length > 0 && <section className="lessons" aria-labelledby="lessons-title"><h2 id="lessons-title">{t.projects.learned}</h2><ul>{lessons.map((lesson, i) => <li key={i}>{lessonParts(lesson)}</li>)}</ul></section>}
      </div>
    </div>
    {next && <div className="next-project margin-grid"><Link prefetch className="margin-content" href={`/projects/${next.slug}`}><span>{t.projects.next}</span><strong>{next.title}</strong></Link></div>}
  </article>;
}
