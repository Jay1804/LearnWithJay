import type { Project } from "@/lib/types";

/** Initial projects, used until the first change in Admin > Live Projects. */
export const projects: Project[] = [
  {
    id: "pr-lekhee",
    title: "Lekhee Share",
    summary: "Share files, folders, videos and text with one short code and link. Links expire automatically.",
    why: "To make sharing files and text between devices and people quick, using just a short code or link.",
    url: "http://187.124.96.101:8000/",
  },
];
