import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getCategories, getCourses } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, courses] = await Promise.all([getCategories(), getCourses()]);
  const pages = ["", "/categories", "/courses", "/videos", "/resources", "/practice", "/interview-prep", "/job-ready", "/book-1on1", "/about", "/contact", "/projects/sales-dashboard", "/projects/data-explorer", "/projects/sql-playground"];
  return [
    ...pages.map((p) => ({ url: `${siteConfig.url}${p}` })),
    ...categories.map((c) => ({ url: `${siteConfig.url}/categories/${c.slug}` })),
    ...courses.map((c) => ({ url: `${siteConfig.url}/courses/${c.slug}` })),
  ];
}
