import { BookOpen, Sparkles, Users, GraduationCap, type LucideIcon } from "lucide-react";

import type { CourseIconKey } from "@/data/courses";

/**
 * Maps the plain string icon keys stored in course data to actual
 * Lucide components. Keeps `src/data/courses.ts` framework-agnostic
 * (no JSX in data files) while still letting pages render real
 * icons.
 */
export const courseIcons: Record<CourseIconKey, LucideIcon> = {
  "book-open": BookOpen,
  sparkles: Sparkles,
  users: Users,
  "graduation-cap": GraduationCap,
};
