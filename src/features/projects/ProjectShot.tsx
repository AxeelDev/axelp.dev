import type { Project } from "@/features/content/types";
import { fill } from "@/lib/i18n/config";
import { ContourArt } from "./art/ContourArt";

// The real screenshot, or a contour map while a project has none.
export function ProjectShot({ project, placeholderLabel = "A contour map standing in for a {title} screenshot", priority = false }: { project: Project; placeholderLabel?: string; priority?: boolean }) {
  if (!project.thumbnail_url) return <div className="shot shot-empty"><ContourArt seed={project.slug} label={fill(placeholderLabel, { title: project.title })} /></div>;
  return <div className="shot"><img src={project.thumbnail_url} alt={project.thumbnail_alt || project.title} loading={priority ? "eager" : "lazy"} decoding="async" /></div>;
}
