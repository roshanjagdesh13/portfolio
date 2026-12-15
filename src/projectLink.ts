import { CURATED_PROJECTS, type ProjectItem } from "./data/projects";
const curatedIds = new Set(CURATED_PROJECTS.map((project) => project.id));
export function projectLink(project: ProjectItem) {
  return import.meta.env.PROD && curatedIds.has(project.id)
    ? "./project-" + project.id + ".html"
    : "./project.html?project=" + encodeURIComponent(project.id);
}
