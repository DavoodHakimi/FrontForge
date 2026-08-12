"use client";

import type { LessonProgress, UserProgress } from "@/types/lesson";

const STORAGE_KEY = "frontforge-progress";

const DEFAULT_PROGRESS: UserProgress = {
  lessons: {},
  streak: 0,
};

function getToday(): string {
  return new Date().toISOString().split("T")[0];
}

function updateStreak(progress: UserProgress): UserProgress {
  const today = getToday();
  if (progress.lastActiveDate === today) return progress;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split("T")[0];

  const streak =
    progress.lastActiveDate === yesterdayStr ? progress.streak + 1 : 1;

  return { ...progress, streak, lastActiveDate: today };
}

export function loadProgress(): UserProgress {
  if (typeof window === "undefined") return DEFAULT_PROGRESS;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function getLessonProgress(lessonKey: string): LessonProgress {
  const progress = loadProgress();
  return (
    progress.lessons[lessonKey] ?? {
      completed: false,
      hintsRevealed: 0,
      solutionRevealed: false,
    }
  );
}

export function updateLessonProgress(
  lessonKey: string,
  update: Partial<LessonProgress>
): UserProgress {
  const progress = updateStreak(loadProgress());
  const current = progress.lessons[lessonKey] ?? {
    completed: false,
    hintsRevealed: 0,
    solutionRevealed: false,
  };

  progress.lessons[lessonKey] = { ...current, ...update };
  progress.lastVisited = lessonKey;
  saveProgress(progress);
  return progress;
}

export function markLessonComplete(
  lessonKey: string,
  quizScore?: number
): UserProgress {
  return updateLessonProgress(lessonKey, {
    completed: true,
    completedAt: new Date().toISOString(),
    quizScore,
  });
}

export function revealHint(lessonKey: string): UserProgress {
  const current = getLessonProgress(lessonKey);
  return updateLessonProgress(lessonKey, {
    hintsRevealed: current.hintsRevealed + 1,
  });
}

export function revealSolution(lessonKey: string): UserProgress {
  return updateLessonProgress(lessonKey, { solutionRevealed: true });
}

export function resetProgress(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}

export function getCompletedCount(): number {
  const progress = loadProgress();
  return Object.values(progress.lessons).filter((l) => l.completed).length;
}

export function getCompletionPercent(totalLessons: number): number {
  if (totalLessons === 0) return 0;
  return Math.round((getCompletedCount() / totalLessons) * 100);
}

export function makeLessonKey(phaseSlug: string, lessonSlug: string): string {
  return `${phaseSlug}/${lessonSlug}`;
}
