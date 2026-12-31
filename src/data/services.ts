import type { Service } from "@/types/service";

export const services: Service[] = [
  {
    slug: "websites",
    title: "Websites",
    summary: "Company sites, landing pages and online portfolios.",
    description:
      "A site that explains what you do and makes it easy to get in touch. We design it around your content and build it to work well on phones as well as large screens.",
    covers: [
      "Page structure and visual design",
      "Responsive development",
      "Search engine basics, such as page titles and a sitemap",
      "Contact and enquiry forms",
    ],
  },
  {
    slug: "web-apps",
    title: "Web apps",
    summary: "Customer portals, dashboards and booking systems.",
    description:
      "For when visitors need to do more than read. We build browser-based products where people sign in, manage their information and complete tasks.",
    covers: [
      "User flows and interface design",
      "Accounts and permissions",
      "Databases and APIs",
      "Connections to services you already use",
    ],
  },
  {
    slug: "custom-software",
    title: "Custom software",
    summary: "Internal tools that match the way your team works.",
    description:
      "When spreadsheets or off-the-shelf products no longer fit, we build a tool around your process, starting with the part that takes up the most time.",
    covers: [
      "Mapping how the work is done today",
      "Internal tools and admin panels",
      "Automating repeated tasks",
      "Moving over existing data",
    ],
  },
];
