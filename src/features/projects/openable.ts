import type { Project } from "@/features/content/types";

export const isSteam = (url: string) => /steampowered/.test(url);
const isVideo = (url: string) => /youtube|youtu\.be/.test(url);

// A visitor can open a project when it has a link that isn't just a video of it.
export const canOpen = (project: Pick<Project, "website_url">): boolean => Boolean(project.website_url && !isVideo(project.website_url));
