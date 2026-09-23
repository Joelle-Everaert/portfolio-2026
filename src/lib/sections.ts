export const SECTIONS = ["intro", "projects", "experience", "contact"] as const;

export type Section = (typeof SECTIONS)[number];
