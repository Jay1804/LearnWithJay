import "server-only";
import { categories } from "@/data/categories";
import { courses } from "@/data/courses";
import { videos } from "@/data/videos";
import { resources } from "@/data/resources";
import { practiceItems } from "@/data/practice";
import { interviewQuestions } from "@/data/interview";
import { programs } from "@/data/programs";
import { projects } from "@/data/projects";
import { faqs } from "@/data/faqs";

const map: Record<string, unknown[]> = { categories, courses, videos, resources, practice: practiceItems, interview: interviewQuestions, programs, projects, faqs };
/** Seed data for a collection by name (typed loosely: admin handles generic records). */
export const seedFor = (name: string) => (map[name] ?? []) as Record<string, unknown>[];
