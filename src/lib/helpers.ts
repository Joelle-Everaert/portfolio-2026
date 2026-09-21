import type { Section } from "@/lib/constants";

export const sectionLabel = (id: Section) => id[0].toUpperCase() + id.slice(1);
