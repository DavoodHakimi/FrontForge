import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function formatPhaseSlug(phase: number): string {
  return `phase-${phase}`;
}

export function getLessonPath(phaseSlug: string, lessonSlug: string): string {
  return `/course/${phaseSlug}/${lessonSlug}`;
}

export function getDifficultyColor(difficulty: string): string {
  switch (difficulty) {
    case "beginner":
      return "text-emerald-600 dark:text-emerald-400";
    case "intermediate":
      return "text-amber-600 dark:text-amber-400";
    case "advanced":
      return "text-rose-600 dark:text-rose-400";
    default:
      return "text-muted-foreground";
  }
}
