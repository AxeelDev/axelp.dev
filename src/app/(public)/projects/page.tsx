import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/Section";
import { getProjects } from "@/features/content/repository";
import { ProjectList, splitProjects } from "@/features/projects/ProjectList";
import { getDictionary, getLocale } from "@/lib/i18n/server";
import { shareImage, shareTags } from "@/lib/share";
export async function generateMetadata(): Promise<Metadata> {
  const [t, locale] = await Promise.all([getDictionary(), getLocale()]);
  const description = t.meta.projectsDescription;
  return { title: t.meta.projects, description, ...shareTags({ title: t.projects.title, description, image: shareImage("/share/projects.jpg", t.projects.title), locale }) };
}
export default async function ProjectsPage() {
  const [projects, t] = await Promise.all([getProjects(), getDictionary()]);
  const { selected, small } = splitProjects(projects);
  return <>
    <header className="page-intro margin-grid"><h1>{t.projects.title}<span>.</span></h1><div><p>{t.projects.intro}</p><div className="actions"><Link prefetch className="button" href="/try">{t.try.link}</Link></div></div></header>
    <div className="page-section margin-grid"><div className="margin-content"><ProjectList projects={selected} t={t.projects} lead heading="h2" /></div></div>
    {small.length > 0 && <Section id="small-title" title={t.projects.smallerTitle}><ProjectList projects={small} t={t.projects} /></Section>}
  </>;
}
