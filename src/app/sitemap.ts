import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getCategories, getCourses, getProjects } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, courses, projects] = await Promise.all([getCategories(), getCourses(), getProjects()]);
  const pages = ["", "/categories", "/courses", "/videos", "/resources", "/practice", "/interview-prep", "/job-ready", "/book-1on1", "/about", "/contact", "/projects/sales-dashboard", "/projects/data-explorer", "/projects/sql-playground", "/projects/excel-dashboard", "/projects/sql-analysis", "/projects/python-visualisation", "/projects/data-science"];
  return [
    ...pages.map((p) => ({ url: `${siteConfig.url}${p}` })),
    ...categories.map((c) => ({ url: `${siteConfig.url}/categories/${c.slug}` })),
    ...projects.filter((p) => p.problem).map((p) => ({ url: `${siteConfig.url}/projects/case-study/${p.id}` })),
    ...courses.map((c) => ({ url: `${siteConfig.url}/courses/${c.slug}` })),
  ];
}
