import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/Section";
import { getProjects } from "@/features/content/repository";
import { ProjectList, splitProjects } from "@/features/projects/ProjectList";
import { getDictionary } from "@/lib/i18n/server";
export async function generateMetadata(): Promise<Metadata> { return { title: (await getDictionary()).meta.projects }; }
export default async function ProjectsPage() {
  const [projects, t] = await Promise.all([getProjects(), getDictionary()]);
  const { selected, small } = splitProjects(projects);
  return <>
    <header className="page-intro margin-grid"><h1>{t.projects.title}<span>.</span></h1><div><p>{t.projects.intro}</p><div className="actions"><Link prefetch className="button" href="/try">{t.try.link}</Link></div></div></header>
    <div className="page-section margin-grid"><div className="margin-content"><ProjectList projects={selected} t={t.projects} lead heading="h2" /></div></div>
    {small.length > 0 && <Section id="small-title" title={t.projects.smallerTitle}><ProjectList projects={small} t={t.projects} /></Section>}
  </>;
}
