import Link from "next/link";
import type { Project } from "@/features/content/types";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { ProjectShot } from "./ProjectShot";

// A calm list: small screenshot, name, summary. With `lead`, the first project gets a large screenshot.
export function ProjectList({ projects, t, lead = false, heading: Heading = "h3" }: { projects: Project[]; t: Dictionary["projects"]; lead?: boolean; heading?: "h2" | "h3" }) {
  if (!projects.length) return <p className="empty-note">{t.empty}</p>;
  return <div className="project-list">{projects.map((project, index) => <article className="project-item" data-lead={(lead && index === 0) || undefined} key={project.id}>
    <div className="project-shot" aria-hidden="true"><ProjectShot project={project} placeholderLabel={t.placeholderArt} priority={index === 0} /></div>
    <div>
      <Heading><Link prefetch href={`/projects/${project.slug}`}>{project.title}</Link></Heading>
      <span className="project-meta">{[project.category, project.period].filter(Boolean).join(", ")}</span>
      <p>{project.summary}</p>
    </div>
  </article>)}</div>;
}

// The smaller things on the home page, by name only.
export function ProjectNames({ projects, title }: { projects: Project[]; title: string }) {
  if (!projects.length) return null;
  return <div className="project-names"><h3>{title}</h3><ul>{projects.map((project) => <li key={project.id}><Link prefetch href={`/projects/${project.slug}`}>{project.title}</Link><span>{project.category}</span></li>)}</ul></div>;
}

export const splitProjects = (projects: Project[]) => ({
  selected: projects.filter((project) => project.listing !== "small"),
  small: projects.filter((project) => project.listing === "small"),
});
