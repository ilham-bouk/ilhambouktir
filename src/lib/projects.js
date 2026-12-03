import data from "../data/projects.json";

export const projects = [...data].sort((a, b) => a.order - b.order);

export const getBadge = (project) =>
  project.badge ?? (project.buyUrl ? "Template for sale" : null);