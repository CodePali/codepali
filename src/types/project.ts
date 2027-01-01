export type Project = {
  slug: string;
  title: string;
  /** Short label, e.g. "Website" or "Web app" */
  category: string;
  summary: string;
  technologies: string[];
  /** Path inside the public folder, e.g. /images/projects/my-project.jpg */
  image?: string;
  /** Public address of the finished project */
  url?: string;
  /** Show on the home page as well as the portfolio page */
  featured: boolean;
  /** When false, the project shows only in local development */
  published: boolean;
};
