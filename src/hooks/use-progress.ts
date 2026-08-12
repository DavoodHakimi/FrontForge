"use client";

import { useEffect, useState, useCallback } from "react";
import type { UserProgress, LessonProgress } from "@/types/lesson";
import {
  loadProgress,
  saveProgress,
  updateLessonProgress,
  markLessonComplete,
  revealHint,
  revealSolution,
  resetProgress,
} from "@/lib/progress";

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const refresh = useCallback(() => {
    setProgress(loadProgress());
  }, []);

  const updateLesson = useCallback(
    (key: string, update: Partial<LessonProgress>) => {
      const updated = updateLessonProgress(key, update);
      setProgress(updated);
    },
    []
  );

  const completeLesson = useCallback((key: string, quizScore?: number) => {
    const updated = markLessonComplete(key, quizScore);
    setProgress(updated);
  }, []);

  const showHint = useCallback((key: string) => {
    const updated = revealHint(key);
    setProgress(updated);
  }, []);

  const showSolution = useCallback((key: string) => {
    const updated = revealSolution(key);
    setProgress(updated);
  }, []);

  const reset = useCallback(() => {
    resetProgress();
    setProgress(loadProgress());
  }, []);

  return {
    progress,
    refresh,
    updateLesson,
    completeLesson,
    showHint,
    showSolution,
    reset,
  };
}
