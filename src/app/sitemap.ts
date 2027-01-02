import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/constants";

// Add new public pages here.
const paths = [
  "/",
  "/services",
  "/portfolio",
  "/about",
  "/contact",
  "/privacy-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
