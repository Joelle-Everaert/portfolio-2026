import type { Section } from "@/lib/sections";

export const sectionLabel = (id: Section) => id[0].toUpperCase() + id.slice(1);
