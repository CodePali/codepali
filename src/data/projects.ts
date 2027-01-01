import type { Project } from "@/types/project";
import data from "./projects.json";

const allProjects: Project[] = data;

export const projects = allProjects.filter(
  (project) => project.published || process.env.NODE_ENV === "development",
);

export const featuredProjects = projects.filter((project) => project.featured);
