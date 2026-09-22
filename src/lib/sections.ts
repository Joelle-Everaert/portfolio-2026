export const SECTIONS = [
  "intro",
  "projects",
  "experience",
  "skills",
  "contact",
] as const;

export type Section = (typeof SECTIONS)[number];
