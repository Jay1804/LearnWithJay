import "server-only";
import { readCollection } from "./store";
import { categories as seedCategories } from "@/data/categories";
import { courses as seedCourses } from "@/data/courses";
import { videos as seedVideos } from "@/data/videos";
import { resources as seedResources } from "@/data/resources";
import { practiceItems as seedPractice } from "@/data/practice";
import { interviewQuestions as seedInterview } from "@/data/interview";
import { programs as seedPrograms } from "@/data/programs";
import { projects as seedProjects } from "@/data/projects";
import { faqs as seedFaqs } from "@/data/faqs";
import type { Category, Course, InterviewQuestion, PracticeItem, Faq, Program, Project, Resource, Video } from "./types";

export const getCategories = () => readCollection<Category>("categories", seedCategories);
export const getCourses = () => readCollection<Course>("courses", seedCourses);
export const getVideos = () => readCollection<Video>("videos", seedVideos);
/** Public list: entries without a file or link are hidden (the admin panel still shows them). */
export const getResources = async () => (await readCollection<Resource>("resources", seedResources)).filter((r) => r.file);
export const getPracticeItems = () => readCollection<PracticeItem>("practice", seedPractice);
export const getInterviewQuestions = () => readCollection<InterviewQuestion>("interview", seedInterview);
export const getProjects = () => readCollection<Project>("projects", seedProjects);
export const getFaqs = () => readCollection<Faq>("faqs", seedFaqs);
export const getPrograms = () => readCollection<Program>("programs", seedPrograms);

export async function getCategory(slug: string) { return (await getCategories()).find((c) => c.slug === slug); }
export async function getCourse(slug: string) { return (await getCourses()).find((c) => c.slug === slug); }

/** Build a slug -> name lookup for use in client components. */
export const nameMap = (cats: Category[]) => Object.fromEntries(cats.map((c) => [c.slug, c.name])) as Record<string, string>;
