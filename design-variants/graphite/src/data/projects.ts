import type { Project } from './types';

// Only approved, real company projects may be published as completed work.
// Illustrations used to exercise the gallery belong in isolated test fixtures.
export const projects: readonly Project[] = [];
export const publishedProjects = projects.filter(
  (project) => project.approved && project.real && project.photos.length > 0,
);
