import Link from "next/link";
import { getPosts, getProjects, getSettings, getToolGroups } from "@/features/content/repository";
import { ProjectList, ProjectNames, splitProjects } from "@/features/projects/ProjectList";
import { PostList } from "@/features/blog/PostList";
import { ToolSummary } from "@/features/tools/ToolGroups";
import { Markdown } from "@/components/Markdown";
import { Section } from "@/components/Section";
import { getDictionary } from "@/lib/i18n/server";

export default async function Home() {
  const [settings, projects, posts, groups, t] = await Promise.all([getSettings(), getProjects(), getPosts(1, 3), getToolGroups(), getDictionary()]);
  const { selected, small } = splitProjects(projects);
  const [greetingBefore, greetingAfter] = t.home.greeting.split("{name}");
  return <>
    <section className="intro margin-grid" aria-labelledby="intro-title">
      <h1 id="intro-title">{greetingBefore}<em>{settings.first_name}</em>{greetingAfter}<span>.</span></h1>
      <div>
        <p className="lead">{settings.headline}</p>
        <p>{settings.introduction}</p>
        <div className="actions"><Link className="button button-primary" href="/projects" prefetch>{t.home.seeWork}</Link><a className="button" href="#contact">{t.home.getInTouch}</a></div>
      </div>
    </section>
    <Section id="projects-title" title={t.home.madeTitle} href="/projects" label={t.home.allProjects}>
      <ProjectList projects={selected} t={t.projects} lead />
      <ProjectNames projects={small} title={t.projects.smallerTitle} />
    </Section>
    <Section id="writing-title" title={t.home.writingTitle} href="/blog" label={t.home.allWriting}><PostList posts={posts.items} heading="h3" /></Section>
    <Section id="tools-title" title={t.home.toolsTitle} href="/uses" label={t.home.fullList}><ToolSummary groups={groups} empty={t.uses.empty} /></Section>
    <Section id="about-title" title={t.home.aboutTitle}><Markdown>{settings.about}</Markdown></Section>
  </>;
}
