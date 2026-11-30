import type { CollectionEntry } from "astro:content";

const categoryOrder: Record<string, number> = {
  "Web Dev": 0,
  "System Dev": 1,
  "Game Dev": 2,
};

export const sortProjects = (projects: CollectionEntry<"projects">[]) =>
  [...projects].sort(
    (a, b) =>
      (categoryOrder[a.data.category] ?? 99) - (categoryOrder[b.data.category] ?? 99) ||
      a.data.order - b.data.order
  );
