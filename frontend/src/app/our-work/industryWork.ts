import { PROJECTS } from "./workData";

/**
 * Projects made for a sector, for its page, the industries list and the menu.
 * Set `industries` on a project in workData.ts to add it; a sector with none shows no work.
 */
export const getIndustryWork = (slug: string) => PROJECTS.filter((p) => p.industries?.includes(slug));
