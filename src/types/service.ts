export type Service = {
  /** Used as the anchor on the services page, e.g. /services#websites */
  slug: string;
  title: string;
  summary: string;
  description: string;
  covers: string[];
};
